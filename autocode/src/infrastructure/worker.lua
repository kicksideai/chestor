-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- In-process worker for run containers.
local docker = require("docker")
local container = require("container")
local runs = require("runs")
local transport = require("transport")

type Worker = string
type Image = transport.Image
type Workspace = {host_path: string, writable: boolean}
type Spec = {workdir: string?, volatile_paths: {string}?, owner_user_id: string?, agent: string?,
    cancelled: (() -> (boolean?, error?))?, create: {string}, isolation: {name: string, image: string, network: string,
    gpus: boolean, limits: Image, mounts: {{source: string, target: string, readonly: boolean}}}}
type Capture = {path: string, limit: integer}
type OnLine = (string) -> ()
type OnOverflow = (integer) -> ()

local M = {MAX_LINE_BYTES = docker.MAX_LINE_BYTES}

function M.status(): {title: string, image_kinds: {string}, workspace_kinds: {string}, credential_capture: boolean}
    return {title = "Docker", image_kinds = {"docker_id"}, workspace_kinds = {"scratch", "host_path"}, credential_capture = true}
end

-- Image run settings: limits, GPU access, network, then the administrator's
-- docker run arguments, all placed before the image reference.
local function settings_args(image: transport.Image): {string}
    local args = container.limits(image)
    local function add(flag: string, value: string)
        if value ~= "" then
            args[#args + 1] = flag
            args[#args + 1] = value
        end
    end
    add("--gpus", image.gpus)
    add("--network", image.network)
    for _, arg in ipairs(image.extra_args) do args[#args + 1] = arg end
    return args
end

function M.spec(run_id: string, image: Image, workspace: Workspace?, workdir: string, volatile_paths: {string}): Spec
    local name = runs.container_name(run_id)
    local args: {string} = {"create", "--cap-drop=NET_RAW", "--cgroupns=private", "--pull=never", "-i", "--name", name, "--label", "chestor.autocode.run=" .. run_id}
    if workspace then
        args[#args + 1] = "--mount"
        args[#args + 1] = "type=bind,source=" .. workspace.host_path .. ",target=" .. workdir .. ",bind-recursive=disabled" .. (workspace.writable and "" or ",readonly")
    end
    for _, arg in ipairs(settings_args(image)) do args[#args + 1] = arg end
    local mounts: {[string]: boolean} = {}
    local function memory_file(path: string)
        local parent = path:match("^(.*)/[^/]+$")
        local target = image.home .. (parent and ("/" .. parent) or "")
        if mounts[target] then return end
        mounts[target] = true
        args[#args + 1] = "--tmpfs"
        args[#args + 1] = target .. ":rw,mode=1777"
    end
    for _, path in ipairs(volatile_paths) do memory_file(path) end
    for _, arg in ipairs({"--entrypoint", "sleep", image.ref, "infinity"}) do args[#args + 1] = arg end
    return {create = args, isolation = {name = name, image = image.ref, network = image.network, gpus = image.gpus ~= "",
        limits = image, mounts = workspace and {{source = workspace.host_path, target = workdir, readonly = not workspace.writable}} or {}}}
end

M.DOCKER_UNAVAILABLE = "autocode.docker_unavailable"

-- Keep the recognizable Docker diagnostic without echoing context names,
-- endpoints, paths or arbitrary text from the client or daemon.
local function public_diagnostic(line: string): string?
    if line:find("unable to resolve docker endpoint", 1, true) and line:find("context not found", 1, true) then
        return "unable to resolve docker endpoint: context not found"
    end
    for _, message in ipairs({"unable to resolve docker endpoint", "permission denied while trying to connect to the Docker daemon",
        "Cannot connect to the Docker daemon", "connection refused", "Error response from daemon", "Docker execution deadline exceeded"}) do
        if line:find(message, 1, true) then return message end
    end
    return nil
end

function M.check_image(ref: string, deadline: string?): (boolean, error?)
    local missing = false
    local diagnostic: string? = nil
    local code, err = docker.run({"image", "inspect", "--format", "{{.Id}}", ref}, {deadline = deadline,
        on_line = function(line: string)
            if line == "Error response from daemon: No such image: " .. ref or line == "Error: No such image: " .. ref then
                missing = true
            else
                diagnostic = diagnostic or public_diagnostic(line)
            end
        end})
    if not err and code == 0 then return true, nil end
    if not err and missing and not diagnostic then return false, nil end
    local reason = (err and public_diagnostic(err:message())) or diagnostic or "Docker image inspection failed"
    return false, errors.new({kind = errors.UNAVAILABLE, message = reason, retryable = true,
        details = {code = M.DOCKER_UNAVAILABLE}})
end

-- Deliver warnings while create is in flight so the runner records them before settlement.
function M.admit(run_id: string, spec: Spec, deadline: string?, on_warning: OnLine?): (Worker?, {string}, error?, string?)
    local output: {string}, warnings: {string} = {}, {}
    local code, err = docker.run(spec.create, {deadline = deadline, isolation = spec.isolation, on_line = function(line: string)
        output[#output + 1] = line
        if line:match("^WARNING: ") then
            warnings[#warnings + 1] = line
            if on_warning then on_warning(line) end
        end
    end})
    if err then return nil, warnings, err end
    if code ~= 0 then return nil, warnings, nil, table.concat(output, "\n") end
    return runs.container_name(run_id), warnings
end

-- The runner registers its cancellation listener and checks committed intent between start and exec.
function M.start(worker: Worker, deadline: string?): error?
    local code, err = docker.run({"start", worker}, {deadline = deadline})
    if err then return err end
    if code ~= 0 then return errors.new({kind = errors.UNAVAILABLE, message = "container start failed"}) end
    return nil
end

function M.run(worker: Worker, stdin: string, on_line: OnLine, deadline: string?, on_overflow: OnOverflow, _stopped: (() -> boolean)?): (integer?, error?)
    return docker.run({"exec", "-i", worker, "sh", "-s"}, {
        deadline = deadline, stdin = stdin, on_line = on_line, on_overflow = on_overflow,
    })
end

function M.capture(worker: Worker, file: Capture, deadline: string?): (string?, error?)
    return docker.read_file(worker, file.path, file.limit, deadline)
end

function M.inspect(run_id: string, deadline: string?): (boolean?, error?)
    return docker.present(runs.container_name(run_id), deadline)
end

M.stop = docker.stop

function M.remove(run_id: string, deadline: string?): error?
    return docker.ensure_removed(runs.container_name(run_id), deadline)
end

return M
