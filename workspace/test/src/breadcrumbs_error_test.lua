-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local component = require("component")
local entry_types = require("entry_types")
local handlers = require("handlers")
local file_stage = require("file_stage")
local file_reap = require("file_reap")

local function with_stub(tbl: any, key: string, stub: any, fn: () -> ())
    local saved = tbl[key]
    tbl[key] = stub
    local ok, failure = pcall(fn)
    tbl[key] = saved
    if not ok then error(failure) end
end

local function define_tests()
    test.describe("Workspace query and upload error propagation", function()
        test.it("returns the underlying error instead of an empty trail", function()
            local expected = errors.new({ kind = errors.PERMISSION_DENIED, message = "read refused" })
            with_stub(component, "query", function()
                return nil, expected
            end, function()
                local trail, err = handlers.breadcrumbs("entry-1")
                test.is_nil(trail)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), "expected PERMISSION_DENIED, got " .. tostring(err))
            end)
        end)

        test.it("propagates find_by_upload query errors and fails upload filing closed", function()
            local expected = errors.new({ kind = errors.UNAVAILABLE, message = "component query unavailable" })
            with_stub(component, "query", function()
                return nil, expected
            end, function()
                local found, err = handlers.find_by_upload("upload-1")
                test.is_false(found)
                test.is_true(errors.is(err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(err))

                local stage_res, stage_err = file_stage.process({
                    upload_id = "upload-1",
                    mime_type = "text/plain",
                    size = 12,
                    metadata = { target_parent_id = "folder-1", filename = "report.txt" },
                })
                test.is_nil(stage_res)
                test.is_true(errors.is(stage_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(stage_err))
            end)
        end)

        test.it("propagates find_by_upload_in query errors and fails duplicate upload placement closed", function()
            local expected = errors.new({ kind = errors.PERMISSION_DENIED, message = "scoped query denied" })
            with_stub(component, "query", function()
                return nil, expected
            end, function()
                local found, err = handlers.find_by_upload_in("upload-1", "folder-1")
                test.is_false(found)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), "expected PERMISSION_DENIED, got " .. tostring(err))

                local stage_res, stage_err = file_stage.place_duplicate({
                    upload_id = "upload-1",
                    mime_type = "text/plain",
                    size = 12,
                    metadata = { target_parent_id = "folder-1", filename = "report.txt" },
                })
                test.is_nil(stage_res)
                test.is_true(errors.is(stage_err, errors.PERMISSION_DENIED), "expected PERMISSION_DENIED, got " .. tostring(stage_err))
            end)
        end)

        test.it("propagates uploads_container_id query and registry errors without masking them as absent", function()
            local query_err = errors.new({ kind = errors.INTERNAL, message = "database connection failed" })
            with_stub(component, "query", function()
                return nil, query_err
            end, function()
                local id, err = handlers.uploads_container_id()
                test.is_nil(id)
                test.is_true(errors.is(err, errors.INTERNAL), "expected INTERNAL, got " .. tostring(err))

                local stage_res, stage_err = file_stage.process({
                    upload_id = "upload-root",
                    mime_type = "text/plain",
                    size = 12,
                    metadata = { target_parent_id = "", filename = "root.txt" },
                })
                test.is_nil(stage_res)
                test.is_true(errors.is(stage_err, errors.INTERNAL), "expected INTERNAL, got " .. tostring(stage_err))
            end)

            local calls = 0
            with_stub(component, "query", function()
                calls = calls + 1
                if calls == 1 then return {}, nil end
                return nil, errors.new({ kind = errors.TIMEOUT, message = "uploads lookup timed out" })
            end, function()
                local stage_res, stage_err = file_stage.process({
                    upload_id = "upload-root-2",
                    mime_type = "text/plain",
                    size = 12,
                    metadata = { target_parent_id = "", filename = "root2.txt" },
                })
                test.is_nil(stage_res)
                test.is_true(errors.is(stage_err, errors.TIMEOUT), "expected TIMEOUT, got " .. tostring(stage_err))
            end)

            with_stub(entry_types, "kind_for", function()
                return nil, errors.new({ kind = errors.UNAVAILABLE, message = "registry unavailable" })
            end, function()
                local id, err = handlers.uploads_container_id()
                test.is_nil(id)
                test.is_true(errors.is(err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(err))
            end)

            with_stub(entry_types, "kind_for", function()
                return nil, errors.new({ kind = errors.INVALID, message = "unknown kind: kickside.uploads" })
            end, function()
                local id, err = handlers.uploads_container_id()
                test.is_nil(id)
                test.is_nil(err)
            end)
        end)

        test.it("propagates delete_by_upload query errors through handlers and upload reap stage", function()
            local expected = errors.new({ kind = errors.UNAVAILABLE, message = "component store unavailable" })
            with_stub(component, "query", function()
                return nil, expected
            end, function()
                local count, err = handlers.delete_by_upload("upload-1")
                test.eq(count, 0)
                test.is_true(errors.is(err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(err))

                local reap_res, reap_err = file_reap.process({ upload_id = "upload-1" })
                test.is_nil(reap_res)
                test.is_true(errors.is(reap_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(reap_err))
            end)
        end)

        test.it("filters delete_by_upload by meta.upload_id, paginates pages cleanly, and terminates when deletes fail", function()
            local total = 125
            local all_rows = {}
            for i = 1, total do
                all_rows[i] = {
                    id = string.format("file-%03d", i),
                    meta = { upload_id = "upload-paged" },
                }
            end
            local observed_filters = {}
            local attempted = {}
            with_stub(component, "query", function(filter: any)
                observed_filters[#observed_filters + 1] = filter
                test.eq(filter.meta.upload_id, "upload-paged")
                local start_idx = (tonumber(filter.offset) or 0) + 1
                local limit = tonumber(filter.limit) or 100
                local page = {}
                for i = start_idx, math.min(#all_rows, start_idx + limit - 1) do
                    page[#page + 1] = all_rows[i]
                end
                return page, nil
            end, function()
                with_stub(handlers, "delete", function(id: string)
                    attempted[#attempted + 1] = id
                    if id == "file-005" then
                        return nil, errors.new({ kind = errors.INTERNAL, message = "delete failed" })
                    end
                    -- Simulate async in_progress deletion where rows remain until worker purges them
                    return { id = id, deleted = false, in_progress = true }, nil
                end, function()
                    local count, err = handlers.delete_by_upload("upload-paged")
                    -- Round 1 scans 2 pages (0..99, 100..124), deletes all 125, then Round 2 rescans 2 pages and exits.
                    test.eq(#observed_filters, 4)
                    test.eq(#attempted, total)
                    test.eq(count, total - 1)
                    test.is_true(errors.is(err, errors.INTERNAL), "expected INTERNAL, got " .. tostring(err))
                end)
            end)

            -- Concurrent background deletion_worker purging k in_progress rows between queries across > 100 items:
            -- proves 100% of items are visited once and zero rows are skipped by left-shifts.
            local total_shifting = 135
            local backing = {}
            for i = 1, total_shifting do
                backing[i] = {
                    id = string.format("shift-%03d", i),
                    meta = { upload_id = "upload-shifting" },
                }
            end
            local query_seq = 0
            local visited_ids: { [string]: number } = {}
            local visited_total = 0
            with_stub(component, "query", function(filter: any)
                query_seq = query_seq + 1
                -- Between page 1 (offset = 0) and page 2 (offset = 100), simulate background worker
                -- purging 12 rows from the front of the table, shifting items 101..112 left into 89..100!
                if query_seq == 2 then
                    for _ = 1, 12 do
                        table.remove(backing, 1)
                    end
                end
                local start_idx = (tonumber(filter.offset) or 0) + 1
                local limit = tonumber(filter.limit) or 100
                local page = {}
                for i = start_idx, math.min(#backing, start_idx + limit - 1) do
                    page[#page + 1] = backing[i]
                end
                return page, nil
            end, function()
                with_stub(handlers, "delete", function(id: string)
                    visited_ids[id] = (visited_ids[id] or 0) + 1
                    visited_total = visited_total + 1
                    local found_idx: integer? = nil
                    for idx, row in ipairs(backing) do
                        if row.id == id then
                            found_idx = idx
                            break
                        end
                    end
                    if not found_idx then
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "already purged" })
                    end
                    -- Also simulate half of newly deleted items purging asynchronously mid-delete
                    if visited_total % 2 == 0 then
                        table.remove(backing, found_idx)
                    end
                    return { id = id, deleted = false, in_progress = true }, nil
                end, function()
                    local count, err = handlers.delete_by_upload("upload-shifting")
                    test.is_nil(err)
                    -- 12 rows were purged externally before Phase 2 (returning NOT_FOUND), and all remaining 123
                    -- (including left-shifted 101..112!) are deleted, with 100% of 1..135 visited exactly once!
                    test.eq(count, total_shifting - 12)
                    for i = 1, total_shifting do
                        local expected_id = string.format("shift-%03d", i)
                        test.eq(visited_ids[expected_id], 1, "expected exactly 1 delete attempt for " .. expected_id)
                    end
                end)
            end)

            -- Safety guard: even if a faulty query ignores offset and returns the same 100 failed rows,
            -- delete_by_upload terminates without an infinite loop.
            local stuck_page = {}
            for i = 1, 100 do
                stuck_page[i] = { id = string.format("stuck-%03d", i), meta = { upload_id = "upload-stuck" } }
            end
            local query_calls = 0
            with_stub(component, "query", function()
                query_calls = query_calls + 1
                if query_calls > 6 then error("infinite loop detected in delete_by_upload") end
                return stuck_page, nil
            end, function()
                with_stub(handlers, "delete", function()
                    return nil, errors.new({ kind = errors.INTERNAL, message = "stuck delete" })
                end, function()
                    local count, err = handlers.delete_by_upload("upload-stuck")
                    test.eq(count, 0)
                    test.eq(query_calls, 4)
                    test.is_true(errors.is(err, errors.INTERNAL))
                end)
            end)
        end)

        test.it("propagates read query failures instead of converting them into NOT_FOUND", function()
            local expected = errors.new({ kind = errors.UNAVAILABLE, message = "read backend unavailable" })
            with_stub(component, "query", function()
                return nil, expected
            end, function()
                local res, err = handlers.read("entry-1")
                test.is_nil(res)
                test.is_true(errors.is(err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(err))
            end)
        end)

        test.it("fails move and delete closed when s:get returns transport or envelope errors on root or child", function()
            -- 1. Envelope failure on root pinned check
            with_stub(component, "validate_access", function() return 15, nil end, function()
                with_stub(component, "get_service", function()
                    return {
                        get = function()
                            return { success = false, kind = errors.UNAVAILABLE, error = "component lookup unavailable" }, nil
                        end,
                        set_placement = function()
                            error("set_placement must not run when pinned inspection fails")
                        end,
                        delete = function()
                            error("delete must not run when pinned inspection fails")
                        end,
                    }, nil
                end, function()
                    local moved, move_err = handlers.move("entry-1", "folder-1")
                    test.is_nil(moved)
                    test.is_true(errors.is(move_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(move_err))

                    local deleted, del_err = handlers.delete("entry-1")
                    test.is_nil(deleted)
                    test.is_true(errors.is(del_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(del_err))
                end)
            end)

            -- 2. Direct (nil, err) transport failure from s:get on root pinned check
            local transport_err = errors.new({ kind = errors.TIMEOUT, message = "service get timed out" })
            with_stub(component, "validate_access", function() return 15, nil end, function()
                with_stub(component, "get_service", function()
                    return {
                        get = function()
                            return nil, transport_err
                        end,
                        set_placement = function()
                            error("set_placement must not run after s:get transport error")
                        end,
                        delete = function()
                            error("delete must not run after s:get transport error")
                        end,
                    }, nil
                end, function()
                    local moved, move_err = handlers.move("entry-1", "folder-1")
                    test.is_nil(moved)
                    test.is_true(errors.is(move_err, errors.TIMEOUT), "expected TIMEOUT, got " .. tostring(move_err))

                    local deleted, del_err = handlers.delete("entry-1")
                    test.is_nil(deleted)
                    test.is_true(errors.is(del_err, errors.TIMEOUT), "expected TIMEOUT, got " .. tostring(del_err))
                end)
            end)

            -- 3. Child inspection failure inside M.delete's walk() aborts before any delete runs
            for _, child_failure in ipairs({
                { mode = "transport", err = errors.new({ kind = errors.UNAVAILABLE, message = "child get transport failed" }), expected = errors.UNAVAILABLE },
                { mode = "envelope", resp = { success = false, kind = errors.PERMISSION_DENIED, error = "child read denied" }, expected = errors.PERMISSION_DENIED },
            }) do
                with_stub(component, "validate_access", function() return 15, nil end, function()
                    with_stub(handlers, "list", function(parent_id: string?)
                        if parent_id == "root-folder" then
                            return { { id = "child-entry", name = "Child", type = "folder" } }, nil
                        end
                        return {}, nil
                    end, function()
                        with_stub(component, "get_service", function()
                            return {
                                get = function(_, req: any)
                                    if req.component_id == "root-folder" then
                                        return { component_id = "root-folder", impl_id = "chestor.workspace:folder", success = true }, nil
                                    end
                                    if child_failure.mode == "transport" then
                                        return nil, child_failure.err
                                    end
                                    return child_failure.resp, nil
                                end,
                                delete = function()
                                    error("s:delete must not execute when child inspection in walk() fails")
                                end,
                            }, nil
                        end, function()
                            local deleted, del_err = handlers.delete("root-folder")
                            test.is_nil(deleted)
                            test.is_true(errors.is(del_err, child_failure.expected), "expected " .. tostring(child_failure.expected) .. ", got " .. tostring(del_err))
                        end)
                    end)
                end)
            end
        end)

        test.it("fails grant_access and revoke_access closed when contract.get or open fails on email resolution", function()
            with_stub(component, "validate_access", function() return 15, nil end, function()
                with_stub(component, "list_access", function() return {}, "owner-uuid", nil end, function()
                    with_stub(handlers, "_contract", {
                        get = function()
                            return nil, errors.new({ kind = errors.INTERNAL, message = "contract registry fault" })
                        end,
                    }, function()
                        local g_res, g_err = handlers.grant_access("entry-1", {
                            subject_id = "owner@northwind.example",
                            subject_type = "user",
                        }, 1)
                        test.is_nil(g_res)
                        test.is_true(errors.is(g_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(g_err))

                        local r_res, r_err = handlers.revoke_access("entry-1", {
                            subject_id = "owner@northwind.example",
                            subject_type = "user",
                        })
                        test.is_nil(r_res)
                        test.is_true(errors.is(r_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(r_err))
                    end)

                    with_stub(handlers, "_contract", {
                        get = function()
                            return {
                                open = function()
                                    return nil, errors.new({ kind = errors.NOT_FOUND, message = "no directory binding" })
                                end,
                            }, nil
                        end,
                    }, function()
                        local g_res, g_err = handlers.grant_access("entry-1", {
                            subject_id = "owner@northwind.example",
                            subject_type = "user",
                        }, 1)
                        test.is_nil(g_res)
                        test.is_true(errors.is(g_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(g_err))
                    end)

                    -- NOT_FOUND on contract.get for an email subject_id also fails closed with UNAVAILABLE
                    -- and makes zero downstream grant_subtree / revoke_subtree calls (never bypassing owner guard).
                    local subtree_calls = 0
                    with_stub(handlers, "_contract", {
                        get = function()
                            return nil, errors.new({ kind = errors.NOT_FOUND, message = "directory contract absent" })
                        end,
                    }, function()
                        with_stub(component, "get_service", function()
                            return {
                                grant_subtree = function()
                                    subtree_calls = subtree_calls + 1
                                    return { success = true }, nil
                                end,
                                revoke_subtree = function()
                                    subtree_calls = subtree_calls + 1
                                    return { success = true }, nil
                                end,
                            }, nil
                        end, function()
                            local g_res, g_err = handlers.grant_access("entry-1", {
                                subject_id = "owner@northwind.example",
                                subject_type = "user",
                            }, 1)
                            test.is_nil(g_res)
                            test.is_true(errors.is(g_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(g_err))

                            local r_res, r_err = handlers.revoke_access("entry-1", {
                                subject_id = "owner@northwind.example",
                                subject_type = "user",
                            })
                            test.is_nil(r_res)
                            test.is_true(errors.is(r_err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(r_err))
                            test.eq(subtree_calls, 0)

                            -- Non-email UUID subject_id does not touch directory at all and succeeds
                            local u_res, u_err = handlers.grant_access("entry-1", {
                                subject_id = "member-uuid",
                                subject_type = "user",
                            }, 1)
                            test.is_nil(u_err)
                            test.not_nil(u_res)
                            test.eq(subtree_calls, 1)
                        end)
                    end)
                end)
            end)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
