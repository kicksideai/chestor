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
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
