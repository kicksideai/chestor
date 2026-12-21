-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local admission = require("admission")
local repo = require("repo")
local security = require("security")
local deferred = require("deferred")
local retention_notifier = require("retention_notifier")
local canonical_json = require("canonical_json")
local error_envelope = require("error_envelope")
local live = require("live")
local ctx = require("ctx")
local trace = require("trace")
local approval_guard = require("approval_guard")
type Request = admission.Request
local M = {admit = admission.admit, request = admission.request, usable = admission.usable, valid_endpoint = admission.valid_endpoint}
local function refuse(message: string): error
    return errors.new({kind = errors.INVALID, message = message})
end
function M.container_name(run_id: string): string
    return "chestor-autocode-" .. run_id
end

-- submit commits a run, callback and caller key together with the job.
function M.submit(request: Request, flow: repo.FlowSignal?, idempotency_key: string?): (string?, error?, error?)
    local actor = security.actor()
    if not actor then return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "authentication required"}) end
    local owner_user_id = actor:id()
    local key = idempotency_key or request.idempotency_key
    local submission: repo.Submission? = nil
    if key then
        if key == "" or #key > 200 then return nil, refuse("idempotency key must be between 1 and 200 bytes") end
        local encoded, encode_err = canonical_json.encode({tools = request.tools, profile_id = request.profile_id, overrides = request.overrides, account_pool = request.account_pool, endpoint = request.endpoint, agent = request.agent, account_id = request.account_id or "", image_id = request.image_id,
            workspace_id = request.workspace_id or "", options = request.options, unattended = request.unattended,
            repo_url = request.repo_url, repo_ref = request.repo_ref or "", input = request.input, prompt = request.prompt, timeout = request.timeout or "", flow = flow})
        if not encoded then return nil, encode_err end
        submission = {key = key, canonical = encoded}
        local replayed, replay_err = repo.find_submission(owner_user_id, submission)
        if replayed or replay_err then return replayed, replay_err end
    end
    local admitted, admit_err = M.admit(request)
    if not admitted then return nil, admit_err end
    local database_err = deferred.check()
    if database_err then return nil, database_err end
    local row, capture_err = deferred.capture()
    if not row then return nil, capture_err end
    local trace_context, trace_err = trace.normalize(ctx.get("trace_context"))
    if trace_err then return nil, trace_err end
    admitted.spec.trace_context = trace_context
    -- Work an agent started can't ask a person. The run keeps that with its tools; it is
    -- not part of the task, so a repeated submission finds the same run.
    if admitted.spec.tools and ctx.get(approval_guard.CONTEXT_KEY) ~= nil then
        local tools = {approval_guard = true}
        for name, value in pairs(admitted.spec.tools) do
            if name ~= "approval_guard" then tools[name] = value end
        end
        admitted.spec.tools = tools
    end
    admitted.spec.flow = flow
    local id, create_err = repo.create_run(owner_user_id, row, admitted.spec, submission, admitted.candidates)
    if not id then return nil, create_err end
    -- Core recomputes the owner's next queue deadline after the committed admission.
    local _, retention_err = retention_notifier.notify({kind = "autocode_queue", owner_locator = {kind = "user", id = owner_user_id}})
    local notify_err = live.notify(owner_user_id, live.RUNS_TOPIC)
    local nudge_err = deferred.nudge()
    local delivery_err = retention_err and errors.wrap(retention_err, "run committed; queue retention notification failed") or nil
    if nudge_err then
        local message = "run committed; Jobs wake failed"
        delivery_err = delivery_err and error_envelope.wrap_secondary(nudge_err, delivery_err, message) or errors.wrap(nudge_err, message)
    end
    if notify_err and delivery_err then
        return id, nil, error_envelope.wrap_secondary(notify_err, delivery_err, "run committed; realtime notification failed")
    end
    return id, nil, notify_err or delivery_err
end

-- cancel records intent and signals the attached runner to stop and settle the run.
function M.cancel(owner_user_id: string, id: string): error?
    local run, run_err = repo.run(owner_user_id, id)
    if run_err then return run_err end
    if not run then return errors.new({kind = errors.NOT_FOUND, message = "run not found"}) end
    local marked, mark_err = repo.request_cancel(owner_user_id, id)
    if mark_err then return mark_err end
    if not marked then return errors.new({kind = errors.CONFLICT, message = "run is not queued or running"}) end
    local wake_err = deferred.nudge()
    local pid, lookup_err = process.registry.lookup(M.container_name(id), process.registry.STRONG)
    local signal_err: error? = nil
    if lookup_err and not errors.is(lookup_err, errors.NOT_FOUND) then
        signal_err = errors.wrap(lookup_err, "cancellation committed; runner lookup failed")
    elseif pid then
        local _, send_err = process.send(pid, "cancel", true)
        if send_err then signal_err = errors.wrap(send_err, "cancellation committed; runner signal failed") end
    end
    if wake_err and signal_err then
        return error_envelope.wrap_secondary(signal_err, wake_err, "cancellation committed; runner signal and Jobs wake failed")
    end
    if wake_err then return errors.wrap(wake_err, "cancellation committed; Jobs wake failed") end
    return signal_err
end

return M
