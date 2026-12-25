local entry_types = require("entry_types")
local support = require("support")

local function handler(): (any?, error?)
    local _, res = support.context()
    if not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local types, err = entry_types.list()
    if err then support.fail(res, err); return nil, nil end
    res:write_json({ success = true, types = types })
    return nil, nil
end

return { handler = handler }
