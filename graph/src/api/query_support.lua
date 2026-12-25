local http = require("http")
local http_errors = require("http_errors")
local logger = require("logger")

local M = {}

function M.context(): (any?, any?)
    local req = http.request()
    local res = http.response()
    if res then res:set_content_type(http.CONTENT.JSON) end
    return req, res
end

function M.options(req: any): any
    local options: any = {}
    for _, key in ipairs({
        "id", "type", "parent_id", "search", "source_id", "target_id", "node_id",
        "target_type", "kind", "source_type", "source_component_id", "source_upload_id",
        "source_url", "limit", "cursor",
    }) do
        local value = req:query(key)
        if value ~= nil and value ~= "" then options[key] = value end
    end
    if req:query("roots_only") == "true" then options.roots_only = true end
    return options
end

local function public_server_message(status: number): string
    if status == http.STATUS.SERVICE_UNAVAILABLE then return "Service unavailable." end
    if status == http.STATUS.GATEWAY_TIMEOUT then return "Request timed out." end
    return "Internal server error."
end

function M.write(res: any, key: string, value: any, err: any)
    if err then
        local status = http_errors.classify(err)
        if status >= 500 then
            logger:error("graph request failed", { status = status, error = tostring(err) })
        end
        local message = status >= 500 and public_server_message(status) or tostring(err)
        res:set_status(status)
        res:write_json({ success = false, error = message })
    else
        res:write_json({ success = true, [key] = value })
    end
end

return M
