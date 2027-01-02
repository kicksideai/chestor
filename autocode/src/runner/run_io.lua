-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local credentials = require("credentials")
local records = require("records")
local settings = require("settings")
local drivers = require("drivers")
local redact = require("redact")
local worker = require("worker")
local transport = require("transport")
local quote = require("quote")
local MAX_CREDENTIAL_BYTES = credentials.MAX_BYTES
local KEEP_CREDENTIAL = "chestor.autocode.service:keep_credential"
type Caller = {call: (self: Caller, string, {[string]: unknown}) -> (unknown, error?)}
type Prepared = transport.Prepared
type Emit = (string, string) -> ()
type Streamed = {folder: records.Folder, terminal: drivers.Terminal?, stream_error: string?, worker_error: error?,
    code: integer?, last_log: string, error_native: error?, stop_error: error?, cancel_seen: boolean, timed_out: boolean}

local function build(run_id: string, prepared: Prepared, env: {[string]: string})
    local volatile_paths: {string} = {}
    if prepared.kind.file then volatile_paths[#volatile_paths + 1] = prepared.kind.file.path end
    for _, file in ipairs(prepared.launch.files) do
        if file.secret_fields and #file.secret_fields > 0 then volatile_paths[#volatile_paths + 1] = file.path end
    end
    local spec = worker.spec(run_id, prepared.image, prepared.workspace, prepared.workdir, volatile_paths)
    local names: {string} = {}
    for variable in pairs(env) do names[#names + 1] = variable end
    table.sort(names)
    local bootstrap: {string} = {"set -e"}
    for _, variable in ipairs(names) do
        bootstrap[#bootstrap + 1] = "export " .. variable .. "=" .. quote.posix(env[variable])
    end
    bootstrap[#bootstrap + 1] = "AUTOCODE_INPUT=" .. quote.posix(prepared.launch.stdin or "")
    bootstrap[#bootstrap + 1] = 'printf %s "$AUTOCODE_INPUT" | eval "$AUTOCODE_SCRIPT"'
    return {name = spec.isolation.name, workdir = prepared.workdir, volatile_paths = volatile_paths, create = spec.create, isolation = spec.isolation,
        env = {} :: {[string]: string}, stdin = table.concat(bootstrap, "\n") .. "\n"}
end

local function stream(prepared: Prepared, handle: worker.Worker, stdin: string, redactor: redact.Redactor, emit: Emit,
    cancelled: () -> (boolean?, error?), persist_error: () -> string?, keep_credential: () -> (),
    timeout_marker: string, deadline: string?): (Streamed?, error?)
    local start_err = worker.start(handle, deadline)
    if start_err then return nil, start_err end
    local reader, reader_err = drivers.reader(prepared.agent, false)
    if not reader then
        return nil, reader_err
    end
    local result_bytes, result_err = settings.integer("result_bytes")
    if not result_bytes then return nil, result_err end
    local event_bytes, event_err = settings.integer("event_text_bytes")
    if not event_bytes then return nil, event_err end
    local folder = records.new(function(text: string): string return redact.apply(redactor, text) end, result_bytes, event_bytes)
    local terminal: drivers.Terminal? = nil
    local stream_err: string? = nil
    local native: error? = nil
    local stop_error: error? = nil
    local stopped = false
    local cancel_seen = false
    local function stop()
        stopped = true
        keep_credential()
        local stop_err = worker.stop(handle, deadline)
        if stop_err then native, stop_error = native or stop_err, stop_err; emit("system", "container stop: " .. tostring(stop_err)) end
    end
    local function check_cancel()
        local requested, read_err = cancelled()
        if read_err then native = native or read_err; stream_err = stream_err or ("cancellation read: " .. tostring(read_err)) end
        if requested then cancel_seen = true end
        if not stopped and (requested or read_err or persist_error()) then
            stop()
        end
    end
    local last_log = ""
    local function settle(step: drivers.Step?, err: error?)
        if not step then
            native = native or err
            stream_err = stream_err or tostring(err)
            return
        end
        for _, event in ipairs(records.step(folder, step)) do emit(event.kind, event.text) end
        if step.terminal then terminal = step.terminal end

    end
    local signals, listen_err = process.listen("cancel")
    if not signals then return nil, listen_err end
    local _, register_err = process.registry.register(handle, nil, process.registry.STRONG)
    if register_err then
        local _, unlisten_err = process.unlisten(signals)
        return nil, unlisten_err or register_err
    end
    local done, watch_done = channel.new(1), channel.new(1)
    -- Publish the listener before reading the committed cancellation intent.
    check_cancel()
    coroutine.spawn(function()
        while true do
            local selected = channel.select({done:case_receive(), signals:case_receive()})
            if selected.channel == done then break end
            check_cancel()
        end
        watch_done:send(true)
    end)
    local timed_out = false
    local code, worker_err = worker.run(handle, stdin, function(line: string)
        if line == timeout_marker then
            timed_out = true
        elseif line:match("^%s*{") then
            settle(reader:feed(line .. "\n"))
        elseif line ~= "" then
            last_log = records.clip(redact.apply(redactor, line), event_bytes)
            emit("log", last_log)
        end
        if not stopped and persist_error() then
            stop()
        end
    end, deadline, function(bytes: integer)
        emit("system", "dropped an output line of " .. tostring(bytes) .. " bytes, over the " .. tostring(worker.MAX_LINE_BYTES) .. "-byte bound")
    end, function(): boolean return stopped end)
    done:send(true)
    watch_done:receive()
    local _, unregister_err = process.registry.unregister(handle, process.registry.STRONG)
    local _, unlisten_err = process.unlisten(signals)
    settle(reader:finish())
    for _, event in ipairs(records.terminal(folder, terminal)) do emit(event.kind, event.text) end
    if not stopped then keep_credential() end
    if unregister_err or unlisten_err then return nil, unregister_err or unlisten_err end

    return {folder = folder, terminal = terminal, stream_error = stream_err, worker_error = worker_err,
        code = code, last_log = last_log, error_native = native, stop_error = stop_error, cancel_seen = cancel_seen, timed_out = timed_out}, nil
end

local function keep_credential(run_id: string, owner: Caller, prepared: Prepared, handle: worker.Worker, emit: Emit, deadline: string?): string?
    local refresh_error: string? = nil
    local secret = prepared.secret
    local file = prepared.kind.file
    if file and file.write_back then
        local content, copy_err = worker.capture(handle, {path = prepared.image.home .. "/" .. file.path, limit = MAX_CREDENTIAL_BYTES}, deadline)
        if not content then
            refresh_error = "credential refresh cannot be saved; re-add the account login: " .. tostring(copy_err)
            emit("system", refresh_error)
        elseif content ~= secret then
            local kept, keep_err = owner:call(KEEP_CREDENTIAL, {run_id = run_id, account_id = prepared.account_id, credential_kind = prepared.kind.id, credential = content, revision = prepared.revision})
            if keep_err then
                refresh_error = "credential refresh cannot be saved; re-add the account login: " .. tostring(keep_err)
                emit("system", refresh_error)
            elseif type(kept) ~= "boolean" then
                refresh_error = "credential updater returned malformed data; re-add the account login"
                emit("system", refresh_error)
            elseif not kept then
                emit("system", "the CLI refreshed its credential, but the account changed during the run; the newer stored credential is kept")
            end
        end
    end
    return refresh_error
end

return {build = build, stream = stream, keep_credential = keep_credential}
