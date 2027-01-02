-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Only the runner selects a binding. The owner never supplies a driver ID.
local embedded = require("embedded")
local job_outcome = require("job_outcome")
local runs = require("runs")
local registry = require("registry")
local contract = require("contract")
local time = require("time")

type Worker = string
type Capture = {path: string, limit: integer}
type OnLine = (string) -> ()
type OnOverflow = (integer) -> ()
local M = {MAX_LINE_BYTES = embedded.MAX_LINE_BYTES, DOCKER_UNAVAILABLE = embedded.DOCKER_UNAVAILABLE,
    spec = embedded.spec, status = embedded.status}

local function failed(message: string): error
    return errors.new({kind = errors.UNAVAILABLE, message = message, retryable = true})
end

local function dotted_identifier(value: unknown): string?
    if type(value) ~= "string" or not value:find(".", 1, true) then return nil end
    for segment in (value .. "."):gmatch("([^.]*)%.") do
        if not segment:match("^[a-z][a-z0-9_]*$") then return nil end
    end
    return value
end

-- A provider diagnostic can carry private input. Its message and details stay behind;
-- kind, retryability and a namespaced code classify the failure.
local function classified(message: string, cause: unknown): error
    local native = job_outcome.native(cause)
    local details = native:details()
    local code = type(details) == "table" and dotted_identifier(details.code) or nil
    return errors.new({kind = native:kind(), message = message, retryable = native:retryable(),
        details = code and {code = code} or nil})
end

local function binding(): (string?, error?)
    local config, err = registry.get("chestor.autocode:runtime_config")
    if not config then return nil, err or failed("missing worker configuration") end
    local value = config.meta.worker_driver
    if value == nil then return "", nil end
    if type(value) ~= "string" then
        return nil, errors.new({kind = errors.INVALID, message = "worker binding must be a string", retryable = false})
    end
    return tostring(value), nil
end

local function open(): (any?, error?)
    local id, err = binding()
    if err or id == "" then return nil, err end
    local definition, get_err = contract.get("chestor.autocode:worker_driver")
    if not definition then return nil, get_err or failed("missing worker contract") end
    local driver, open_err = definition:open(id, {})
    if not driver then return nil, open_err or failed("missing worker binding") end
    return driver, nil
end

local function expired(deadline: string?): boolean
    if not deadline then return false end
    local at = time.parse("2006-01-02T15:04:05.999999999Z07:00", deadline)
    return not at or time.now():unix_nano() >= at:unix_nano()
end

