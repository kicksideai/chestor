-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local stubs = require("stubs")
local json = require("json")
local resume = require("resume_subject")
local function cases()
    test.describe("autocode resume failures", function()
        test.it("records expiry and stops delivery after the configured window", function()
            local state = stubs.reset()
            state.run.status, state.run.flow = "succeeded", {dataflow_id = "flow", signal_id = "signal"}
            state.run.finished_at = "2000-01-01T00:00:00Z"
            state.resume_error = true
            local delivered, err = resume.run({payload = {run_id = "run"}})
            test.is_nil(err, tostring(err))
            test.not_nil(delivered)
            test.is_true(state.expired)
            test.is_nil(state.resume_args, "no call is made after the window")
            test.is_nil(state.delivered, "expiry is not successful delivery")
        end)
        test.it("returns a native resume failure and acknowledges only successful delivery", function()
            local state = stubs.reset()
            state.run.status, state.run.flow = "succeeded", {dataflow_id = "flow", signal_id = "signal"}
            state.resume_error = true
            local result, err = resume.run({payload = {run_id = "run"}})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE))
            test.is_nil(state.delivered)
            state.resume_error = false
            local delivered, retry_err = resume.run({payload = {run_id = "run"}})
            test.is_nil(retry_err)
            test.not_nil(delivered)
            test.is_true(state.delivered)
            test.is_true(state.resume_actor_bound)
            test.is_true(state.resume_scope_bound)
            test.eq(state.resume_args.arm_id, "chestor.autocode.blocks:arm_task")
        end)
        test.it("delivers a failed task outcome alongside a succeeded session status", function()
            local state = stubs.reset()
            state.run.status, state.run.flow = "succeeded", {dataflow_id = "flow", signal_id = "signal"}
            state.run.verdict = {outcome = "failed", reason = "The check failed."}
            local delivered, err = resume.run({payload = {run_id = "run"}})
            test.is_nil(err)
            test.not_nil(delivered)
            test.eq(state.resume_args.payload.status, "succeeded")
            test.eq(state.resume_args.payload.outcome, "failed")
        end)
        test.it("delivers empty usage as a JSON object in the workflow resume payload", function()
            local state = stubs.reset()
            state.run.status, state.run.flow, state.run.usage = "cancelled", {dataflow_id = "flow", signal_id = "signal"}, {}
            local delivered, err = resume.run({payload = {run_id = "run"}})
            test.is_nil(err)
            test.not_nil(delivered)
            local encoded = json.encode(state.resume_args.payload.usage)
            test.eq(encoded, "{}")
        end)
        test.it("delivers reported cost and model usage unchanged to the workflow", function()
            local state = stubs.reset()
            state.run.status, state.run.flow = "succeeded", {dataflow_id = "flow", signal_id = "signal"}
            state.run.usage = {cost_usd = 0.125, cache_write_tokens = 0, models = {deepseek = {cost_usd = 0.125}}}
            local delivered, err = resume.run({payload = {run_id = "run"}})
            test.is_nil(err)
            test.not_nil(delivered)
            test.eq(state.resume_args.payload.usage.cost_usd, 0.125)
            test.eq(state.resume_args.payload.usage.cache_write_tokens, 0)
            test.eq(state.resume_args.payload.usage.models.deepseek.cost_usd, 0.125)
        end)
        test.it("preserves the resume failure kind, retryability and details", function()
            local state = stubs.reset()
            state.run.status, state.run.flow = "succeeded", {dataflow_id = "flow", signal_id = "signal"}
            state.resume_error, state.resume_kind = true, errors.CONFLICT
            local result, err = resume.run({payload = {run_id = "run"}})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.CONFLICT))
            test.eq(err:retryable(), true)
            test.eq(err:details().code, "signal.failure")
            test.is_nil(state.delivered)
        end)
    end)
end
local run_cases = test.run_cases(cases)
return {run = function(options) return run_cases(options) end}
