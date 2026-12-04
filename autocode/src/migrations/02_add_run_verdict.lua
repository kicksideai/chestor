-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")

local function execute(db: sql.DB, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "autocode run verdict migration")) end
end

local function drop(db: sql.DB)
    execute(db, "ALTER TABLE chestor_autocode_runs DROP COLUMN verdict")
end

return require("migration").define(function()
    migration("Add the autocode run verdict", function()
        database("postgres", function()
            up(function(db: sql.DB)
                execute(db, "ALTER TABLE chestor_autocode_runs ADD COLUMN IF NOT EXISTS verdict TEXT NOT NULL DEFAULT '{}'")
            end)
            down(drop)
        end)
        database("sqlite", function()
            up(function(db: sql.DB)
                local columns, err = db:query("PRAGMA table_info(chestor_autocode_runs)")
                if err then error(errors.wrap(err, "inspect autocode run columns")) end
                for _, column in ipairs(columns) do
                    if column.name == "verdict" then return end
                end
                execute(db, "ALTER TABLE chestor_autocode_runs ADD COLUMN verdict TEXT NOT NULL DEFAULT '{}'")
            end)
            down(drop)
        end)
    end)
end)
