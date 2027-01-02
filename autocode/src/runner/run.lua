-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The job of one run. The runner resolves the identity the run was submitted
-- under, admits the run again under it and reads the account credential,
-- creates the container, starts it unless the run was cancelled, folds its
-- output into run events, keeps a credential the CLI refreshed, removes the
-- container and settles the run. A run a workflow node waits on enqueues the
-- node's resume in the transaction that settles it. A later attempt of the
-- job completes cleanup and applies the recorded outcome, or records an
-- interruption when execution has no durable outcome.
local json = require("json")
local repo = require("repo")
local event_log = require("event_log")
local container = require("container")
local records = require("records")
local settings = require("settings")
local redact = require("redact")
local worker = require("worker")
local live = require("live")
local run_io = require("run_io")
local account_health = require("account_health")
local execution_identity = require("execution_identity")
local job_outcome = require("job_outcome")
local transport = require("transport")
local verdict = require("verdict")

-- The resource whose kickside.execution.defer grant lets the runner resolve
-- a run owner's stored identity.
local DEFERRED_OWNER = "chestor.autocode:runs"
local PREPARE = "chestor.autocode.service:prepare"

type Outcome = job_outcome.Outcome
-- Preparation carries the launch, image, workspace, account credential
-- and context revision for credential refresh.
type Prepared = transport.Prepared

local failure = job_outcome.failure

local function redacted_error(redactor: redact.Redactor, cause: error): ({[string]: unknown}?, error?)
    local encoded, encode_err = json.encode(job_outcome.data(cause))
    if not encoded then return nil, encode_err end
    local decoded, decode_err = json.decode(redact.apply(redactor, encoded))
    if decode_err then return nil, decode_err end
    return decoded :: {[string]: unknown}, nil
end

local function time_limit(seconds: integer): string
    if seconds % 3600 == 0 then return tostring(math.floor(seconds / 3600)) .. "h" end
    if seconds % 60 == 0 then return tostring(math.floor(seconds / 60)) .. "m" end
    return tostring(seconds) .. "s"
end

type Caller = {call: (self: Caller, string, {[string]: unknown}) -> (unknown, error?)}
local function prepare(run: repo.Run): (Prepared?, Caller?, error?)
    local stored, row_err = execution_identity.from_row(run.identity.actor_id, run.identity.actor_context)
    if not stored then return nil, nil, job_outcome.native(row_err) end
    local owner, bind_err = execution_identity.bind(stored, {deferred_owner = DEFERRED_OWNER})
    if not owner then return nil, nil, job_outcome.native(bind_err) end
    if (type(owner) ~= "table" and type(owner) ~= "userdata") or type(owner.call) ~= "function" then
        return nil, nil, errors.new({kind = errors.INTERNAL, message = "run identity has no call method"})
    end
    local result, prepare_err = owner:call(PREPARE, {run_id = run.id})
    if prepare_err then return nil, nil, job_outcome.native(prepare_err) end
    if not run.account_pinned then
        local current, read_err = repo.stored_run(run.id)
        if not current then return nil, nil, read_err or errors.new({kind = errors.NOT_FOUND, message = "run not found"}) end
        run.account_id = current.account_id
    end
    local prepared, decode_err = transport.prepared(result, run)
    if not prepared then return nil, nil, decode_err end
    return prepared, owner :: Caller, nil
end

