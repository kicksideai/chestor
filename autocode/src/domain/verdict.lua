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

function M.launch_options(agent: string, home: string, options: Object): (Object?, error?)
    local requested = options.report_outcome
    if requested == nil then return options, nil end
    if type(requested) ~= "boolean" then
        return nil, errors.new({kind = errors.INVALID, message = "report_outcome must be a boolean"})
    end
    if requested and agent ~= "codex" then
        return nil, errors.new({kind = errors.INVALID, message = "report_outcome is available for Codex tasks"})
    end
    if requested and options.output_schema ~= nil then
        return nil, errors.new({kind = errors.INVALID, message = "report_outcome uses its own Codex output schema"})
    end
    local launch: Object = {}
    for key, value in pairs(options) do
        if key ~= "report_outcome" then launch[key] = value end
    end
    if requested then launch.output_schema = home .. "/" .. M.file end
    return launch, nil
end

function M.read(answer: string?): (Verdict?, string?)
    if not answer then return nil, nil end
    local data = json.decode(answer)
    if type(data) ~= "table" or type(data.answer) ~= "string" then return nil, nil end
    local outcome, reason = data.outcome, data.reason
    if (outcome == "passed" or outcome == "failed") and type(reason) == "string"
        and #reason <= 240 and reason:find("%S") and not reason:find("%c") then
        return {outcome = outcome, reason = reason}, data.answer
    end
    return nil, data.answer
end

return M
