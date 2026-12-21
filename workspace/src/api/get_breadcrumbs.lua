local handlers = require("handlers")
local support = require("support")

local function handler()
    local req, res = support.context()
    if not req or not res then return nil, "no http context" end
    local breadcrumbs, err = handlers.breadcrumbs(req:param("id"))
    if err then return support.fail(res, err) end
    res:write_json({ success = true, breadcrumbs = breadcrumbs })
end

return { handler = handler }
