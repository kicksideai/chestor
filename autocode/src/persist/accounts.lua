-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local db = require("database")
local credentials = require("credentials")
local time = require("time")

type Columns = db.Columns
type AccountState = db.AccountState
local query = db.query
local execute = db.execute
local text = db.text
local int = db.int
local repo = {}

-- Account state.

local function account_state(row: Columns): AccountState
    return {rate_limits = db.object(row, "rate_limits"), reservation_order = int(row, "reservation_order"), last_used_at = text(row, "last_used_at"), cooldown_until = text(row, "cooldown_until"),
        last_error = text(row, "last_error"), reconnect_reason = db.nullable_text(row, "reconnect_reason"),
        runs_day = int(row, "runs_day"), failures_day = int(row, "failures_day")}
end

local function day_ago(): string
    return time.now():add("-24h"):utc():format_rfc3339()
end

-- account_states returns the state of each listed account; an account no run
-- has used yet has an empty state.
function repo.account_states(ids: {string}): ({[string]: AccountState}?, error?)
    local result: {[string]: AccountState} = {}
    if #ids == 0 then return result, nil end
    local marks: {string} = {}
    local params: {unknown} = {day_ago()}
    for index, id in ipairs(ids) do
        marks[#marks + 1] = "$" .. tostring(index + 1)
        params[#params + 1] = id
        result[id] = {rate_limits = {}, reservation_order = 0, last_used_at = "", cooldown_until = "", last_error = "", runs_day = 0, failures_day = 0}
    end
    local list = table.concat(marks, ", ")
    local rows, err = query([[WITH recent AS (
        SELECT account_id, COUNT(*) AS runs_day, SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) AS failures_day
        FROM chestor_autocode_runs WHERE created_at >= $1 AND account_id IN (]] .. list .. [[) GROUP BY account_id)
        SELECT ids.account_id, COALESCE(s.reservation_order, 0) AS reservation_order, COALESCE(s.last_used_at, '') AS last_used_at,
        COALESCE(s.rate_limits, '{}') AS rate_limits, COALESCE(s.cooldown_until, '') AS cooldown_until, COALESCE(s.last_error, '') AS last_error,
        s.reconnect_reason,
        COALESCE(r.runs_day, 0) AS runs_day, COALESCE(r.failures_day, 0) AS failures_day
        FROM (SELECT account_id FROM chestor_autocode_account_state WHERE account_id IN (]] .. list .. [[)
            UNION SELECT account_id FROM chestor_autocode_runs WHERE account_id IN (]] .. list .. [[)) ids
        LEFT JOIN chestor_autocode_account_state s ON s.account_id = ids.account_id
        LEFT JOIN recent r ON r.account_id = ids.account_id]], params)
    if err then return nil, err end
    for _, row in ipairs(rows or {}) do
        local columns: Columns = {row = row, problem = nil}
        local state = account_state(columns)
        local account_id = text(columns, "account_id")
        if columns.problem then return nil, columns.problem end
        result[account_id] = state
    end
    return result, nil
end

function repo.record_account_limits(account_id: string, value: db.Object): error?
    local encoded, encode_err = db.encode_object(value, "rate limits")
    if not encoded then return encode_err end
    local _, err = execute("UPDATE chestor_autocode_account_state SET rate_limits = $1 WHERE account_id = $2", {encoded, account_id})
    return err
end

-- Authentication refusals block new runs until the owner replaces the credential.
function repo.require_reconnect(account_id: string, reason: string, started_at: string): error?
    local _, err = execute([[UPDATE chestor_autocode_account_state
        SET cooldown_until = '', last_error = $1, reconnect_reason = $1, settled_at = $2
        WHERE account_id = $3 AND settled_at < $4]], {reason, credentials.health_timestamp(), account_id, started_at})
    return err
end

function repo.settle_account(account_id: string, message: string, cooldown_until: string, started_at: string?): error?
    local settled_at = credentials.health_timestamp()
    local _, err = execute([[UPDATE chestor_autocode_account_state
        SET cooldown_until = $1, last_error = $2, settled_at = $3
        WHERE account_id = $4 AND ((settled_at <= $5 AND ($2 <> '' OR cooldown_until <= $6)) OR $1 > cooldown_until)
        AND reconnect_reason IS NULL]],
        {cooldown_until, message, settled_at, account_id, started_at or settled_at, db.now()})
    return err
end

function repo.record_account_error(account_id: string, message: string): error?
    local _, err = execute([[UPDATE chestor_autocode_account_state SET last_error = $1, settled_at = $2
        WHERE account_id = $3 AND reconnect_reason IS NULL]],
        {message, credentials.health_timestamp(), account_id})
    return err
end

-- A credential replacement clears a refusal and fences settlement from older runs.
function repo.clear_cooldown(account_id: string, credential_changed: boolean?): error?
    local _, err = execute([[UPDATE chestor_autocode_account_state SET cooldown_until = '', last_error = '', reconnect_reason = NULL,
        settled_at = CASE WHEN $1 = 1 THEN $2 ELSE settled_at END
        WHERE account_id = $3 AND ($1 = 1 OR reconnect_reason IS NULL)]],
        {credential_changed and 1 or 0, credentials.health_timestamp(), account_id})
    return err
end

function repo.delete_account_state(account_id: string): error?
    local _, err = execute("DELETE FROM chestor_autocode_account_state WHERE account_id = $1", {account_id})
    return err
end

return repo
