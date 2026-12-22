-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Calls the duplicate stage from a function that runs as the requester, as the upload service does.
local funcs = require("funcs")

local function run(params: any): (any, error?)
    return funcs.new():call("chestor.workspace:file_stage_duplicate", params)
end

return { run = run }
