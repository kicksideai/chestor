local http = require("http")
local http_errors = require("http_errors")
local json = require("json")
local logger = require("logger")

local M = {}

local function public_server_message(status: number): string
    if status == http.STATUS.SERVICE_UNAVAILABLE then return "Service unavailable." end
    if status == http.STATUS.GATEWAY_TIMEOUT then return "Request timed out." end
    return "Internal server error."
end

function M.context(): (any?, any?)
    local req = http.request()
    local res = http.response()
    if res then res:set_content_type(http.CONTENT.JSON) end
    return req, res
end

function M.fail(res: any, err: any): ()
    local status = http_errors.classify(err)
    if status >= 500 then
        logger:error("workspace request failed", { status = status, error = tostring(err) })
    end
    local message = status >= 500 and public_server_message(status) or tostring(err)
    res:set_status(status)
    res:write_json({ success = false, error = message })
end

function M.respond_error(res: any, status: number, message: string): ()
    res:set_status(status)
    res:write_json({ success = false, error = message })
end

function M.body(req: any): ({ [string]: any }?, error?)
    local raw, raw_err = req:body()
    if raw_err then
        return nil, errors.new({ kind = errors.INVALID, message = "invalid request body" })
    end
    if not raw or raw == "" then return {}, nil end
    if type(raw) ~= "string" then
        return nil, errors.new({ kind = errors.INVALID, message = "invalid request body" })
    end
    local decoded, err = json.decode(raw)
    if err or type(decoded) ~= "table" then
        return nil, errors.new({ kind = errors.INVALID, message = "invalid json" })
    end
    return decoded :: { [string]: any }, nil
end

return M
