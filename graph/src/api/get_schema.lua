local graph = require("graph")
local support = require("support")

local function handler()
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local value, err = graph.schema(tostring(req:param("id") or ""), support.options(req))
    support.write(res, "schema", value, err)
end

return { handler = handler }
