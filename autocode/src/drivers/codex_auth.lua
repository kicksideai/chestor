-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local device = require("device")
local http = require("http_client")
local json = require("json")
local process = require("process")

type Object = {[string]: unknown}
local M = {}
M.kind = device.kind

function M.request(path: string, body: string): (number?, Object, Object, error?)
    local is_form = body:sub(1, 1) ~= "{"
    local response, err = http.post(device.origin .. path, {
        headers = {["Content-Type"] = is_form and "application/x-www-form-urlencoded" or "application/json",
            Accept = "application/json"},
        timeout = "15s", max_response_body = 65536, body = body,
    })
    if err or not response then
        return nil, {}, {}, err or errors.new({kind = errors.UNAVAILABLE, message = "Codex OAuth returned no response."})
    end
    local decoded = json.decode(response.body or "")
    local headers: Object = {}
    for name, value in pairs(response.headers) do
        if type(name) == "string" and name:lower() == "retry-after" then
            headers["Retry-After"] = type(value) == "table" and value[1] or value
        end
    end
    return response.status_code, type(decoded) == "table" and decoded :: Object or {}, headers
end

-- A private lock scoped to the sign-in owner or the rotating account cache.
function M.lock<T>(name: string, work: () -> (T?, error?)): (T?, error?)
    local acquired, err = process.registry.register(name, nil, process.registry.CONSISTENT)
    if not acquired then
        if errors.is(err, errors.ALREADY_EXISTS) then
            return nil, errors.new({kind = errors.CONFLICT, message = "Another Codex credential operation is in progress.",
                retryable = true, details = {code = "autocode.codex_lock_busy"}})
        end
        return nil, err
    end
    -- Store handle methods can raise on denied key access. Release the name before propagating the raise.
    local ok, result, work_err = pcall(work)
    local _, release_err = process.registry.unregister(name, process.registry.CONSISTENT)
    if not ok then error(result) end
    if work_err then return nil, work_err end
    if result == nil and release_err then return nil, release_err end
    return result, nil
end

return M
