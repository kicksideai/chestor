local handlers = require("handlers")
local support = require("support")

local function handler(): (any?, error?)
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local input, body_err = support.body(req)
    if not input then support.fail(res, body_err); return nil, nil end
    local entry, err = handlers.move(req:param("id"), input.parent_id)
    if err then support.fail(res, err); return nil, nil end
    res:write_json({ success = true, entry = entry })
    return nil, nil
end

return { handler = handler }
