-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")

local function add(tx: sql.Transaction)
    local _, err = tx:execute("ALTER TABLE chestor_autocode_account_state ADD COLUMN reconnect_reason TEXT")
    if err then error(errors.wrap(err, "add autocode account reconnect reason")) end
end

local function drop(tx: sql.Transaction)
    local _, err = tx:execute("ALTER TABLE chestor_autocode_account_state DROP COLUMN reconnect_reason")
    if err then error(errors.wrap(err, "drop autocode account reconnect reason")) end
end

return require("migration").define(function()
    migration("Add the autocode account reconnect reason", function()
        database("postgres", function()
            up(add)
            down(drop)
        end)
        database("sqlite", function()
            up(add)
            down(drop)
        end)
    end)
end)
