local handlers = require("handlers")
local support = require("support")

local function handler(): (any?, error?)
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local breadcrumbs, err = handlers.breadcrumbs(req:param("id"))
    if err then support.fail(res, err); return nil, nil end
    res:write_json({ success = true, breadcrumbs = breadcrumbs })
    return nil, nil
end

return { handler = handler }
