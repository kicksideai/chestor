-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local commands = require("commands")
local recall = require("recall")

local function handle(input: any): any
    local op = tostring(input and input.op or "")
    local id = tostring(input and input.journal_id or "")
    local body = input and input.body or {}
    local value, err
    if op == "attach_span" then
        value, err = commands.attach_span(id, body)
    elseif op == "append_entry" then
        value, err = commands.append_entry(id, body)
    elseif op == "update_digest" then
        value, err = commands.update_digest(id, body)
    elseif op == "create_checkpoint" then
        value, err = commands.create_checkpoint(id, body)
    elseif op == "upsert_task" then
        value, err = commands.upsert_task(id, body)
    elseif op == "link_artifact" then
        value, err = commands.link_artifact(id, body)
    elseif op == "focus_task" then
        value, err = commands.focus_task(id, body)
    elseif op == "search_empty" then
        value, err = recall.search(id, "", {})
    else
        return { ok = false, err = "unknown op: " .. op }
    end
    if err then return { ok = false, err = err } end
    return { ok = true, value = value }
end

return { handle = handle }
