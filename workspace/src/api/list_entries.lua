local handlers = require("handlers")
local support = require("support")

local function handler(): (any?, error?)
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local entries, err = handlers.list(req:query("parent_id"))
    if err then support.fail(res, err); return nil, nil end
    local items = {}
    for _, entry in ipairs(entries) do
        table.insert(items, { id = entry.id, label = entry.name ~= "" and entry.name or "Untitled component", icon = entry.icon })
    end
    res:write_json({ success = true, entries = entries, items = items })
    return nil, nil
end

return { handler = handler }
