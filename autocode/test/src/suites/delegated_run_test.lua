-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Member submissions through the real Jobs worker, runner process and worker_access policy.
-- The worker_binding profile supplies the host binding.
local test = require("test")
local time = require("time")
local json = require("json")
local registry = require("registry")
local identity = require("identity")
local contract_fixture = require("contract_fixture")
local repo = require("repo")
local worker = require("worker")

local RUNNER = "system:chestor.autocode.runner"

local function cases()
    test.describe("Autocode delegated run", function()
        local f = contract_fixture.new()
        test.after_each(function()
            worker.put("scenario", {})
            f.release()
        end)

        local function submit()
            local member = f.member()
            f.call(member, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN",
                secret = "test-subscription"}, "chestor.autocode:accounts")
            local submitted, err = f.call(member, "submit_task", {agent = "claude", image_id = f.image_for(member), prompt = "task",
                tools = {traits = {"app:gateway_trait"}, context = {board_id = "board"}}})
            test.is_nil(err, tostring(err))
            return member, submitted.run_id
        end

        local function settled(id)
            local deadline = time.now():add("60s")
            while true do
                local run = repo.stored_run(id)
                if run.status ~= "queued" and run.status ~= "running" then return run end
                if time.now():after(deadline) then error("run does not settle: " .. run.status .. " " .. run.error) end
                time.sleep("50ms")
            end
        end

        test.it("grants the runner the configured binding and its lifecycle methods alone", function()
            test.eq(registry.get("chestor.autocode:runtime_config").meta.worker_driver, "app:delegated_worker")
            local runner = registry.get("chestor.autocode.runner.jobs:run")
            local granted = {}
            for _, policy in ipairs(runner.data.security.policies) do granted[policy] = true end
            test.is_true(granted["chestor.autocode:worker_access"])
            test.is_nil(granted["app:test_runtime"])
            local resources = {}
            for _, resource in ipairs(registry.get("chestor.autocode:worker_access").data.policy.resources) do resources[resource] = true end
            test.is_true(resources["app:delegated_worker"])
            test.is_nil(resources["*"]); test.is_nil(resources.snapshot)
        end)

        test.it("declares the run and the image build as jobs with slots of their own", function()
            for _, name in ipairs({ "run", "image" }) do
                test.eq(registry.get("chestor.autocode.runner.jobs:" .. name).meta.job_class, "dedicated", name)
            end
        end)

        test.it("executes, settles and releases a member's run", function()
            local member, id = submit()
            local run = settled(id)
            test.eq(run.status, "succeeded", run.error)
            test.eq(run.result, worker.ANSWER)
            local acquired = worker.recorded("acquire:" .. id)
            test.eq(acquired.actor, RUNNER)
            test.eq(acquired.owner_user_id, member.id)
            test.eq(acquired.agent, "claude")
            test.is_true(worker.recorded("execute:" .. id) > 0)
            test.eq(worker.recorded("release:" .. id), 1)
            local started = assert(time.parse(time.RFC3339, run.started_at))
            test.eq(run.gateway.expires_at, started:add(run.timeout_ms * 1000000):utc():format_rfc3339())
            local shown = identity.request(member, "GET", "/autocode/runs/" .. id)
            test.eq(shown.status, 200, shown.body)
            test.eq(shown.json.run.status, "succeeded")
        end)

        test.it("retries cleanup of an unconfirmed allocation until the worker releases it", function()
            worker.put("scenario", {acquire_refused = true, refused_releases = 1})
            local _, id = submit()
            local run = settled(id)
            test.eq(run.status, "failed")
            test.eq(run.error_native.kind, errors.UNAVAILABLE)
            test.eq(run.error_native.details.code, "fixture.allocation_unconfirmed")
            test.is_nil(worker.recorded("execute:" .. id))
            test.is_true(worker.recorded("release:" .. id) >= 2)
        end)

        test.it("drops the page a cancelled read returns and settles as cancelled", function()
            worker.put("scenario", {hold_read = true})
            local member, id = submit()
            worker.await("reading:" .. id)
            local cancelled = identity.request(member, "POST", "/autocode/runs/" .. id .. "/cancel")
            test.eq(cancelled.status, 200, cancelled.body)
            local run = settled(id)
            test.eq(run.status, "cancelled", run.error)
            test.is_true(worker.recorded("stopped:" .. id))
            test.eq(worker.recorded("release:" .. id), 1)
            test.is_nil(json.encode(repo.events(id, 0)):find(worker.LATE, 1, true))
        end)
    end)
end

return {run = test.run_cases(cases)}
