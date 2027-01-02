-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A run worker whose calls and faults live in a shared store, so suites drive it from another process.
local security = require("security")
local store = require("store")
local time = require("time")

local STORE = "app:delegated_worker_calls"
local M = {ANSWER = "delegated answer", LATE = "late worker output"}

function M.put(key, value)
    local calls, err = store.get(STORE)
    if not calls then error(err) end
    local _, write_err = calls:set(key, value)
    calls:release()
    if write_err then error(write_err) end
end

function M.recorded(key)
    local calls, err = store.get(STORE)
    if not calls then error(err) end
    local present, has_err = calls:has(key)
    local value, read_err
    if present then value, read_err = calls:get(key) end
    calls:release()
    if has_err or read_err then error(has_err or read_err) end
    return value
end

function M.await(key)
    local deadline = time.now():add("30s")
    while not M.recorded(key) do
        if time.now():after(deadline) then error("worker fixture never observes " .. key) end
        time.sleep("10ms")
    end
end

-- scenario: acquire_refused, refused_releases, hold_read.
local function scenario()
    return M.recorded("scenario") or {}
end

function M.acquire(input)
    local actor = security.actor()
    M.put("acquire:" .. input.run_id, {actor = actor and actor:id() or "", owner_user_id = input.owner_user_id,
        agent = input.agent, image = input.image.ref})
    if scenario().acquire_refused then
        return nil, errors.new({kind = errors.UNAVAILABLE, message = "allocation reply lost", retryable = true,
            details = {code = "fixture.allocation_unconfirmed"}})
    end
    return {state = "pending"}
end

function M.inspect()
    return {state = "ready"}
end

function M.execute(input)
    M.put("execute:" .. input.run_id, #input.stdin)
    return {state = "running"}
end

function M.read(input)
    if scenario().hold_read then
        M.put("reading:" .. input.run_id, true)
        M.await("stopped:" .. input.run_id)
        return {lines = {M.LATE}}
    end
    if input.after == 0 then
        return {lines = {'{"type":"result","subtype":"success","is_error":false,"result":"' .. M.ANSWER
            .. '","usage":{"input_tokens":1,"output_tokens":1}}'}}
    end
    return {lines = {}, code = 0}
end

function M.snapshot()
    return nil, errors.new({kind = errors.INVALID, message = "snapshots are unsupported", retryable = false})
end

function M.capture()
    return {content = ""}
end

function M.stop(input)
    M.put("stopped:" .. input.run_id, true)
    return {state = "stopped"}
end

function M.release(input)
    local key = "release:" .. input.run_id
    local count = (M.recorded(key) or 0) + 1
    M.put(key, count)
    if count <= (scenario().refused_releases or 0) then
        return nil, errors.new({kind = errors.UNAVAILABLE, message = "worker host is unreachable", retryable = true})
    end
    return {state = "released"}
end

return M
