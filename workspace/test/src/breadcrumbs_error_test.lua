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

            -- First query (find_by_upload) returns empty; uploads_container_id query fails.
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

            -- Registry failure on kind_for (non-INVALID) propagates; unknown kind (INVALID) returns (nil, nil).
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

        test.it("propagates delete_by_upload delete failures while continuing remaining matches", function()
            local attempted = {}
            with_stub(component, "query", function()
                return {
                    { id = "file-1", meta = { upload_id = "upload-2" } },
                    { id = "file-2", meta = { upload_id = "upload-2" } },
                }, nil
            end, function()
                with_stub(handlers, "delete", function(id: string)
                    attempted[#attempted + 1] = id
                    if id == "file-1" then
                        return nil, errors.new({ kind = errors.INTERNAL, message = "delete failed" })
                    end
                    return { id = id, deleted = true }, nil
                end, function()
                    local count, err = handlers.delete_by_upload("upload-2")
                    test.eq(#attempted, 2)
                    test.eq(count, 1)
                    test.is_true(errors.is(err, errors.INTERNAL), "expected INTERNAL, got " .. tostring(err))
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

        test.it("fails move and delete closed when pinned component inspection fails", function()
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
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
