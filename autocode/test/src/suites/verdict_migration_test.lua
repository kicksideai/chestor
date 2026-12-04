-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local identity = require("identity")
local build_fixture = require("build_fixture")
local repo = require("repo")
local jobs = require("jobs")
local test = require("test")

local INITIAL = "chestor.autocode.migrations:01_create_tables"
local VERDICT = "chestor.autocode.migrations:02_add_run_verdict"
local RECONNECT = "chestor.autocode.migrations:03_add_account_reconnect_reason"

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

        test.it("upgrades account health from 0.1.29 and preserves ordinary error text", function()
            test.eq(#query("SELECT id FROM _migrations WHERE id = $1", {VERDICT}), 1)
            test.eq(#query("SELECT id FROM _migrations WHERE id = $1", {RECONNECT}), 0)
            local id = uuid.v7()
            local message = "authentication_failed: existing diagnostic text"
            execute([[INSERT INTO chestor_autocode_account_state (account_id, last_error, reservation_order)
                VALUES ($1, $2, 7)]], {id, message})
            migrate(RECONNECT, "up", 1)
            migrate(RECONNECT, "up", 0)
            local states, err = repo.account_states({id})
            test.is_nil(err)
            test.eq(states[id].last_error, message)
            test.eq(states[id].reservation_order, 7)
            test.is_nil(states[id].reconnect_reason)
        end)

        test.it("settles a deterministic read failure before dispatch", function()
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
                if job.status == "pending" and job.execution_seq > 0 and not job.scheduled_at then break end
                time.sleep("50ms")
            until time.now():after(deadline)
            test.eq(job.status, "pending")
            test.eq(job.execution_seq, 1)
            test.is_nil(job.scheduled_at)
            test.not_nil(job.last_error:find("verdict", 1, true))

            local row = query("SELECT status, dispatch_state, started_at, finished_at FROM chestor_autocode_runs WHERE id = $1", {id})[1]
            test.eq(row.status, "failed")
            test.eq(row.dispatch_state, "waiting")
            test.eq(row.started_at, "")
            test.neq(row.finished_at, "")

            migrate(VERDICT, "up", 1)
            local run = detail(member, id)
            local list = identity.request(member, "GET", "/autocode/runs")
            identity.release(member)
            test.eq(run.status, "failed")
            test.not_nil(run.error:find("verdict", 1, true), run.error)
            test.not_nil(run.error_native)
            test.eq(run.error_native.retryable, false)
            test.eq(list.status, 200, list.body)
            test.eq(list.json.runs[1].id, id)
            test.eq(list.json.runs[1].status, "failed")
        end)

        test.it("leaves a retryable pre-dispatch failure queued for Jobs to reschedule", function()
            local admin = identity.admin()
            local catalog = identity.request(admin, "GET", "/autocode/catalog")
            test.eq(catalog.status, 200, catalog.body)
            local allows
            for _, agent in ipairs(catalog.json.agents) do
                if agent.id == "claude" then allows = agent.capabilities end
            end
            test.not_nil(allows)
            local settings = {network = "none", allows = allows}
            local image_id, image_err = identity.call(admin, "app:fixture_register", "image", {title = "Retryable worker fixture",
                ref = "chestor-autocode-harness:missing", home = "/opt/agent", status = "ready", agents = {"claude"}, last_error = ""},
                {dockerfile = "", settings = settings})
            test.is_nil(image_err)
            build_fixture.ready(image_id, admin.id, "/opt/agent", settings, identity.call(admin, "app:fixture_image_revision", image_id))
            local account = identity.request(admin, "POST", "/autocode/accounts",
                {agent = "claude", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", label = "Retryable fixture", secret = "harness-oauth-" .. string.rep("r", 32)})
            test.eq(account.status, 201, account.body)
            local submitted = identity.request(admin, "POST", "/autocode/runs",
                {agent = "claude", image_id = image_id, account_id = account.json.id, prompt = "retry fixture"})
            test.eq(submitted.status, 201, submitted.body)
            local run_id = submitted.json.run_id
            local job_id = repo.stored_run(run_id).job_id
            local deadline = time.now():add("10s")
            local job
            repeat
                local read_err
                job, read_err = jobs.get_job(job_id)
                test.is_nil(read_err)
                if job.last_error and job.status == "pending" then break end
                time.sleep("20ms")
            until time.now():after(deadline)
            test.eq(job.status, "pending")
            test.not_nil(job.scheduled_at)
            test.not_nil(job.last_error and job.last_error:find("unable to resolve docker endpoint", 1, true), job.last_error)
            local run = repo.stored_run(run_id)
            test.eq(run.status, "queued")
            test.eq(run.dispatch_state, "waiting")
            test.is_nil(run.pending_status)
            test.eq(run.finished_at, "")
            test.eq(run.error_native.retryable, true)
            test.eq(run.error_native.details.code, "autocode.docker_unavailable")
            local cancel = identity.request(admin, "POST", "/autocode/runs/" .. run_id .. "/cancel")
            test.eq(cancel.status, 200, cancel.body)
            identity.release(admin)
        end)
    end)
end

return {run = test.run_cases(cases)}
