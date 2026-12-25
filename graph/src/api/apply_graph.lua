local json = require("json")
local graph = require("graph")
local materializer = require("materializer")
local thread_access = require("thread_access")
local support = require("support")

local M = {}

function M.apply()
    local req, res = support.context()
    if not req or not res then return nil, errors.new({ kind = errors.INTERNAL, message = "no http context" }) end
    local id = tostring(req:param("id") or "")
    local db, db_err = materializer.open_db()
    if not db then
        support.write(res, "graph", nil, db_err)
        return
    end
    local allowed, _, access_err, _, access_native = thread_access.gate_thread_access(db, id, thread_access.WRITE)
    db:release()
    if not allowed then
        support.write(res, "graph", nil, access_native or access_err)
        return
    end
    local raw, read_err = req:body()
    if read_err then
        support.write(res, "graph", nil, errors.new({ kind = errors.INVALID, message = tostring(read_err) }))
        return
    end
    local body, decode_err = json.decode(raw)
    if decode_err or type(body) ~= "table" then
        support.write(res, "graph", nil, errors.new({ kind = errors.INVALID, message = "invalid json" }))
        return
    end
    local saved, err = graph.apply(id, body.commands or {})
    support.write(res, "graph", saved, err)
end

return M
