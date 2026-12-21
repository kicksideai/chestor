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
local fixture = {
    CONTENT = { JSON = "application/json" },
    request = function()
        return {
            body = function() return state.body, state.err end,
            param = function() return "schema-id" end,
        }
    end,
    response = function()
        return {
            set_content_type = function(_, value) state.content_type = value end,
            set_status = function(_, value) state.status = value end,
            write_json = function(_, value) state.response = value end,
        }
    end,
}
package.preload.http = function() return fixture end
package.preload.http_errors = function() return {
    classify = function(err)
        if type(err) == "table" and STATUS[err._kind] then return STATUS[err._kind] end
        return 500
    end,
} end
package.preload.logger = function() return { error = function(_, msg, fields) logged[#logged + 1] = { msg = msg, fields = fields } end } end
package.preload.support = function() return {
    context = function() return fixture.request(), fixture.response() end,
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
package.preload.json = function()
    return { decode = function(...)
        state.decodes = state.decodes + 1
        assert(select("#", ...) == 1, "decoder receives only the body")
        local body = ...
        if body == "{invalid" then return nil, "invalid json" end
        return { commands = { { type = "table.added" } } }, nil
    end }
end
package.preload.materializer = function() return { open_db = function()
    if state.db_error then return nil, state.db_error end
    return { release = function() state.releases = (state.releases or 0) + 1 end }, nil
end } end
package.preload.thread_access = function() return {
    WRITE = 2,
    gate_thread_access = function(_, id, mask)
        assert(id == "schema-id" and mask == 2)
        if state.access_error then return false, state.access_status, state.access_error, nil, state.access_native end
        return true, 200, nil
    end,
} end
package.preload.schema_state = function()
    return { apply = function(id, commands)
        state.writes = state.writes + 1
        assert(id == "schema-id")
        assert(commands[1].type == "table.added")
        if state.apply_error then return nil, state.apply_error end
        return { thread_id = id }, nil
    end }
end
local handler = dofile("src/api/apply_schema.lua")
state = { body = '{"commands":[]}', err = "body read failed", decodes = 0, writes = 0 }
handler.handler()
assert(state.status == 400 and state.response.success == false and state.response.error == "body read failed")
assert(state.decodes == 0 and state.writes == 0)
state = { body = "{invalid", decodes = 0, writes = 0 }
handler.handler()
assert(state.status == 400 and state.response.error == "invalid json" and state.writes == 0)
state = { body = '{"commands":[{"type":"table.added"}]}', decodes = 0, writes = 0 }
handler.handler()
assert(state.response.success == true and state.decodes == 1 and state.writes == 1)
for _, case in ipairs({
    { err = make_err(errors.INVALID, "bad input"), status = 400, msg = "bad input" },
    { err = make_err(errors.PERMISSION_DENIED, "denied"), status = 403, msg = "denied" },
    { err = make_err(errors.NOT_FOUND, "missing"), status = 404, msg = "missing" },
    { err = make_err(errors.CONFLICT, "conflict"), status = 409, msg = "conflict" },
    { err = make_err(errors.UNAVAILABLE, "unavailable"), status = 503, msg = "unavailable" },
    { err = "storage failure", status = 500, msg = "Internal server error.", logged = "storage failure" },
}) do
    logged = {}
    state = { body = '{"commands":[{"type":"table.added"}]}', apply_error = case.err, decodes = 0, writes = 0 }
    handler.handler()
    assert(state.status == case.status, "expected " .. case.status .. ", got " .. tostring(state.status))
    assert(state.response.success == false and state.response.error == case.msg)
    if case.logged then assert(#logged == 1 and logged[1].fields.error == case.logged) end
end
for _, case in ipairs({
    { status = 403, kind = errors.PERMISSION_DENIED },
    { status = 404, kind = errors.NOT_FOUND },
    { status = 500, kind = errors.INTERNAL },
}) do
    logged = {}
    state = { body = '{"commands":[{"type":"table.added"}]}', access_error = "access lookup fails",
        access_status = case.status, access_native = make_err(case.kind, "access lookup fails"), decodes = 0, writes = 0 }
    handler.handler()
    assert(state.status == case.status, "expected " .. case.status .. ", got " .. tostring(state.status))
    local expected_msg = case.status == 500 and "Internal server error." or "access lookup fails"
    assert(state.response.success == false and state.response.error == expected_msg)
    if case.status == 500 then assert(#logged == 1 and logged[1].fields.error == "access lookup fails") end
    assert(state.writes == 0 and state.decodes == 0 and state.releases == 1)
end
logged = {}
state = { db_error = "database unavailable", decodes = 0, writes = 0 }
handler.handler()
assert(state.status == 500 and state.response.error == "Internal server error.")
assert(#logged == 1 and logged[1].fields.error == "database unavailable")
assert(state.writes == 0 and state.decodes == 0)
print("Schema apply HTTP: passed")
