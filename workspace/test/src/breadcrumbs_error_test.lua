-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local component = require("component")
local handlers = require("handlers")

local function define_tests()
    test.describe("Workspace breadcrumbs error propagation", function()
        test.it("returns the underlying error instead of an empty trail", function()
            local saved_query = component.query
            local expected = errors.new({ kind = errors.PERMISSION_DENIED, message = "read refused" })
            component.query = function()
                return nil, expected
            end
            local trail, err = handlers.breadcrumbs("entry-1")
            component.query = saved_query
            test.is_nil(trail)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), "expected PERMISSION_DENIED, got " .. tostring(err))
        end)

        test.it("propagates delete_by_upload query errors instead of silently returning zero", function()
            local saved_query = component.query
            local expected = errors.new({ kind = errors.UNAVAILABLE, message = "component store unavailable" })
            component.query = function()
                return nil, expected
            end
            local count, err = handlers.delete_by_upload("upload-1")
            component.query = saved_query
            test.eq(count, 0)
            test.is_true(errors.is(err, errors.UNAVAILABLE), "expected UNAVAILABLE, got " .. tostring(err))
        end)

        test.it("propagates delete_by_upload delete failures while continuing remaining matches", function()
            local saved_query = component.query
            local saved_delete = handlers.delete
            local attempted = {}
            component.query = function()
                return {
                    { id = "file-1", meta = { upload_id = "upload-2" } },
                    { id = "file-2", meta = { upload_id = "upload-2" } },
                }, nil
            end
            handlers.delete = function(id: string)
                attempted[#attempted + 1] = id
                if id == "file-1" then
                    return nil, errors.new({ kind = errors.INTERNAL, message = "delete failed" })
                end
                return { id = id, deleted = true }, nil
            end
            local count, err = handlers.delete_by_upload("upload-2")
            component.query = saved_query
            handlers.delete = saved_delete
            test.eq(#attempted, 2)
            test.eq(count, 1)
            test.is_true(errors.is(err, errors.INTERNAL), "expected INTERNAL, got " .. tostring(err))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
