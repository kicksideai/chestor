-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The durable run path: a member's submission records the run with its job,
-- the runner resolves the member's identity, admits the run again under it
-- and settles it. A missing image settles as failed through the real worker.
-- Runs stay their owner's, and retention removes settled runs with their events.
local test = require("test")
local identity = require("identity")
local build_fixture = require("build_fixture")
local repo = require("repo")
local time = require("time")
local funcs = require("funcs")
local docker = require("docker")

local READ = 1
local SECRET = "harness-oauth-" .. string.rep("r", 32)

local function cases()
    test.describe("autocode runs", function()
        local users = {}
        local local_images = {}
        local function track(user)
            users[#users + 1] = user
            return user
        end

        test.after_each(function()
            for _, ref in ipairs(local_images) do
                local code, err = docker.run({"image", "rm", ref})
                test.is_nil(err)
                test.eq(code, 0)
            end
            local_images = {}
            for _, user in ipairs(users) do identity.release(user) end
            users = {}
        end)

        local function share(user, id, mask)
            local response = identity.request(user, "POST", "/component-access/share/" .. id,
                {subject_id = identity.MEMBERS, subject_type = "group", access_mask = mask})
            test.eq(response.status, 200, response.body)
        end

        local function setup()
            local admin, member = track(identity.admin()), track(identity.member())
            local listed = identity.request(admin, "GET", "/autocode/catalog")
            local allows = {}
            for _, driver in ipairs(listed.json.agents) do
                if driver.id == "claude" then allows = driver.capabilities end
            end
            local settings = {network = "none", allows = allows}
            local image_id, err = identity.call(admin, "app:fixture_register", "image", {title = "Missing image",
                ref = "chestor-autocode-harness:missing", home = "/opt/agent", status = "ready", agents = {"claude"}, last_error = ""},
                {dockerfile = "", settings = settings})
            test.is_nil(err)
            build_fixture.ready(image_id, admin.id, "/opt/agent", settings, identity.call(admin, "app:fixture_image_revision", image_id))
            share(admin, image_id, READ)
            local created = identity.request(member, "POST", "/autocode/accounts",
                {agent = "claude", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", label = "Login", secret = SECRET})
            test.eq(created.status, 201, created.body)
            return member, image_id, created.json.id
        end

        -- settled waits for the runner to settle the run.
        local function settled(member, id, tools)
            local stored = repo.stored_run(id)
            test.not_nil(stored.job_id)
            local deadline = time.now():add("90s")
            while true do
                local response
                if tools then
                    local result, err = identity.call(member, "chestor.autocode.traits:read_coding_run", {run_id = id})
                    test.is_nil(err, tostring(err))
                    response = {json = result, body = "tool run " .. id}
                else
                    response = identity.request(member, "GET", "/autocode/runs/" .. id)
                    test.eq(response.status, 200, response.body)
                end
                local status = response.json.run.status
                if status ~= "queued" and status ~= "running" then
                    local job = require("jobs").get_job(stored.job_id)
                    if job.status ~= "running" then
                        test.eq(job.status, "pending")
                        test.is_nil(job.scheduled_at)
                        return response
                    end
                end
                if time.now():after(deadline) then error("run " .. id .. " did not settle: " .. status) end
                time.sleep("250ms")
            end
        end

        test.it("re-prepares local settings under the saving manager and refreshes without a pull", function()
            local owner = track(identity.user({identity.SIGNED_IN, identity.MEMBERS, "app:autocode_managers"}))
            local manager = track(identity.user({identity.SIGNED_IN, identity.MEMBERS, "app:autocode_managers"}))
            local image_ref = "chestor-autocode-harness:local-" .. owner.id
            local_images[#local_images + 1] = image_ref
            local output = {}
            local code, err = docker.run({"build", "-t", image_ref, "-"}, {stdin = [[
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /opt/agent && chown node:node /opt/agent
USER node
]], on_line = function(line) output[#output + 1] = line end})
            test.is_nil(err)
            test.eq(code, 0, table.concat(output, "\n"))
            local inspected = {}
            code, err = docker.run({"image", "inspect", "--format", "{{len .RepoDigests}}", image_ref},
                {on_line = function(line) inspected[#inspected + 1] = line end})
            test.is_nil(err)
            test.eq(code, 0)
            test.eq(table.concat(inspected, ""), "0")
            local created = identity.request(owner, "POST", "/autocode/images", {ref = image_ref})
            test.eq(created.status, 201, created.body)
            test.is_nil(created.json.build_error)
            local image_id = created.json.id
            local function ready(previous)
                local deadline = time.now():add("180s")
                while true do
                    local build = repo.image_build(image_id)
                    if build and build.build_id ~= previous and build.finished_at ~= "" and build.projected then
                        test.eq(build.status, "ready", build.log)
                        test.is_nil(build.log:find("$ docker pull", 1, true), build.log)
                        return build
                    end
                    if time.now():after(deadline) then error("image build does not finish") end
                    time.sleep("100ms")
                end
            end
            local initial = ready()
            local ready_detail = identity.request(owner, "GET", "/autocode/images/" .. image_id)
            test.eq(ready_detail.json.image.status, "ready", ready_detail.body)
            test.is_true(ready_detail.json.image.usable)
            local granted = identity.request(owner, "POST", "/component-access/share/" .. image_id,
                {subject_id = manager.id, subject_type = "user", access_mask = 3})
            test.eq(granted.status, 200, granted.body)
            local updated = identity.request(manager, "PUT", "/autocode/images/" .. image_id, {memory = "8g"})
            test.eq(updated.status, 200, updated.body)
            local preparing = ready(initial.build_id)
            test.is_true(preparing.build_id ~= initial.build_id)
            test.eq(preparing.status, "ready")
            test.eq(preparing.mode, "initial")
            test.eq(preparing.identity.actor_id, manager.id)
            local refreshing = identity.request(manager, "GET", "/autocode/images/" .. image_id)
            test.eq(refreshing.json.image.status, "ready", refreshing.body)
            test.is_true(refreshing.json.image.usable)
            test.eq(refreshing.json.image.ref, image_ref)
            local saved = preparing
            test.eq(saved.recipe.settings.memory, "8g")
            test.eq(saved.recipe.revision, identity.call(manager, "app:fixture_image_revision", image_id))
            test.is_true(saved.recipe.revision > initial.recipe.revision)
            local refreshed = identity.request(manager, "POST", "/autocode/images/" .. image_id .. "/prepare")
            test.eq(refreshed.status, 200, refreshed.body)
            local fresh = ready(saved.build_id)
            test.eq(fresh.mode, "refresh")
            test.not_nil(fresh.log:find("local-only image: re-probing without pulling", 1, true), fresh.log)
            local failed_update = identity.request(manager, "PUT", "/autocode/images/" .. image_id, {ref = image_ref, home = "/proc/autocode"})
            test.eq(failed_update.status, 200, failed_update.body)
            local deadline = time.now():add("180s")
            repeat
                local build = repo.image_build(image_id)
                if build.build_id ~= fresh.build_id and build.finished_at ~= "" and build.projected then
                    test.eq(build.status, "failed", build.log)
                    test.eq(build.approved_recipe.ref, fresh.approved_recipe.ref)
                    break
                end
                test.is_false(time.now():after(deadline), "failed refresh does not settle")
                time.sleep("100ms")
            until false
            local failed_detail = identity.request(manager, "GET", "/autocode/images/" .. image_id)
            test.eq(failed_detail.json.image.status, "failed", failed_detail.body)
            test.is_true(failed_detail.json.image.usable)
            test.is_true(failed_detail.json.image.last_error ~= "")
            test.eq(failed_detail.json.image.agents[1], ready_detail.json.image.agents[1])
            local removed = identity.request(owner, "DELETE", "/autocode/images/" .. image_id .. "?remove=1")
            test.eq(removed.status, 200, removed.body)
            local_images = {}
        end)

        test.it("projects only declared task outcomes independently of session status", function()
            local admin = track(identity.admin())
            local ref = "autocode-outcomes:" .. admin.id
            local_images[#local_images + 1] = ref
            local lines = {}
            local code, build_err = docker.run({"build", "-t", ref, "-"}, {stdin = [=[
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*
RUN printf '%s\n' \
    '#!/usr/bin/env node' \
    'const fs = require("node:fs");' \
    'if (process.argv.includes("--version")) {' \
    '    console.log("codex-cli 0.172.0");' \
    '    process.exit(0);' \
    '}' \
    'const prompt = (fs.readFileSync(0, "utf8") || process.argv.at(-1)).split("\n")[0];' \
    'const schemaFlag = process.argv.indexOf("--output-schema");' \
    'if (prompt === "unrequested" ? schemaFlag !== -1 : schemaFlag <= process.argv.indexOf("exec")) process.exit(10);' \
    'if (schemaFlag !== -1) {' \
    '    const schema = JSON.parse(fs.readFileSync(process.argv[schemaFlag + 1], "utf8"));' \
    '    if (!schema.properties.outcome.enum.includes("failed")) process.exit(11);' \
    '}' \
    'const declaration = JSON.stringify({outcome: prompt === "passed" ? "passed" : "failed", reason: "Checked the task.", answer: "Task summary."});' \
    'const text = prompt === "missing" ? "I did not declare an outcome." : declaration;' \
    'console.log(JSON.stringify({type: "item.completed", item: {id: "command", type: "command_execution", status: "failed", exit_code: 7}}));' \
    'console.log(JSON.stringify({type: "item.completed", item: {id: "answer", type: "agent_message", text}}));' \
    'console.log(JSON.stringify({type: "turn.completed"}));' \
    > /usr/local/bin/codex && chmod +x /usr/local/bin/codex
RUN printf '%s\n' \
    '#!/usr/bin/env node' \
    'const fs = require("node:fs");' \
    'if (process.argv.includes("--version")) {' \
    '    console.log("2.1.296 (Claude Code)");' \
    '    process.exit(0);' \
    '}' \
    'if (process.argv.includes("--help")) {' \
    '    console.log("--json-schema");' \
    '    process.exit(0);' \
    '}' \
    'const prompt = (fs.readFileSync(0, "utf8") || process.argv.at(-1)).split("\n")[0];' \
    'const flag = process.argv.indexOf("--json-schema");' \
    'if (prompt === "unrequested" ? flag !== -1 : flag < 0) process.exit(10);' \
    'if (flag !== -1 && !JSON.parse(process.argv[flag + 1]).properties.outcome.enum.includes("failed")) process.exit(11);' \
    'const declaration = {outcome: prompt === "passed" ? "passed" : "failed", reason: "Checked the task.", answer: "Task summary."};' \
    'console.log(JSON.stringify({type: "result", subtype: "success", result: JSON.stringify(declaration),' \
    '    structured_output: prompt === "missing" ? undefined : declaration}));' \
    > /usr/local/bin/claude && chmod +x /usr/local/bin/claude
]=], on_line = function(line) lines[#lines + 1] = line end})
            test.is_nil(build_err)
            test.eq(code, 0, table.concat(lines, "\n"))

            local image = identity.request(admin, "POST", "/autocode/images", {ref = ref, home = "/opt/agent", network = "none", agents = {"codex", "claude"}})
            test.eq(image.status, 201, image.body)
            local image_id = image.json.id
            local deadline = time.now():add("180s")
            repeat
                local build = repo.image_build(image_id)
                if build and build.finished_at ~= "" and build.projected then
                    test.eq(build.status, "ready", build.log)
                    break
                end
                test.is_false(time.now():after(deadline), "image preparation does not finish")
                time.sleep("100ms")
            until false

            local catalog = identity.request(admin, "GET", "/autocode/catalog")
            test.eq(catalog.status, 200, catalog.body)
            local available = {}
            for _, driver in ipairs(catalog.json.agents) do
                for _, option in ipairs(driver.options) do
                    if option.name == "report_outcome" then available[driver.id] = option.type end
                end
            end

            for _, driver in ipairs({{id = "codex", credential = "env:CODEX_API_KEY", secret = "fixture-key"},
                {id = "claude", credential = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = SECRET}}) do
                local account = identity.request(admin, "POST", "/autocode/accounts", {
                    agent = driver.id, credential_kind = driver.credential, label = "Outcome fixture", secret = driver.secret,
                })
                test.eq(account.status, 201, account.body)
                for _, case in ipairs({{prompt = "failed", outcome = "failed"}, {prompt = "passed", outcome = "passed"},
                    {prompt = "missing"}, {prompt = "unrequested"}}) do
                    local submitted = identity.request(admin, "POST", "/autocode/runs", {
                        agent = driver.id, image_id = image_id, account_id = account.json.id, prompt = case.prompt,
                        options = case.prompt ~= "unrequested" and {report_outcome = true} or nil,
                    })
                    test.eq(submitted.status, 201, submitted.body)
                    local id = submitted.json.run_id
                    local run = settled(admin, id).json.run
                    test.eq(run.status, "succeeded", run.error)
                    test.eq(run.outcome, case.outcome)
                    test.eq(run.outcome_reason, case.outcome and "Checked the task." or nil)
                    if case.outcome then test.eq(run.result, "Task summary.") end

                    local listed = identity.request(admin, "GET", "/autocode/runs")
                    test.eq(listed.status, 200, listed.body)
                    local summary
                    for _, row in ipairs(listed.json.runs) do if row.id == id then summary = row end end
                    test.not_nil(summary, listed.body)
                    test.eq(summary.outcome, case.outcome)
                end
                test.eq(available[driver.id], "boolean")
            end
            local removed = identity.request(admin, "DELETE", "/autocode/images/" .. image_id .. "?remove=1")
            test.eq(removed.status, 200, removed.body)
            local_images = {}
        end)

        test.it("settles a submitted run through its job under the owner", function()
            local member, image_id = setup()
            local submitted = identity.request(member, "POST", "/autocode/runs",
                {agent = "claude", image_id = image_id, prompt = "say hello"})
            test.eq(submitted.status, 201, submitted.body)
            local done = settled(member, submitted.json.run_id)
            test.eq(done.json.run.status, "failed", done.body)
            test.not_nil(done.json.run.error:find("recorded image ID is no longer available", 1, true), done.json.run.error)
            test.is_nil(done.body:find(SECRET, 1, true), "the run record carries the credential")
            test.is_true(#done.json.events > 0, "the run recorded no events")
        end)

        test.it("keeps a run its owner's", function()
            local member, image_id = setup()
            local other = track(identity.member())
            local submitted = identity.request(member, "POST", "/autocode/runs",
                {agent = "claude", image_id = image_id, prompt = "say hello"})
            test.eq(submitted.status, 201, submitted.body)
            local id = submitted.json.run_id
            test.eq(identity.request(other, "GET", "/autocode/runs/" .. id).status, 404)
            test.eq(identity.request(other, "POST", "/autocode/runs/" .. id .. "/cancel").status, 404)
            settled(member, id)
            test.eq(identity.request(member, "POST", "/autocode/runs/" .. id .. "/cancel").status, 409)
        end)

        test.it("prunes settled runs with their events", function()
            local member, image_id = setup()
            local submitted = identity.request(member, "POST", "/autocode/runs",
                {agent = "claude", image_id = image_id, prompt = "say hello"})
            test.eq(submitted.status, 201, submitted.body)
            settled(member, submitted.json.run_id)
            local deleted, err = funcs.call("app:fixture_prune", time.now():add("1h"):utc():format_rfc3339())
            test.is_nil(err)
            test.is_true(deleted >= 1)
            test.eq(identity.request(member, "GET", "/autocode/runs/" .. submitted.json.run_id).status, 404)
        end)
    end)
end

local run_cases = test.run_cases(cases)
return { run = function(options) return run_cases(options) end }
