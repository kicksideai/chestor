-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local device = require("device")
local json = require("json")
local base64 = require("base64")
local funcs = require("funcs")

local function setup()
    local fixture = {now = 100, requests = {}, persisted = 0, poll_status = 403, poll_body = {}}
    fixture.endpoint = function(path, request)
        fixture.requests[#fixture.requests + 1] = {path = path, request = request}
        if path == "/api/accounts/deviceauth/usercode" then
            return 200, {device_auth_id = "private-device-id", user_code = "CODE-123", interval = "5", expires_in = 60}, {}
        end
        if path == "/api/accounts/deviceauth/token" then
            return fixture.poll_status, fixture.poll_body, fixture.poll_headers or {}
        end
        return 200, {access_token = "private-access", refresh_token = "private-refresh",
            id_token = table.concat({"header", base64.encode(assert(json.encode({
                ["https://api.openai.com/auth"] = {chatgpt_account_id = "acct"},
            }))), "signature"}, ".")}, {}
    end
    fixture.save = function(cache)
        fixture.persisted = fixture.persisted + 1
        fixture.cache = assert(json.decode(cache))
        return "account-id"
    end
    return fixture
end

local function cases()
    test.describe("Codex device sign-in", function()
        test.it("releases the sign-in lock when a store handle raises on permission denial", function()
            local result, err = funcs.call("app:codex_lock_probe")
            test.is_nil(err, tostring(err))
            test.is_true(result.entered, "the lock admits the callback")
            test.is_true(result.raised, "denied store key access raises")
            test.is_true(result.released, "the sign-in name is free after the raise")
        end)
        test.it("returns the native lock release error after successful work", function()
            local result, err = funcs.call("app:codex_lock_release_probe")
            test.is_nil(result)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED))
        end)
        test.it("keeps the device ID and official cache on the server and persists approval once", function()
            local f = setup()
            local session, shown = device.start(f.endpoint, f.now)
            test.eq(shown.state, "waiting")
            test.eq(shown.user_code, "CODE-123")
            test.eq(shown.verification_url, "https://auth.openai.com/codex/device")
            test.is_nil(shown.device_auth_id)
            test.eq(device.poll(session, f.endpoint, f.save, 101).state, "waiting")
            test.eq(#f.requests, 1)
            test.eq(device.poll(session, f.endpoint, f.save, 105).state, "waiting")
            f.poll_status, f.poll_body = 200, {authorization_code = "auth +/=", code_verifier = "proof"}
            local result = device.poll(session, f.endpoint, f.save, 110)
            test.eq(result.state, "ready")
            test.eq(result.account_id, "account-id")
            test.is_nil(result.tokens)
            test.eq(f.cache.auth_mode, "chatgpt")
            test.eq(f.cache.tokens.account_id, "acct")
            test.eq(f.cache.tokens.refresh_token, "private-refresh")
            test.eq(f.requests[4].path, "/oauth/token")
            test.is_true(string.find(f.requests[4].request, "code=auth%%20%%2B%%2F%%3D") ~= nil)
            test.eq(device.poll(session, f.endpoint, f.save, 120).state, "ready")
            test.eq(f.persisted, 1)
        end)

        test.it("keeps the account save error in the terminal result on subsequent polls", function()
            local f = setup()
            local session = device.start(f.endpoint, f.now)
            f.poll_status, f.poll_body = 200, {authorization_code = "auth", code_verifier = "proof"}
            local calls = 0
            local function save()
                calls = calls + 1
                return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Account access was revoked.",
                    retryable = false, details = {code = "account_access"}})
            end
            for _, now in ipairs({105, 106}) do
                local result = device.poll(session, f.endpoint, save, now)
                test.eq(result.state, "save_failed")
                test.not_nil(result.error_native)
                local err = errors.new(result.error_native)
                test.eq(err:kind(), errors.PERMISSION_DENIED)
                test.eq(err:message(), "Account access was revoked.")
                test.is_false(err:retryable())
                test.eq(err:details().code, "account_access")
                test.eq(session.device_id, "")
            end
            test.eq(calls, 1)
        end)

        test.it("propagates transport errors during start, poll, exchange and refresh", function()
            local f = setup()
            local failure = errors.new({kind = errors.TIMEOUT, message = "OAuth transport timed out",
                retryable = true, details = {code = "oauth_timeout"}})
            local function offline() return nil, {}, {}, failure end
            local session, _, start_err = device.start(offline, f.now)
            test.is_nil(session)
            test.eq(start_err, failure)

            session = device.start(f.endpoint, f.now)
            local poll = device.poll(session, offline, f.save, 105)
            test.eq(poll.error_native.kind, errors.TIMEOUT)
            test.eq(poll.error_native.details.code, "oauth_timeout")

            session = device.start(f.endpoint, f.now)
            f.poll_status, f.poll_body = 200, {authorization_code = "auth", code_verifier = "proof"}
            local exchange = device.poll(session, function(path, body)
                if path == "/oauth/token" then return offline() end
                return f.endpoint(path, body)
            end, f.save, 105)
            test.eq(exchange.error_native.kind, errors.TIMEOUT)
            test.is_true(exchange.error_native.retryable)
            test.eq(f.persisted, 0)

            local _, refresh_err = device.refresh(offline,
                '{"auth_mode":"chatgpt","tokens":{"account_id":"acct","access_token":"access","refresh_token":"refresh"}}', f.now, 60)
            test.eq(refresh_err, failure)
        end)

        test.it("honors poll limits and the provider retry interval", function()
            local f = setup()
            local session = device.start(f.endpoint, f.now)
            f.poll_status, f.poll_headers = 429, {["Retry-After"] = "19"}
            local limited = device.poll(session, f.endpoint, f.save, 105)
            test.eq(limited.state, "rate_limited")
            test.eq(limited.retry_after, 19)
            test.eq(device.poll(session, f.endpoint, f.save, 123).retry_after, 1)
            test.eq(#f.requests, 2)
            f.poll_status = 404
            test.eq(device.poll(session, f.endpoint, f.save, 124).state, "waiting")
        end)

        test.it("distinguishes denial, provider expiry, and locally expired sign-ins", function()
            for _, scenario in ipairs({
                {status = 403, body = {error = {code = "access_denied"}}, now = 105, state = "denied", calls = 2},
                {status = 400, body = {error = "expired_token"}, now = 105, state = "expired", calls = 2},
                {status = 403, body = {}, now = 160, state = "expired", calls = 1},
            }) do
                local f = setup()
                local session = device.start(f.endpoint, f.now)
                f.poll_status, f.poll_body = scenario.status, scenario.body
                test.eq(device.poll(session, f.endpoint, f.save, scenario.now).state, scenario.state)
                test.eq(#f.requests, scenario.calls)
                test.eq(f.persisted, 0)
            end
        end)

        test.it("cancels a pending login without polling or storing credentials", function()
            local f = setup()
            local session = device.start(f.endpoint, f.now)
            test.eq(device.cancel(session).state, "cancelled")
            test.eq(device.poll(session, f.endpoint, f.save, 110).state, "cancelled")
            test.eq(#f.requests, 1)
            test.eq(f.persisted, 0)
        end)
    end)
end

local run_cases = test.run_cases(cases)
return {run = function(options) return run_cases(options) end}
