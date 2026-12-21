-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local crypto = require("crypto")
local contract = require("contract")
local sql = require("sql")

local PROBE = "app:journal_access_probe"
local THREADS = "kickside.core:threads"
local JOURNAL_KIND = "chestor.journal:journal_kind"
local THREAD_CLASS = "workspace.journal"
local GROUPS = { "journal_test" }

local function uuid(): string
    local id, err = crypto.random.uuid()
    test.is_nil(err)
    return tostring(id)
end

local function create_journal(owner_id: string): string
    local actor = security.new_actor(owner_id, { security_groups = GROUPS })
    local scope = security.named_scope("wippy.security:process")
    local def, derr = contract.get(THREADS)
    test.is_nil(derr)
    local inst, oerr = def:with_actor(actor):with_scope(scope):open()
    test.is_nil(oerr)
    local created, err = inst:create({
        impl_id = JOURNAL_KIND,
        thread_class = THREAD_CLASS,
        title = "Access gate test " .. uuid(),
    })
    test.is_nil(err)
    return tostring((created :: any).component_id or (created :: any).thread_id)
end

local function count_rows(table_name: string, journal_id: string): number
    local db, derr = sql.get("app:db")
    test.is_nil(derr)
    local db_type = tostring(db:type())
    local query = db_type == "postgres"
        and ("SELECT COUNT(*) AS n FROM " .. table_name .. " WHERE journal_id = $1")
        or ("SELECT COUNT(*) AS n FROM " .. table_name .. " WHERE journal_id = ?")
    local rows, qerr = db:query(query, { journal_id })
    db:release()
    test.is_nil(qerr)
    return tonumber(rows and rows[1] and (rows[1] :: any).n) or 0
end

local function call_as(user_id: string, op: string, journal_id: string, body: any): any
    local actor = security.new_actor(user_id, { security_groups = GROUPS })
    local scope = security.named_scope("wippy.security:process")
    local result, err = funcs.new():with_actor(actor):with_scope(scope):call(PROBE, {
        op = op,
        journal_id = journal_id,
        body = body,
    })
    test.is_nil(err)
    test.not_nil(result)
    return result
end

local function define_tests()
    test.describe("Journal access checks before work", function()
        test.it("refuses inaccessible journal before cursor, span, state, or empty-search work", function()
            local owner_id = "journal-owner-" .. uuid()
            local stranger_id = "journal-stranger-" .. uuid()
            local journal_id = create_journal(owner_id)
            local missing_id = uuid()

            local before_cursors = count_rows("chestor_journal_cursors", journal_id)
            local before_spans = count_rows("chestor_journal_spans", journal_id)

            local cases = {
                { name = "attach_span stranger", op = "attach_span", id = journal_id, user = stranger_id, body = { agent_id = "agent-probe" } },
                { name = "attach_span missing", op = "attach_span", id = missing_id, user = owner_id, body = { agent_id = "agent-probe" } },
                { name = "append_entry stranger", op = "append_entry", id = journal_id, user = stranger_id, body = { body = "nope", lease_id = "missing-lease" } },
                { name = "update_digest stranger with source_seq", op = "update_digest", id = journal_id, user = stranger_id, body = { digest = "nope", source_seq = 1 } },
                { name = "create_checkpoint stranger", op = "create_checkpoint", id = journal_id, user = stranger_id, body = { body = "nope", lease_id = "missing-lease" } },
                { name = "upsert_task stranger with command_id", op = "upsert_task", id = journal_id, user = stranger_id, body = { title = "nope", command_id = "cmd-1" } },
                { name = "link_artifact stranger", op = "link_artifact", id = journal_id, user = stranger_id, body = { lease_id = "missing-lease" } },
                { name = "focus_task stranger", op = "focus_task", id = journal_id, user = stranger_id, body = { task_id = "t1", lease_id = "missing-lease" } },
                { name = "recall.search empty query stranger", op = "search_empty", id = journal_id, user = stranger_id, body = {} },
                { name = "recall.search empty query missing", op = "search_empty", id = missing_id, user = owner_id, body = {} },
            }

            for _, case in ipairs(cases) do
                local result = call_as(case.user, case.op, case.id, case.body)
                test.is_false((result :: any).ok, case.name .. " must refuse")
                test.is_true(errors.is((result :: any).err, errors.NOT_FOUND),
                    case.name .. " expected NOT_FOUND, got " .. tostring((result :: any).err))
            end

            test.eq(count_rows("chestor_journal_cursors", journal_id), before_cursors, "no cursor row written")
            test.eq(count_rows("chestor_journal_spans", journal_id), before_spans, "no span row written")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
