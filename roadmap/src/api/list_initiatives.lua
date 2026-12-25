local roadmap = require("roadmap")
local support = require("support")

local function handler()
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local value, err = roadmap.initiatives(support.entry_id(req), support.options(req))
    support.write(res, "initiatives", value, err)
end

return { handler = handler }
