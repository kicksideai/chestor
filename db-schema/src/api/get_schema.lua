local schema_state = require("schema_state")
local support = require("support")
local materializer = require("materializer")
local thread_access = require("thread_access")

local function handler()
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local id = tostring(req:param("id") or "")
    local db, db_err = materializer.open_db()
    if not db then
        support.write(res, "schema", nil, db_err)
        return
    end
    local allowed, _, access_err, _, access_native = thread_access.gate_thread_access(db, id, thread_access.READ)
    db:release()
    if not allowed then
        support.write(res, "schema", nil, access_native or access_err)
        return
    end
    local state, err = schema_state.state(id)
    support.write(res, "schema", state, err)
end

return { handler = handler }
