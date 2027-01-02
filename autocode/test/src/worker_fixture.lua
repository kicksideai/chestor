-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {binding = "app:worker_fixture", codes = {
    long = "host." .. string.rep("a", 200), nested = "host.image.v2_rejected",
    gap = "host..private", trailing = "host.private.", leading = ".host.private", digit = "host.2private",
    upper = "host.Private", plain = "host",
}}

function M.get(id)
    assert(id == "chestor.autocode:runtime_config")
    return {meta = {worker_driver = M.binding}}
end

function M.acquire(input)
    if input.run_id == "denied" then return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "blocked"}) end
    assert(input.image.ref == "approved" and input.image.cpus == "2")
    assert(input.mounts[1].readonly and input.workdir == "/work")
    assert(input.volatile_paths[1] == ".login")
    if input.run_id == "pending" then return {state = "pending"} end
    if input.run_id == "bad" then return {state = "failed"} end
    return {state = "ready"}
end

function M.inspect(input)
    if input.run_id == "pending" then return {state = "ready"} end
    if input.run_id == "bad" then return {} end
    return {state = "absent"}
end

function M.execute(input)
    if input.run_id == "bad" then return nil, errors.new({kind = errors.INVALID, message = input.stdin}) end
    assert(input.stdin == "private")
    if input.run_id == "refused" then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = input.stdin, retryable = false,
            details = {code = "fixture.refused", request = input.stdin}})
    end
    if input.run_id == "echo" then
        return nil, errors.new({kind = errors.INVALID, message = input.stdin, retryable = false, details = {code = input.stdin}})
    end
    if M.codes[input.run_id] then
        return nil, errors.new({kind = errors.INVALID, message = "refused", retryable = false, details = {code = M.codes[input.run_id]}})
    end
    return {state = "running"}
end

function M.read(input)
    assert(input.limit == 128)
    if input.run_id == "timeout" then
        return nil, errors.new({kind = errors.TIMEOUT, message = "private", retryable = true,
            details = {code = "fixture.timeout", output = "private"}})
    end
    if input.run_id == "oversize" then return {lines = {string.rep("x", 1048577)}, code = 0} end
    if input.run_id == "object" then return {lines = {message = "invalid"}, code = 0} end
    if input.run_id == "invalid" then return {lines = {false}, code = 0} end
    if input.run_id == "exit" then return {lines = {}, code = 256} end
    if input.after == 0 then return {lines = {"one", "two"}} end
    assert(input.after == 2)
    return {lines = {"last"}, code = 17}
end

function M.snapshot(input)
    assert(input.run_id == "pending")
    return {reference = "artifact/1", revision = "base"}
end

function M.capture(input)
    assert(input.path == "/home/.login")
    return {content = "login"}
end

function M.stop(input)
    return {state = input.run_id == "bad" and "running" or "stopped"}
end

function M.release(input)
    return {state = input.run_id == "bad" and "pending" or "released"}
end
return M
