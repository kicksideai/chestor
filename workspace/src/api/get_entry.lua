local http = require("http")
local handlers = require("handlers")
local support = require("support")

local function handler(): (any?, error?)
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local entry, err = handlers.get(req:param("id"))
    if err then support.fail(res, err); return nil, nil end
    if not entry then support.respond_error(res, http.STATUS.NOT_FOUND, "entry not found"); return nil, nil end
    res:write_json({ success = true, entry = entry })
    return nil, nil
end

return { handler = handler }
