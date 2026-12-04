-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local identity = require("identity")
local repo = require("repo")
local jobs = require("jobs")
local test = require("test")

local INITIAL = "chestor.autocode.migrations:01_create_tables"
local VERDICT = "chestor.autocode.migrations:02_add_run_verdict"

local function query(statement, params)
    local db, open_err = sql.get("app:db")
    test.is_nil(open_err)
    local rows, err = db:query(statement, params or {})
    db:release()
    test.is_nil(err, tostring(err))
    return rows
end

local function execute(statement, params)
    local db, open_err = sql.get("app:db")
    test.is_nil(open_err)
    local _, err = db:execute(statement, params or {})
    db:release()
    test.is_nil(err, tostring(err))
end

local function has_verdict()
    local db, err = sql.get("app:db")
    test.is_nil(err)
    local postgres = db:type() == sql.type.POSTGRES
    db:release()
    local columns = postgres and query([[SELECT column_name AS name FROM information_schema.columns
        WHERE table_schema = current_schema() AND table_name = 'chestor_autocode_runs']])
        or query("PRAGMA table_info(chestor_autocode_runs)")
    for _, column in ipairs(columns) do
        if column.name == "verdict" then return true end
    end
    return false
end

local function migrate(id, direction, count)
    local entry, lookup_err = registry.get(id)
    test.is_nil(lookup_err)
    test.eq(entry.meta.target_db, "app:db")
    local result, err = funcs.call(id, {database_id = entry.meta.target_db, id = id, direction = direction})
    test.is_nil(err, tostring(err))
    test.eq(result.status, "complete", tostring(result.error or (result.migrations and result.migrations[1].error)))
    test.eq(result.applied, count)
end

local function detail(member, id)
    local response = identity.request(member, "GET", "/autocode/runs/" .. id)
    test.eq(response.status, 200, response.body)
    test.eq(response.json.run.id, id)
    return response.json.run
end

local function cases()
    test.describe("Autocode verdict migration", function()
        test.it("upgrades a queued run from migration 01 and preserves verdicts on 0.1.27 installs", function()
            test.eq(#query("SELECT id FROM _migrations WHERE id = $1", {INITIAL}), 1)
            test.eq(#query("SELECT id FROM _migrations WHERE id = $1", {VERDICT}), 0)
            test.is_false(has_verdict(), "migration 01 must create the 0.1.26 schema")

            local member, id = identity.member(), uuid.v7()
            execute([[INSERT INTO chestor_autocode_runs
                (id, owner_id, actor_id, actor_context, agent, account_id, image_id, prompt, timeout_ms, status)
                VALUES ($1, $2, $2, '{}', 'claude', 'account', 'image', 'existing run', 1000, 'queued')]], {id, member.id})

            migrate(INITIAL, "up", 0)
            migrate(VERDICT, "up", 1)
            test.eq(query("SELECT verdict FROM chestor_autocode_runs WHERE id = $1", {id})[1].verdict, "{}")
            local before = detail(member, id)
            test.eq(before.status, "queued")
            test.eq(before.prompt, "existing run")
            test.is_nil(before.outcome)
            local worker_run, read_err = repo.stored_run(id)
            test.is_nil(read_err, tostring(read_err))
            test.eq(worker_run.status, "queued")
            test.is_nil(worker_run.verdict)

            migrate(VERDICT, "down", 1)
            test.is_false(has_verdict())
            execute("ALTER TABLE chestor_autocode_runs ADD COLUMN verdict TEXT NOT NULL DEFAULT '{}'")
            execute([[UPDATE chestor_autocode_runs SET verdict = $1, status = 'succeeded',
                finished_at = '2026-11-01T00:00:00Z' WHERE id = $2]], {'{"outcome":"passed","reason":"verified"}', id})
            migrate(VERDICT, "up", 1)
            local after = detail(member, id)
            test.eq(after.outcome, "passed")
            test.eq(after.outcome_reason, "verified")
            identity.release(member)
        end)

        test.it("shows the failed worker attempt after restoring the verdict column", function()
            migrate(VERDICT, "down", 1)
            local member = identity.member()
            local id, create_err = repo.create_run(member.id, {actor_id = member.id, actor_context = "{}"},
                {agent = "claude", account_id = uuid.v7(), image_id = uuid.v7(), options = {}, unattended = true,
                    repo_url = "", prompt = "existing run", timeout_ms = 60000})
            test.is_nil(create_err)
            local job_id = query("SELECT job_id FROM chestor_autocode_runs WHERE id = $1", {id})[1].job_id
            local _, wake_err = jobs.nudge_workers()
            test.is_nil(wake_err)
            local deadline = time.now():add("10s")
            local job
            repeat
                local read_err
                job, read_err = jobs.get_job(job_id)
                test.is_nil(read_err)
                if job.last_error and job.last_error:find("verdict", 1, true) then break end
                time.sleep("50ms")
            until time.now():after(deadline)
            test.eq(job.status, "pending")
            test.eq(job.attempts, 1)
            test.is_nil(job.scheduled_at)
            test.is_true(job.last_error and job.last_error:find("verdict", 1, true) ~= nil)

            migrate(VERDICT, "up", 1)
            local response = identity.request(member, "GET", "/autocode/runs/" .. id)
            identity.release(member)
            test.eq(response.status, 200, response.body)
            test.eq(response.json.run.status, "queued")
            test.eq(response.json.run.started_at, "")
            test.eq(response.json.run.finished_at, "")
            test.eq(#response.json.events, 0)
            test.eq(response.json.run.error, "Last worker attempt failed. No retry is scheduled. " .. job.last_error)
        end)
    end)
end

return {run = test.run_cases(cases)}
