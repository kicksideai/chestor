-- Schema trait tools: input validation. The tools are invoked exactly as the
-- agent runtime invokes them (funcs.call on the registered tool). A missing
-- entry_id and an empty commands array are rejected before any thread write.

local test = require("test")
local funcs = require("funcs")
local registry = require("registry")

local TRAIT = "chestor.db_schema.traits:schema_model"
local GET = "chestor.db_schema.traits:get_schema_tool"
local EDIT = "chestor.db_schema.traits:edit_schema_tool"

local function define_tests()
    test.describe("DB Schema Traits", function()
        test.it("GetDatabaseSchema rejects a missing entry_id", function()
            local out = funcs.call(GET, {})
            test.is_false((out :: any).success)
            test.not_nil((out :: any).error)
        end)

        test.it("EditDatabaseSchema rejects a missing entry_id", function()
            local out = funcs.call(EDIT, { commands = { { type = "chestor.db_schema.events:table.added", body = { id = "t1", name = "t" } } } })
            test.is_false((out :: any).success)
        end)

        test.it("EditDatabaseSchema rejects an empty commands array", function()
            local out = funcs.call(EDIT, { entry_id = "some-id", commands = {} })
            test.is_false((out :: any).success)
            test.not_nil((out :: any).error)
        end)

        test.it("declares the schema_model agent trait with its registered tools", function()
            local trait_entry, err = registry.get(TRAIT)
            test.is_nil(err)
            test.not_nil(trait_entry)
            test.eq((trait_entry :: any).kind, "registry.entry")
            local meta = (trait_entry :: any).meta or {}
            test.eq(meta.type, "agent.trait")
            test.eq(meta.public, true)
            local data = (trait_entry :: any).data or trait_entry
            test.is_true(type(data.prompt) == "string" and #data.prompt > 20)
            local tools = data.tools or {}
            test.eq(#tools, 2)
            test.eq(tools[1], GET)
            test.eq(tools[2], EDIT)

            local get_entry, get_err = registry.get(GET)
            test.is_nil(get_err)
            test.not_nil(get_entry)
            test.eq((get_entry :: any).meta.type, "tool")
            test.eq((get_entry :: any).meta.llm_alias, "GetDatabaseSchema")

            local edit_entry, edit_err = registry.get(EDIT)
            test.is_nil(edit_err)
            test.not_nil(edit_entry)
            test.eq((edit_entry :: any).meta.type, "tool")
            test.eq((edit_entry :: any).meta.llm_alias, "EditDatabaseSchema")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options)
    return run_cases(options)
end

return { run = run }
