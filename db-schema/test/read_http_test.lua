local state
local logged = {}
local function make_err(kind, message)
    return setmetatable({ _kind = kind, _msg = message }, { __tostring = function(s) return s._msg end })
end
errors = {
    INVALID = "invalid",
    PERMISSION_DENIED = "permission_denied",
    NOT_FOUND = "not_found",
    CONFLICT = "conflict",
    ALREADY_EXISTS = "already_exists",
    UNAVAILABLE = "unavailable",
    INTERNAL = "internal",
    new = function(t) return make_err(t.kind, t.message) end,
    is = function(e, k) return type(e) == "table" and e._kind == k end,
}
local STATUS = { invalid = 400, permission_denied = 403, not_found = 404, conflict = 409, already_exists = 409, unavailable = 503, internal = 500 }
local http = {
    CONTENT = { JSON = "application/json" },
    request = function() return { param = function() return "private-component" end } end,
    response = function() return {
        set_content_type = function() end,
        set_status = function(_, status) state.status = status end,
        write_json = function(_, body) state.body = body end,
    } end,
}
package.preload.http = function() return http end
package.preload.http_errors = function() return {
    classify = function(err)
        if type(err) == "table" and STATUS[err._kind] then return STATUS[err._kind] end
        return 500
    end,
} end
package.preload.logger = function() return { error = function(_, msg, fields) logged[#logged + 1] = { msg = msg, fields = fields } end } end
package.preload.support = function() return {
    context = function() return http.request(), http.response() end,
    write = function(res, key, value, err)
        if err then
            local status = package.preload.http_errors().classify(err)
            if status >= 500 then logged[#logged + 1] = { msg = "db-schema request failed", fields = { status = status, error = tostring(err) } } end
            res:set_status(status)
            res:write_json({ success = false, error = status == 500 and "Internal server error." or tostring(err) })
        else
            res:write_json({ success = true, [key] = value })
        end
    end,
} end
package.preload.materializer = function() return { open_db = function()
    if state.db_error then return nil, state.db_error end
    return { release = function() state.releases = state.releases + 1 end }, nil
end } end
package.preload.thread_access = function() return {
    READ = 1,
    gate_thread_access = function(_, id, mask)
        assert(id == "private-component" and mask == 1)
        if state.access_error then
            return false, state.access_status, state.access_error, nil, state.access_native
        end
        return true, 200, nil
    end,
} end
package.preload.schema_state = function() return { state = function(id)
    state.reads = state.reads + 1
    if state.read_error then return nil, state.read_error end
    return { thread_id = id }, nil
end } end
local handler = dofile("src/api/get_schema.lua")
for _, case in ipairs({
    { status = 403, message = "permission denied", kind = errors.PERMISSION_DENIED },
    { status = 404, message = "thread not found", kind = errors.NOT_FOUND },
    { status = 500, message = "access lookup failure", kind = errors.INTERNAL },
}) do
    logged = {}
    state = { access_error = case.message, access_status = case.status, access_native = make_err(case.kind, case.message), reads = 0, releases = 0 }
    handler.handler()
    assert(state.status == case.status, "expected " .. case.status .. ", got " .. tostring(state.status))
    local expected_msg = case.status == 500 and "Internal server error." or case.message
    assert(state.body.success == false and state.body.error == expected_msg)
    if case.status == 500 then assert(#logged == 1 and logged[1].fields.error == case.message) end
    assert(state.reads == 0, "inaccessible state must not be read")
    assert(state.releases == 1, "preflight releases its database connection")
end
state = { reads = 0, releases = 0 }
handler.handler()
assert(state.body.success == true and state.body.schema.thread_id == "private-component")
assert(state.reads == 1 and state.releases == 1)
for _, case in ipairs({
    { err = make_err(errors.INVALID, "bad input"), status = 400, msg = "bad input" },
    { err = make_err(errors.PERMISSION_DENIED, "denied"), status = 403, msg = "denied" },
    { err = make_err(errors.NOT_FOUND, "missing"), status = 404, msg = "missing" },
    { err = make_err(errors.CONFLICT, "conflict"), status = 409, msg = "conflict" },
    { err = make_err(errors.UNAVAILABLE, "unavailable"), status = 503, msg = "unavailable" },
    { err = "storage failure", status = 500, msg = "Internal server error.", logged = "storage failure" },
}) do
    logged = {}
    state = { reads = 0, releases = 0, read_error = case.err }
    handler.handler()
    assert(state.status == case.status, "expected " .. case.status .. ", got " .. tostring(state.status))
    assert(state.body.success == false and state.body.error == case.msg)
    if case.logged then assert(#logged == 1 and logged[1].fields.error == case.logged) end
end
logged = {}
state = { reads = 0, releases = 0, db_error = "database unavailable" }
handler.handler()
assert(state.status == 500 and state.body.error == "Internal server error.")
assert(#logged == 1 and logged[1].fields.error == "database unavailable")
assert(state.reads == 0 and state.releases == 0)
print("db-schema read HTTP: passed")