local function execute(run: repo.Run, job: {[string]: unknown}, trace_context: {[string]: unknown}?, redactor: redact.Redactor): Outcome
    local deadline = type(job.deadline) == "string" and job.deadline or nil
    local run_id = run.id
    local health = run.account_health
    local report_outcome = run.options and run.options.report_outcome == true
    local task_verdict: verdict.Verdict? = nil
    local event_error: error? = nil
    local persist_err: string? = nil
    local notification_err: error? = nil
    local function changed(topic: string)
        local notify_err = live.notify(run.owner_user_id, topic)
        if notify_err then notification_err = notification_err or errors.wrap(notify_err, "run notification") end
    end
    local function emit(kind: string, text: string)
        if persist_err then return end
        local err, notify_err = event_log.record(run_id, run.owner_user_id, kind, text, redactor)
        notification_err = notification_err or notify_err
        if err then
            event_error = err
            persist_err = "event log write failed: " .. tostring(err)
            return
        end
    end
    local function cleanup(): Outcome?
        local remove_err = worker.remove(run_id, deadline)
        if remove_err then
            emit("system", "container cleanup: " .. tostring(remove_err))
            return failure("container cleanup", errors.UNAVAILABLE, remove_err)
        end
        return nil
    end

    local function finish(status: repo.RunStatus, answer: string, reason: string, usage: {[string]: unknown}, cause: error?): Outcome
        if event_error then return failure("run events", errors.UNAVAILABLE, event_error) end
        local shown_answer, shown_reason = redact.apply(redactor, answer), redact.apply(redactor, reason)
        local native: {[string]: unknown}? = nil
        if cause then
            local redact_err
            native, redact_err = redacted_error(redactor, cause)
            if redact_err then return failure("run error redaction", errors.INTERNAL, redact_err) end
        end
        if run.pending_status then
            native = run.error_native
            status, shown_answer, shown_reason, usage = run.pending_status, run.result, run.error, run.usage
        else
            local record_err = repo.record_run_outcome(run_id, status, shown_answer, shown_reason, usage, health, native, task_verdict)
            if record_err then return failure("run outcome write", errors.UNAVAILABLE, record_err) end
            run.pending_status, run.result, run.error, run.usage, run.error_native = status, shown_answer, shown_reason, usage, native
        end
        if health and next(health) ~= nil then
            local health_err = account_health.apply(run, health :: account_health.Intent)
            if health_err then return failure("account health settlement", errors.UNAVAILABLE, health_err) end
        end
        -- The creation marker commits before any worker allocates, so a waiting run owns nothing.
        if run.dispatch_state ~= "waiting" or run.status == "running" then
            local cleanup_failure = cleanup()
            if cleanup_failure then return cleanup_failure end
        end
        local settled, err = repo.finish_run(run_id, status, shown_answer, shown_reason, usage, trace_context, native)
        if err then return failure("run status write", errors.UNAVAILABLE, err) end
        run.status = status
        if not settled then return {ok = true, output = {run_id = run_id, status = status, error_native = native}} end
        changed(live.run_topic(run_id))
        changed(live.RUNS_TOPIC)
        local account_err = live.account(run.account_id)
        notification_err = notification_err or account_err
        if notification_err then return failure("committed run notification", errors.UNAVAILABLE, notification_err) end
        return {ok = true, output = {run_id = run_id, status = status, error_native = native}}
    end
    local function fail(reason: string, cause: error?): Outcome
        emit("error", reason)
        return finish("failed", "", reason, {}, cause)
    end

    -- An attempt after the first finds the run its predecessor left behind.
    local attempt = tonumber(job.attempt_no) or 1
    if run.pending_status then return finish(run.pending_status, run.result, run.error, run.usage) end
    local requested, cancel_read_err = repo.cancel_requested(run_id)
    if cancel_read_err then return failure("cancellation read", errors.UNAVAILABLE, cancel_read_err) end
    if requested then return finish("cancelled", "", "cancelled by user", {}) end
    if run.dispatch_state == "creating" and run.status == "queued" and run.started_at == "" then
        local present, inspect_err = worker.inspect(run_id, deadline)
        if inspect_err then return failure("container recovery inspection", errors.UNAVAILABLE, inspect_err) end
        if present == false then
            local waiting, wait_err = repo.wait_after_recovery(run_id)
            if wait_err then return failure("container recovery marker", errors.UNAVAILABLE, wait_err) end
            if waiting then
                return {ok = true, output = {park = true, run_id = run_id, status = "queued"}}
            end
        end
    end
    if run.dispatch_state == "creating" or (attempt > 1 and run.status ~= "queued") then return fail("the runner stopped before the run settled") end

    if run.status == "queued" then
        local queue_err = settings.check_queue(run.created_at)
        if queue_err then return fail(queue_err:message(), queue_err) end
    end
    -- Preparation can issue a gateway token before the container receives it.
    if attempt > 1 and run.dispatch_state == "waiting" and run.gateway then
        local reset_err = repo.record_run_wait(run_id, run.error, run.error_native)
        if reset_err then return failure("run gateway reset", errors.UNAVAILABLE, reset_err) end
    end
    local credential_started_at = account_health.timestamp()
    local prepared, owner, prepare_err = prepare(run)
    if not prepared or not owner then
        if prepare_err and not job_outcome.terminal(prepare_err) then
            return failure("run preparation", errors.UNAVAILABLE, prepare_err)
        end
        return fail(prepare_err and prepare_err:message() or "run preparation failed", prepare_err)
    end
    local secret = prepared.secret
    redactor.needles = redact.new(secret).needles
    if prepared.gateway_token then
        for _, needle in ipairs(redact.new(prepared.gateway_token).needles) do redactor.needles[#redactor.needles + 1] = needle end
    end
    local timeout_seconds = math.floor(run.timeout_ms / 1000)
    local script, script_err = container.script(prepared.kind, secret, prepared.image.home, prepared.workdir,
        run.repo_url, prepared.launch, timeout_seconds, run.repo_ref, nil, report_outcome and prepared.agent == "codex")
    if not script then return fail(tostring(script_err), script_err) end
    if prepared.gateway_token then script.env.AUTOCODE_GATEWAY_TOKEN = prepared.gateway_token end
    local box = run_io.build(run_id, prepared, script.env)

    local function cancelled(): (boolean?, error?)
        return repo.cancel_requested(run_id)
    end
    local initial_cancel, initial_err = cancelled()
    if initial_err then return failure("cancellation read", errors.UNAVAILABLE, initial_err) end
    if initial_cancel then return finish("cancelled", "", "cancelled by user", {}) end
    local available, inspect_err = worker.check_image(prepared.image.ref, deadline)
    if inspect_err then
        if job_outcome.terminal(inspect_err) then return fail("worker unavailable: " .. tostring(inspect_err), inspect_err) end
        local reason = "waiting for Docker: " .. inspect_err:message()
        local wait_err = repo.record_run_wait(run_id, reason, job_outcome.data(inspect_err))
        if wait_err then return failure("Docker wait write", errors.UNAVAILABLE, wait_err) end
        changed(live.run_topic(run_id))
        changed(live.RUNS_TOPIC)
        return failure("waiting for Docker", errors.UNAVAILABLE, inspect_err)
    end
    if not available then return fail("recorded image ID is no longer available in Docker; prepare the image again: " .. prepared.image.ref) end
    local claimed, claim_err = repo.begin_creation(run_id)
    if claim_err then return failure("container creation marker", errors.UNAVAILABLE, claim_err) end
    if not claimed then
        return fail("run queue window expired before execution started", errors.new({kind = errors.UNAVAILABLE,
            message = "run queue window expired before execution started", retryable = false,
            details = {code = "autocode.queue_expired"}}))
    end
    run.dispatch_state = "creating"
    local handle, _, create_err, create_output = worker.admit(run_id, {
        create = box.create, isolation = box.isolation, workdir = box.workdir, volatile_paths = box.volatile_paths,
        owner_user_id = run.owner_user_id, agent = prepared.agent, cancelled = cancelled,
    }, deadline, function(line: string) emit("system", line) end)
    if not handle then
        return fail(create_err and tostring(create_err) or ("container create failed: " .. (create_output or "")), create_err)
    end
    local requested, cancel_err = cancelled()
    if cancel_err then return fail("cancellation read: " .. tostring(cancel_err), cancel_err) end
    if requested then
        emit("system", "cancelled")
        return finish("cancelled", "", "cancelled by user", {})
    end
    local started, start_err = repo.start_run(run_id)
    if not started then
        local requested, read_err = cancelled()
        if read_err then return fail("cancellation read: " .. tostring(read_err), read_err) end
        if requested then return finish("cancelled", "", "cancelled by user", {}) end
        return fail(start_err and ("run start write failed: " .. tostring(start_err)) or "run is no longer queued", start_err)
    end
    local health_notify_err = live.account(run.account_id)
    notification_err = notification_err or health_notify_err
    run.started_at = repo.now()
    changed(live.run_topic(run_id))
    changed(live.RUNS_TOPIC)
    emit("system", "starting " .. prepared.agent .. " in " .. prepared.image.ref)

    local refresh_error: string? = nil
    local streamed, stream_failure = run_io.stream(prepared, handle, box.stdin, redactor, emit, cancelled,
        function(): string? return persist_err end,
        function() refresh_error = run_io.keep_credential(run_id, owner, prepared, handle, emit, deadline) end,
        script.timeout_marker, deadline)
    if not streamed then return fail(tostring(stream_failure), stream_failure) end
    local terminal, folder = streamed.terminal, streamed.folder
    local stream_err, worker_err, code = streamed.stream_error, streamed.worker_error, streamed.code
    local last_log = streamed.last_log

    local was_cancelled, final_read_err = cancelled()
    if final_read_err then stream_err = stream_err or ("cancellation read: " .. tostring(final_read_err)) end
    was_cancelled = was_cancelled or streamed.cancel_seen
    health = account_health.capture(terminal, refresh_error, redactor, records.limits(folder, terminal), credential_started_at)
    local health_notify_err = live.account(run.account_id)
    notification_err = notification_err or health_notify_err
    local fault = terminal and terminal.error
    local answer = records.result(folder, terminal)
    if report_outcome and terminal then
        local declared, summary = verdict.read(prepared.agent, terminal.answer, terminal.structured_output)
        if declared then
            task_verdict = {outcome = declared.outcome, reason = redact.apply(redactor, declared.reason)}
        end
        if summary then answer = records.clip(redact.apply(redactor, summary), folder.result_bytes) end
    end
    local usage = records.usage(terminal)
    if was_cancelled then
        emit("system", "cancelled")
        return finish("cancelled", answer, "cancelled by user", usage, streamed.stop_error)
    elseif streamed.timed_out and not (persist_err or worker_err or final_read_err) then
        local reason = "the run exceeded its " .. time_limit(timeout_seconds) .. " time limit and was stopped"
        emit("error", reason)
        return finish("failed", answer, reason, usage, errors.new({kind = errors.TIMEOUT, message = reason, retryable = false,
            details = {code = "autocode.run_timeout", timeout_ms = timeout_seconds * 1000}}))
    elseif persist_err or worker_err or stream_err then
        local reason = persist_err or (worker_err and tostring(worker_err)) or stream_err or "stream failed"
        emit("error", reason)
        return finish("failed", answer, reason, usage, worker_err or streamed.error_native or final_read_err)
    elseif terminal and terminal.outcome == "succeeded" and code == 0 then
        return finish("succeeded", answer, "", usage)
    elseif code ~= 0 and (not terminal or terminal.outcome == "uncertain") then
        -- The container stopped before the CLI reported a result: its exit
        -- code and last log line say why.
        return finish("failed", answer, "container exited with code " .. tostring(code) .. (last_log ~= "" and (": " .. last_log) or ""), usage)
    end
    return finish("failed", answer, fault and fault.message or ("agent exited with code " .. tostring(code)), usage)
end

local function active(status: string): boolean
    return status == "queued" or status == "running"
end

-- A deterministic job failure parks its slot, so the run settles before the worker returns it.
local function settle_worker_failure(run_id: string, run: repo.Run?, result: Outcome,
    deadline: string?, trace_context: {[string]: unknown}?, redactor: redact.Redactor): Outcome
    local cause = job_outcome.native(result.error_native)
    if not job_outcome.terminal(cause) then return result end

    local native, redact_err = redacted_error(redactor, cause)
    local function retry(message: string, err: error): Outcome
        local secondary = redacted_error(redactor, err)
        return {ok = false, error_native = job_outcome.data(errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = message, details = {run_error = native, settlement_error = secondary}}))}
    end
    if redact_err then return retry("worker failure redaction", redact_err) end
    local reason = redact.apply(redactor, cause:message())
    local failed = {ok = false, error_native = native}
    local target: repo.RunSettlement? = run
    if not target then
        local read_err
        target, read_err = repo.run_for_settlement(run_id)
        if read_err then return retry("worker failure settlement read", read_err) end
    end
    if not target or not active(target.status) then return failed end
    if target.dispatch_state == "creating" or target.status == "running" then
        local cleanup_err = worker.remove(run_id, deadline)
        if cleanup_err then return retry("worker failure cleanup", cleanup_err) end
    end
    local settled, finish_err = repo.finish_run(run_id, "failed", run and run.result or "", reason,
        run and run.usage or {}, trace_context, native)
    if finish_err then return retry("worker failure settlement write", finish_err) end
    if settled then
        local notify_err = live.notify(target.owner_user_id, live.run_topic(run_id)) or live.notify(target.owner_user_id, live.RUNS_TOPIC)
        if notify_err then return retry("worker failure notification", notify_err) end
    end
    return failed
