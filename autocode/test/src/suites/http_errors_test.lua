-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local web = require("web")
local function cases()
    test.describe("autocode HTTP errors", function()
        test.it("maps typed failures to HTTP statuses without losing error metadata", function()
            for _, pair in ipairs({
                {errors.INVALID, 400, "dependency failed"},
                {errors.NOT_FOUND, 404, "dependency failed"},
                {errors.CONFLICT, 409, "dependency failed"},
                {errors.ALREADY_EXISTS, 409, "dependency failed"},
                {errors.PERMISSION_DENIED, 403, "dependency failed"},
                {errors.UNAVAILABLE, 503, "Service unavailable."},
                {errors.TIMEOUT, 504, "Request timed out."},
                {errors.RATE_LIMITED, 429, "dependency failed"},
                {errors.INTERNAL, 500, "Internal server error."},
            }) do
                local seen = {}
                local response = {set_status = function(_, status) seen.status = status end,
                    write_json = function(_, body) seen.body = body end}
                web.fail_with(response, errors.new({kind = pair[1], message = "dependency failed", retryable = true,
                    details = {code = "autocode.test_failure", cause = "internal sql detail"}}))
                test.eq(seen.status, pair[2], pair[1])
                test.eq(seen.body.success, false)
                test.eq(seen.body.error, pair[3], pair[1])
                test.eq(seen.body.kind, pair[1])
                test.eq(seen.body.retryable, true)
                test.eq(seen.body.details.code, "autocode.test_failure")
                if pair[2] >= 500 then
                    test.is_nil(seen.body.details.cause, pair[1])
                else
                    test.eq(seen.body.details.cause, "internal sql detail", pair[1])
                end
            end
        end)
        test.it("writes one success envelope and gives failures precedence", function()
            local seen = {}
            local response = {set_status = function(_, status) seen.status = status end,
                write_json = function(_, body) seen.body = body end}
            web.respond(response, {id = "created"}, nil, 201)
            test.eq(seen.status, 201)
            test.eq(seen.body.success, true)
            test.eq(seen.body.id, "created")
            web.respond(response, {id = "partial"}, errors.new({kind = errors.CONFLICT, message = "conflict"}), 201)
            test.eq(seen.status, 409)
            test.eq(seen.body.success, false)
        end)
    end)
end
local run_cases = test.run_cases(cases)
return {run = function(options) return run_cases(options) end}
