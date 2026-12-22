-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Journal state rows written before event-sequence provenance columns existed keep every stored field and backfill both sequences.
-- from: 0.3.0
-- covers: chestor.journal.migrations:20_state_event_sequence
-- with: chestor/workspace@0.2.0 kickside/component@0.2.5 kickside/contract@0.2.4 kickside/core@0.2.6 kickside/execution@0.2.3 kickside/jobs@0.1.55
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO chestor_journal_state (journal_id,active_task_id,digest,digest_updated_at,updated_at,digest_source_seq,projection_input_hash)"
            .. " VALUES ('journal-state-1','task-1','Published digest',101,102,6,'published-input-hash')")
        execute(db, "INSERT INTO chestor_journal_events (journal_id,id,seq,ts,event_type,task_id,body,created_at) VALUES"
            .. " ('journal-state-1','event-1',4,100,'task.focused','task-1','Published focus',100),"
            .. " ('journal-state-1','event-2',7,101,'task.focused','task-1','Published focus',101),"
            .. " ('journal-state-1','event-3',8,101,'digest.updated',NULL,'Published digest',101),"
            .. " ('journal-state-1','event-4',10,101,'digest.updated',NULL,'Published digest',101),"
            .. " ('journal-state-1','event-5',11,102,'digest.updated',NULL,'Newer digest',102)")
    end,
    check = function(db)
        local rows, err = db:query("SELECT journal_id,active_task_id,digest,digest_updated_at,digest_source_seq,projection_input_hash,updated_at"
            .. " FROM chestor_journal_state WHERE journal_id='journal-state-1'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.eq(rows[1].active_task_id, "task-1")
        test.eq(rows[1].digest, "Published digest")
        test.eq(tonumber(rows[1].digest_updated_at), 101)
        test.eq(tonumber(rows[1].digest_source_seq), 6)
        test.eq(rows[1].projection_input_hash, "published-input-hash")
        test.eq(tonumber(rows[1].updated_at), 102)
    end,
    upgraded = function(db)
        local rows, err = db:query("SELECT active_task_seq,digest_event_seq FROM chestor_journal_state WHERE journal_id='journal-state-1'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.eq(tonumber(rows[1].active_task_seq), 7)
        test.eq(tonumber(rows[1].digest_event_seq), 10)
    end,
}