end

local function main(input: {[string]: unknown}): Outcome
    local payload = type(input.payload) == "table" and input.payload or {}
    local job = type(input.job) == "table" and input.job or {}
    local run_id = type(payload.run_id) == "string" and payload.run_id or ""
    local trace_context = type(input.trace_context) == "table" and input.trace_context or nil
    local deadline = type(job.deadline) == "string" and job.deadline or nil
    local redactor = redact.new("")
    local run, run_err = repo.stored_run(run_id)
    if run_err then
        return settle_worker_failure(run_id, nil, failure("run read", errors.UNAVAILABLE, run_err), deadline, trace_context, redactor)
    end
    if not run then return failure("run " .. run_id .. " not found", errors.NOT_FOUND) end
    if not active(run.status) then
        local notify_err = live.notify(run.owner_user_id, live.run_topic(run_id)) or live.notify(run.owner_user_id, live.RUNS_TOPIC) or live.account(run.account_id)
        if notify_err then return failure("committed run notification", errors.UNAVAILABLE, notify_err) end
        return {ok = true, output = {run_id = run_id, status = run.status, error_native = run.error_native}}
    end
    local result = execute(run, job, trace_context, redactor)
    if result.ok or not active(run.status) then return result end
    return settle_worker_failure(run_id, run, result, deadline, trace_context, redactor)
end

return { main = main }
