-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")

type Object = {[string]: unknown}
type Verdict = {outcome: "passed" | "failed", reason: string}

local M = {file = ".autocode-outcome.schema.json"}
M.schema = [[{
    "type": "object",
    "properties": {
        "outcome": {
            "type": ["string", "null"], "enum": ["passed", "failed", null],
            "description": "Whether the task met its goal. Use null if you cannot give a verdict."
        },
        "reason": {"type": "string", "description": "Give a short, one-line reason for the verdict."},
        "answer": {"type": "string", "description": "Give your normal task summary."}
    },
    "required": ["outcome", "reason", "answer"],
    "additionalProperties": false
}]]

local schema_options = {codex = "output_schema", claude = "json_schema"}

function M.supports(agent: string): boolean
    return schema_options[agent] ~= nil
end

function M.launch_options(agent: string, home: string, options: Object): (Object?, error?)
    local requested = options.report_outcome
    if requested == nil then return options, nil end
    if type(requested) ~= "boolean" then
        return nil, errors.new({kind = errors.INVALID, message = "report_outcome must be a boolean"})
    end
    local schema_option = schema_options[agent]
    if requested and schema_option and options[schema_option] ~= nil then
        return nil, errors.new({kind = errors.INVALID, message = "report_outcome supplies " .. schema_option})
    end
    local launch: Object = {}
    for key, value in pairs(options) do
        if key ~= "report_outcome" then launch[key] = value end
    end
    if requested and agent == "codex" then
        launch.output_schema = home .. "/" .. M.file
    elseif requested and agent == "claude" then
        local schema, err = json.decode(M.schema)
        if err then return nil, err end
        launch.json_schema = schema
    end
    return launch, nil
end

function M.read(agent: string, answer: string?, structured_output: unknown): (Verdict?, string?)
    local data: unknown = nil
    if agent == "claude" then
        data = structured_output
    elseif agent == "codex" and answer then
        data = json.decode(answer)
    end
    if type(data) ~= "table" or type(data.answer) ~= "string" then return nil, nil end
    local outcome, reason = data.outcome, data.reason
    if (outcome == "passed" or outcome == "failed") and type(reason) == "string"
        and #reason <= 240 and reason:find("%S") and not reason:find("%c") then
        return {outcome = outcome, reason = reason}, data.answer
    end
    return nil, data.answer
end

return M
