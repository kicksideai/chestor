local http = require("http")
local handlers = require("handlers")
local support = require("support")

local function handler(): (any?, error?)
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local result, err = handlers.delete(req:param("id"))
    if err then support.fail(res, err); return nil, nil end
    res:set_status(result.in_progress == true and http.STATUS.ACCEPTED or http.STATUS.OK)
    res:write_json({ success = true, deleted = result.deleted == true, in_progress = result.in_progress == true,
        status = result.status, job_id = result.job_id, cleanup_pending = result.cleanup_pending, kind = result.kind,
        retryable = result.retryable, details = result.details })
    return nil, nil
end

return { handler = handler }
