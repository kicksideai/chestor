-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The script an autocode run's container executes: write the account
-- credential and the driver's files into a fresh HOME, enter the working
-- directory, clone the optional repository, and run the driver's command
-- under the run's timeout. Each step is fatal on failure. Every value the
-- script needs arrives on attached stdin, never through container configuration.
local json = require("json")
local uuid = require("uuid")
local drivers = require("drivers")
local credentials = require("credentials")
local quote = require("quote")
local settings = require("settings")
local verdict = require("verdict")

type Script = {env: {[string]: string}, timeout_marker: string}

local KILL_GRACE_SECONDS = 30
local M = {}
type Limits = {memory: string?, cpus: string?, pids_limit: integer?, extra_args: {string}?}
function M.limits(value: Limits?): {string}
    local args: {string} = {}
    if not value then return args end
    if value.memory and value.memory ~= "" then args[#args + 1] = "--memory"; args[#args + 1] = value.memory end
    if value.cpus and value.cpus ~= "" then args[#args + 1] = "--cpus"; args[#args + 1] = value.cpus end
    if value.pids_limit and value.pids_limit ~= 0 then args[#args + 1] = "--pids-limit"; args[#args + 1] = tostring(value.pids_limit) end
    return args
end

-- timeout_seconds bounds the CLI: timeout stops it, then kills it 30 seconds
-- later if necessary. Its diagnostic identifies expiry independently of the
-- command's exit code.
function M.script(kind: credentials.Kind, secret: string, home: string, workdir: string, repo_url: string,
                  launch: drivers.Launch, timeout_seconds: integer, repo_ref: string?, clone_depth: integer?, report_outcome: boolean?): (Script?, error?)
    local env: {[string]: string} = {HOME = home}
    for name, value in pairs(launch.environment) do env[name] = value end
    local lines: {string} = {"exec 2>&1", "set -e", "umask 077", "unset AUTOCODE_SCRIPT"}

    local function write(variable: string, value: string, relative: string)
        local path = home .. "/" .. relative
        env[variable] = value
        lines[#lines + 1] = "mkdir -p \"$(dirname " .. quote.posix(path) .. ")\""
        lines[#lines + 1] = "printf %s \"$" .. variable .. "\" > " .. quote.posix(path)
        lines[#lines + 1] = "unset " .. variable
    end

    if kind.file then
        write("AUTOCODE_CREDENTIAL", secret, kind.file.path)
        for index, item in ipairs(kind.file.initialize) do write("AUTOCODE_INITIALIZE_" .. tostring(index), item.content, item.path) end
    elseif kind.variable then
        env[kind.variable] = secret
    end
    for index, file in ipairs(launch.files) do
        if file.composition then
            return nil, errors.new({kind = errors.INVALID,
                message = "driver file " .. file.path .. " needs secret injection or composition, which autocode runs do not apply"})
        end
        write("AUTOCODE_FILE_" .. tostring(index), file.content, file.path)
        if file.secret_fields then
            local variable = "AUTOCODE_SECRET_FIELDS_" .. tostring(index)
            local fields, fields_err = json.encode(file.secret_fields)
            if not fields then return nil, fields_err end
            env[variable] = fields
            -- Only the container reads the named secret environment variable.
            -- This code and the delivered configuration contain no token bytes.
            local inject = [=[const fs = require('fs'); const p = process.argv[1]; const fields = JSON.parse(process.env[process.argv[2]]); const data = JSON.parse(fs.readFileSync(p, 'utf8')); for (const f of fields) { const token = process.env[f.environment]; if (!token) throw new Error('missing gateway credential'); let obj = data; for (const key of f.path.slice(0, -1)) { if (!Object.hasOwn(obj, key) || typeof obj[key] !== 'object') throw new Error('invalid gateway configuration path'); obj = obj[key]; } obj[f.path.at(-1)] = f.prefix + token; } fs.writeFileSync(p, JSON.stringify(data), {mode: 0o600});]=]
            lines[#lines + 1] = quote.line({"node", "-e", inject, home .. "/" .. file.path, variable})
            lines[#lines + 1] = "unset " .. variable
        end
    end

    if report_outcome then write("AUTOCODE_OUTCOME_SCHEMA", verdict.schema, verdict.file) end
    lines[#lines + 1] = "umask 022"
    lines[#lines + 1] = "mkdir -p " .. quote.posix(workdir)
    lines[#lines + 1] = "cd " .. quote.posix(workdir)
    if repo_url ~= "" then
        env.AUTOCODE_REPO = repo_url
        local branch = ""
        if repo_ref and repo_ref ~= "" then
            env.AUTOCODE_REPO_REF = repo_ref
            branch = ' --branch "$AUTOCODE_REPO_REF"'
        end
        local depth, depth_err = clone_depth, nil :: error?
        if depth == nil then depth, depth_err = settings.integer("clone_depth") end
        if depth == nil then return nil, depth_err end
        local shallow = depth > 0 and (" --depth " .. tostring(depth)) or ""
        lines[#lines + 1] = 'git clone --quiet' .. shallow .. branch .. ' -- "$AUTOCODE_REPO" repo'
        lines[#lines + 1] = "cd repo"
    end

    local marker = "AUTOCODE_RUN_DEADLINE_" .. uuid.v7()
    local timeout = quote.line({"timeout", "--verbose", "-k", tostring(KILL_GRACE_SECONDS), tostring(timeout_seconds),
        "sh", "-c", [[if [ "$1" = x ]; then export LC_ALL="$2"; else unset LC_ALL; fi
shift 2
exec 2>&3 3>&-
exec "$@"]], "sh"})
    local command: {string} = {launch.executable}
    for _, argument in ipairs(launch.argv) do command[#command + 1] = argument end
    -- Capture only timeout's stderr in the C locale. The CLI's stdout and
    -- stderr still stream to Docker, and the CLI keeps its original locale.
    lines[#lines + 1] = "exec 3>&1"
    lines[#lines + 1] = "status=0"
    lines[#lines + 1] = 'diagnostic=$(LC_ALL=C ' .. timeout .. ' "${LC_ALL+x}" "${LC_ALL-}" '
        .. quote.line(command) .. ' 2>&1 >&3) || status=$?'
    lines[#lines + 1] = [[case "$diagnostic" in
    "timeout: sending signal TERM to command "*) printf '\n%s\n' ]] .. quote.posix(marker) .. [[ ;;
    ?*) printf '%s\n' "$diagnostic" ;;
esac
exit "$status"]]

    env.AUTOCODE_SCRIPT = table.concat(lines, "\n")
    return {env = env, timeout_marker = marker}, nil
end

return M
