-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local json = require("json")
local gateway = require("gateway")
local logger = require("logger")
local redact = require("redact")
local function serve(hook: boolean)
    local req, req_err = http.request({max_body = 524288})
    local res = http.response()
    if not req or not res then return end
    res:set_content_type(http.CONTENT.JSON)
    local token = (req:header("Authorization") or ""):match("^Bearer (%S+)$") or ""
    local raw, read_err = req:body()
    local body, decode_err = json.decode(raw or "")
    if read_err or decode_err or type(body) ~= "table" then res:set_status(400); res:write_json({error = "request body must be a JSON object"}); return end
    local reply, err, tool_id = gateway.handle(req:param("action_id") or "", token, body, hook)
    if not reply then
        local native = err or errors.new({kind = errors.INTERNAL, message = "gateway returned no response"})
        local raw_details = native:details()
        local raw_code = type(raw_details) == "table" and raw_details.code or nil
        local credential = errors.is(native, errors.PERMISSION_DENIED) and raw_code == "autocode.gateway_credential_invalid"
        local redactor = redact.new(token)
        if not credential then
            logger:error("autocode gateway unavailable", {
                kind = native:kind(),
                code = redact.apply(redactor, tostring(raw_code or "")),
                message = redact.apply(redactor, native:message()),
                run_id = redact.apply(redactor, req:param("action_id") or ""),
                tool_id = tool_id and redact.apply(redactor, tool_id),
            })
        end
        res:set_status(credential and 401 or 500)
        local public_message = credential and "invalid run credential" or "run gateway unavailable"
        local public_code = credential and "autocode.gateway_credential_invalid" or "autocode.gateway_unavailable"
        local safe_details = type(raw_code) == "string" and raw_code ~= "" and {code = raw_code} or {}
        local encoded = json.encode({error = public_message, code = public_code,
            kind = native:kind(), retryable = native:retryable(), details = safe_details,
            error_native = {kind = native:kind(), message = public_message, retryable = native:retryable(), details = safe_details}})
        local filtered = json.decode(redact.apply(redactor, encoded))
        res:write_json(filtered)
        return
    end
    if not hook and body.id == nil then res:set_status(202); return end
    res:write_json(reply)
end
return {mcp = function() serve(false) end, hook = function() serve(true) end}
