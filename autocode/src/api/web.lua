-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http_errors = require("http_errors")
local client = require("client")
local boundary = require("boundary")
local http = require("http")
local json = require("json")
local logger = require("logger")
local security = require("security")

type NumberQuery = number | string
type Body = {[string]: unknown}
type Context = {req: http.Request, res: http.Response}

local M = {}

M.STATUS = http.STATUS

function M.reply(res: http.Response, status: number, body: {[string]: unknown}): ()
    res:set_status(status)
    res:write_json(body)
end

function M.fail(res: http.Response, status: number, message: string): ()
    local kind = status == M.STATUS.UNAUTHORIZED and errors.PERMISSION_DENIED or errors.INVALID
    local err = boundary.error(kind, "autocode.invalid_request", message)
    M.reply(res, status, {success = false, error = message, kind = err:kind(), retryable = false, details = err:details()})
end

local function public_server_message(status: number): string
    if status == M.STATUS.SERVICE_UNAVAILABLE then return "Service unavailable." end
    if status == M.STATUS.GATEWAY_TIMEOUT then return "Request timed out." end
    return "Internal server error."
end

local function public_server_details(details: unknown): {[string]: unknown}
    if type(details) == "table" and type((details :: {[string]: unknown}).code) == "string" then
        return {code = (details :: {[string]: unknown}).code}
    end
    return {}
end

function M.fail_with(res: http.Response, err: error?): ()
    local status = http_errors.classify(err)
    local native = boundary.native(err) or boundary.error(errors.INTERNAL, "autocode.internal", "request failed")
    if status >= 500 then
        logger:error("autocode request failed", { status = status, kind = native:kind(), error = native:message(), details = native:details() })
        M.reply(res, status, {success = false, error = public_server_message(status), kind = native:kind(),
            retryable = native:retryable(), details = public_server_details(native:details())})
        return
    end
    M.reply(res, status, {success = false, error = native:message(), kind = native:kind(),
        retryable = native:retryable(), details = native:details()})
end

function M.respond(res: http.Response, result: Body?, err: error?, status: number): ()
    if err or not result then return M.fail_with(res, err) end
    result.success = true
    M.reply(res, status, result)
end

function M.dispatch(ctx: Context, contract_id: string, method: string, input: Body, status: number): ()
    local result, err = client.call(contract_id, method, input)
    M.respond(ctx.res, result, err, status)
end

function M.open(): Context?
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil end
    res:set_content_type(http.CONTENT.JSON)
    local actor = security.actor()
    if not actor then
        M.fail(res, M.STATUS.UNAUTHORIZED, "authentication required")
        return nil
    end
    return {req = req, res = res}
end

function M.param(ctx: Context, name: string): string?
    local value = ctx.req:param(name)
    if not value or value == "" then
        M.fail(ctx.res, M.STATUS.BAD_REQUEST, name .. " is required")
        return nil
    end
    return value
end

function M.body(ctx: Context): Body?
    local raw, read_err = ctx.req:body()
    if read_err or type(raw) ~= "string" or not raw:match("^%s*{") then
        M.fail(ctx.res, M.STATUS.BAD_REQUEST, "request body must be a JSON object")
        return nil
    end
    local data, err = json.decode(raw)
    if err or type(data) ~= "table" then
        M.fail(ctx.res, M.STATUS.BAD_REQUEST, "request body must be a JSON object")
        return nil
    end
    local body: Body = {}
    for key, value in pairs(data) do
        if type(key) ~= "string" then
            M.fail(ctx.res, M.STATUS.BAD_REQUEST, "request body must be a JSON object")
            return nil
        end
        body[key] = value
    end
    return body
end

function M.number_query(ctx: Context, name: string): NumberQuery?
    local value = ctx.req:query(name)
    return value and (tonumber(value) or value) or nil
end

return M
