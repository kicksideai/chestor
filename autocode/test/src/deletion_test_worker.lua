-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local jobs = require("jobs")
local time = require("time")

local function jobs_settled(id: string): (boolean, error?)
    local owner = {kind = "component", id = id}
    local filters = {job_type = "kickside.component:delete_worker"}
    local after: table?
    repeat
        local rows, err, more = jobs.list_owner_jobs(owner, filters, 100, after)
        if err then return false, err end
        for _, job in ipairs(rows or {}) do
            if job.status ~= "done" then return false, nil end
        end
        if not more then return true, nil end
        after = rows[#rows]
    until false
end

local function await(id: string): (boolean, error?)
    for _ = 1, 1000 do
        local rows, read_err = component.list_system({component_ids = {id}})
        if read_err then return false, read_err end
        if rows and #rows == 0 then
            -- A settled deletion job may already be retired.
            local settled, jobs_err = jobs_settled(id)
            if settled or jobs_err then return settled, jobs_err end
        end
        time.sleep("10ms")
    end
    return false, errors.new({kind = errors.TIMEOUT, message = "component deletion does not finish"})
end

return {await = await}