local function key(handle: Worker): string
    return string.sub(tostring(handle), #runs.container_name("") + 1)
end

function M.check_image(ref: string, deadline: string?): (boolean, error?)
    -- Opening the binding precedes the creation marker, so a missing worker leaves no allocation to clean up.
    local driver, err = open()
    if err then return false, err end
    if not driver then return embedded.check_image(ref, deadline) end
    -- The selected worker validates the image and isolation together in acquire.
    return true, nil
end

local function state(result: any): string?
    if type(result) == "table" and type(result.state) == "string" then return tostring(result.state) end
    return nil
end

function M.admit(id: string, spec: embedded.Spec, deadline: string?, warn: OnLine?): (Worker?, {string}, error?, string?)
    local driver, err = open()
    if err then return nil, {}, err end
    if not driver then
        local handle, warnings, cause, output = embedded.admit(id, spec, deadline, warn)
        return handle, warnings, cause, output
    end
    if expired(deadline) then return nil, {}, errors.new({kind = errors.TIMEOUT, message = "worker deadline expired"}) end
    local result, acquire_err = driver:acquire({run_id = id, deadline = deadline, image = spec.isolation.limits,
        owner_user_id = spec.owner_user_id, agent = spec.agent,
        workdir = spec.workdir, mounts = spec.isolation.mounts, volatile_paths = spec.volatile_paths})
    if acquire_err then return nil, {}, job_outcome.native(acquire_err) end
    while state(result) == "pending" do
        local check = spec.cancelled
        if not check then return nil, {}, failed("missing cancellation check") end
        local cancelled, cancel_err = check()
        if cancel_err then return nil, {}, cancel_err end
        -- The caller rechecks the durable intent before marking the run started.
        if cancelled then return runs.container_name(id), {} end
        if expired(deadline) then return nil, {}, errors.new({kind = errors.TIMEOUT, message = "worker readiness timeout"}) end
        time.sleep("250ms")
        result, acquire_err = driver:inspect({run_id = id, deadline = deadline})
        if acquire_err then return nil, {}, job_outcome.native(acquire_err) end
    end
    if state(result) ~= "ready" then return nil, {}, failed("worker did not become ready") end
    return runs.container_name(id), {}
end

function M.start(handle: Worker, deadline: string?): error?
    local id, err = binding()
    if err then return err end
    if id == "" then return embedded.start(handle, deadline) end
    return nil
end

function M.run(handle: Worker, stdin: string, line: OnLine, deadline: string?, overflow: OnOverflow, stopped: (() -> boolean)?): (integer?, error?)
    local driver, err = open()
    if err then return nil, err end
    if not driver then return embedded.run(handle, stdin, line, deadline, overflow) end
    if expired(deadline) then return nil, errors.new({kind = errors.TIMEOUT, message = "worker deadline expired"}) end
    if stopped and stopped() then return 137, nil end
    local id = key(handle)
    local started, launch_err = driver:execute({run_id = id, deadline = deadline, stdin = stdin})
    if launch_err then return nil, classified("worker launch failed", launch_err) end
    if state(started) ~= "running" then return nil, failed("worker launch failed") end
    local after = 0
    while not expired(deadline) do
        if stopped and stopped() then return 137, nil end
        local page, read_err = driver:read({run_id = id, deadline = deadline, after = after, limit = 128})
        -- Cancellation can commit while the read is outstanding.
        if stopped and stopped() then return 137, nil end
        if read_err then return nil, classified("worker output read failed", read_err) end
        if type(page) ~= "table" or type(page.lines) ~= "table" or #page.lines > 128 then
            return nil, failed("invalid worker output page")
        end
        local count = 0
        for _ in pairs(page.lines) do count = count + 1 end
        if count ~= #page.lines then return nil, failed("invalid worker output cursor") end
        for index = 1, count do
            local value = page.lines[index]
            if type(value) ~= "string" then return nil, failed("invalid worker output line") end
            if #value > M.MAX_LINE_BYTES then overflow(#value) else line(value) end
            after = after + 1
        end
        if page.code ~= nil then
            if math.type(page.code) ~= "integer" or page.code < 0 or page.code > 255 then
                return nil, failed("invalid worker exit code")
            end
            return math.tointeger(page.code), nil
        end
        if #page.lines == 0 then time.sleep("100ms") end
    end
    return nil, errors.new({kind = errors.TIMEOUT, message = "worker execution timeout"})
end

function M.capture(handle: Worker, file: Capture, deadline: string?): (string?, error?)
    local driver, err = open()
    if err then return nil, err end
    if not driver then return embedded.capture(handle, file, deadline) end
    local result, read_err = driver:capture({run_id = key(handle), deadline = deadline, path = file.path, limit = file.limit})
    if read_err or type(result) ~= "table" or type(result.content) ~= "string" or #result.content > file.limit then
        return nil, failed("worker credential capture failed")
    end
    return result.content, nil
end

function M.inspect(id: string, deadline: string?): (boolean?, error?)
    local driver, err = open()
    if err then return nil, err end
    if not driver then return embedded.inspect(id, deadline) end
    local result, inspect_err = driver:inspect({run_id = id, deadline = deadline})
    if inspect_err then return nil, job_outcome.native(inspect_err) end
    local phase = state(result)
    if phase == "absent" then return false, nil end
    if phase == "pending" or phase == "ready" or phase == "running" or phase == "exited" or phase == "failed" then return true, nil end
    return nil, failed("unknown worker state")
end

function M.stop(handle: Worker, deadline: string?): error?
    local driver, err = open()
    if err then return err end
    if not driver then return embedded.stop(handle, deadline) end
    local result, stop_err = driver:stop({run_id = key(handle), deadline = deadline})
    if stop_err then return classified("worker stop unconfirmed", stop_err) end
    if state(result) ~= "stopped" then return failed("worker stop unconfirmed") end
    return nil
end

function M.remove(id: string, deadline: string?): error?
    local driver, err = open()
    if err then return err end
    if not driver then return embedded.remove(id, deadline) end
    local result, release_err = driver:release({run_id = id, deadline = deadline})
    if release_err or state(result) ~= "released" then return failed("worker release unconfirmed") end
    return nil
end

return M
