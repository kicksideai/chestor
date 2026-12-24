local test = require("test")
local funcs = require("funcs")
local security = require("security")
local crypto = require("crypto")
local json = require("json")
local contract = require("contract")
local registry = require("registry")

local PROBE = "app:workspace_probe"
local WORKSPACE_TRAIT = "chestor.workspace.traits:workspace_model"
local CREATE_TOOL = "chestor.workspace.traits:create_entry_tool"
local UPDATE_TOOL = "chestor.workspace.traits:update_entry_tool"
local GET_TOOL = "chestor.workspace.traits:get_entry_tool"
local LIST_TOOL = "chestor.workspace.traits:list_entries_tool"
local COMPONENT_SERVICE = "kickside.component:component_service"
local GROUPS = { "workspace_test" }

local function uuid(): string
    local id, err = crypto.random.uuid()
    test.is_nil(err)
    return id
end

local function executor(user_id: string): any
    local actor: any = security.new_actor(user_id, { security_groups = GROUPS })
    local scope: any = security.named_scope("wippy.security:process")
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function call(user_id: string, target: string, input: any): any
    local value, err = executor(user_id):call(target, input)
    test.is_nil(err)
    test.not_nil(value)
    return value
end

local function create(user_id: string, name: string, parent_id: string?): any
    local result = call(user_id, PROBE, {
        op = "create",
        input = { type = "folder", name = name, parent_id = parent_id },
    })
    test.is_true((result :: any).ok, tostring((result :: any).err))
    return (result :: any).entry
end

local function create_non_tree(user_id: string, parent_id: string): any
    local service, service_err = contract.get(COMPONENT_SERVICE)
    test.is_nil(service_err)
    test.not_nil(service)
    local actor: any = security.new_actor(user_id, { security_groups = GROUPS })
    local scope: any = security.named_scope("wippy.security:process")
    local opened, open_err = service:with_actor(actor):with_scope(scope):open()
    test.is_nil(open_err)
    test.not_nil(opened)
    local created, create_err = opened:register({
        impl_id = "kickside.core:thread",
        parent_id = parent_id,
        meta = { title = "Internal thread" },
    })
    test.is_nil(create_err)
    test.not_nil(created)
    test.is_true((created :: any).success, tostring((created :: any).error))
    return created
end

local function define_tests()
    test.describe("workspace trait native bounds", function()
        test.it("GetWorkspaceEntry returns the whole entry and ListWorkspaceEntries pages it with a cursor", function()
            local user_id = "workspace-trait-bounds-" .. uuid()
            local parent = create(user_id, "Trait bounds", nil)
            local fitting = create(user_id, "Fitting entry", tostring(parent.id))
            local oversized_name = string.rep("あ", 1800)
            local oversized = create(user_id, oversized_name, tostring(parent.id))

            local fitting_read = call(user_id, GET_TOOL, { id = tostring(fitting.id) })
            test.is_true((fitting_read :: any).success)
            test.eq((fitting_read :: any).entry.id, fitting.id)
            test.eq((fitting_read :: any).entry.meta.title, "Fitting entry")
            test.eq((fitting_read :: any).entry.meta.status, "active")

            local whole_read = call(user_id, GET_TOOL, { id = tostring(oversized.id) })
            test.is_true((whole_read :: any).success)
            test.eq((whole_read :: any).entry.id, oversized.id)
            test.eq((whole_read :: any).entry.meta.title, oversized_name)
            test.is_nil((whole_read :: any).entry.truncated)
            test.is_nil((whole_read :: any).entry.page)

            local first_list = call(user_id, LIST_TOOL, { parent_id = tostring(parent.id), limit = 1 })
            test.is_true((first_list :: any).success)
            test.eq(#(first_list :: any).entries, 1)
            test.eq((first_list :: any).entries[1].id, fitting.id)
            test.eq((first_list :: any).entries[1].name, "Fitting entry")
            test.is_nil((first_list :: any).entries[1].meta)
            test.not_nil((first_list :: any).next_cursor)

            local second_list = call(user_id, LIST_TOOL, { parent_id = tostring(parent.id), limit = 1, cursor = (first_list :: any).next_cursor })
            test.is_true((second_list :: any).success)
            test.eq(#(second_list :: any).entries, 1)
            test.eq((second_list :: any).entries[1].id, oversized.id)
            test.eq((second_list :: any).entries[1].name, oversized_name)
            test.is_nil((second_list :: any).entries[1].meta)
            test.is_nil((second_list :: any).entries[1].truncated)
            test.is_nil((second_list :: any).next_cursor)

            local bad = call(user_id, LIST_TOOL, { parent_id = tostring(parent.id), cursor = "garbage" })
            test.is_false((bad :: any).success)
        end)

        test.it("continues through filtered component rows without repeats or omissions", function()
            local user_id = "workspace-trait-cursor-" .. uuid()
            local parent = create(user_id, "Cursor parent", nil)
            create_non_tree(user_id, tostring(parent.id))
            local first = create(user_id, "First visible", tostring(parent.id))
            create_non_tree(user_id, tostring(parent.id))
            local second = create(user_id, "Second visible", tostring(parent.id))

            local seen = {}
            local cursor = nil
            while true do
                local page = call(user_id, LIST_TOOL, {
                    parent_id = tostring(parent.id), limit = 1, cursor = cursor,
                })
                test.is_true((page :: any).success, tostring((page :: any).error))
                test.eq(#(page :: any).entries, 1)
                local id = tostring((page :: any).entries[1].id)
                test.is_nil(seen[id], "native cursor repeats a visible workspace entry")
                seen[id] = true
                if not (page :: any).next_cursor then break end
                cursor = (page :: any).next_cursor
            end
            test.is_true(seen[tostring(first.id)])
            test.is_true(seen[tostring(second.id)])
            local count = 0
            for _, _ in pairs(seen) do count = count + 1 end
            test.eq(count, 2)
        end)

        test.it("declares the workspace_model agent trait with its six registered tools", function()
            local trait_entry, err = registry.get(WORKSPACE_TRAIT)
            test.is_nil(err)
            test.not_nil(trait_entry)
            test.eq((trait_entry :: any).kind, "registry.entry")
            local meta = (trait_entry :: any).meta or {}
            test.eq(meta.type, "agent.trait")
            test.eq(meta.public, true)
            local data = (trait_entry :: any).data or trait_entry
            test.is_true(type(data.prompt) == "string" and #data.prompt > 20)
            local tools = data.tools or {}
            test.eq(#tools, 6)

            local expected = {
                ["chestor.workspace.traits:create_entry_tool"] = "CreateWorkspaceEntry",
                ["chestor.workspace.traits:list_entries_tool"] = "ListWorkspaceEntries",
                ["chestor.workspace.traits:get_entry_tool"] = "GetWorkspaceEntry",
                ["chestor.workspace.traits:list_entry_types_tool"] = "ListWorkspaceEntryTypes",
                ["chestor.workspace.traits:update_entry_tool"] = "UpdateWorkspaceEntry",
                ["chestor.workspace.traits:delete_entry_tool"] = "DeleteWorkspaceEntry",
            }
            for _, tool_id in ipairs(tools) do
                local expected_alias = expected[tostring(tool_id)]
                test.not_nil(expected_alias, "unexpected workspace trait tool " .. tostring(tool_id))
                local tool_entry, tool_err = registry.get(tostring(tool_id))
                test.is_nil(tool_err, tostring(tool_id))
                test.not_nil(tool_entry, tostring(tool_id))
                test.eq((tool_entry :: any).kind, "function.lua")
                local tool_meta = (tool_entry :: any).meta or {}
                test.eq(tool_meta.type, "tool")
                test.eq(tool_meta.llm_alias, expected_alias)
                local decoded_in, in_err = json.decode(tostring(tool_meta.input_schema or ""))
                test.is_nil(in_err, tostring(tool_id))
                test.is_table(decoded_in)
            end
        end)

        test.it("CreateWorkspaceEntry and UpdateWorkspaceEntry validate inputs, mutate owned entries, and enforce multi-user isolation", function()
            local owner = "workspace-tool-owner-" .. uuid()
            local stranger = "workspace-tool-stranger-" .. uuid()

            local no_type = call(owner, CREATE_TOOL, { name = "Missing Type" })
            test.is_false((no_type :: any).success)
            test.not_nil((no_type :: any).error)

            local no_name = call(owner, CREATE_TOOL, { type = "folder" })
            test.is_false((no_name :: any).success)
            test.not_nil((no_name :: any).error)

            local created_root = call(owner, CREATE_TOOL, {
                type = "folder",
                name = "Owner Root",
                icon = "tabler:folder-star",
            })
            test.is_true((created_root :: any).success, tostring((created_root :: any).error))
            local root_entry = (created_root :: any).entry
            test.not_nil(root_entry)
            test.not_nil(root_entry.id)
            local root_id = tostring(root_entry.id)

            local created_child = call(owner, CREATE_TOOL, {
                type = "folder",
                name = "Nested Child",
                parent_id = root_id,
            })
            test.is_true((created_child :: any).success, tostring((created_child :: any).error))
            local child_id = tostring((created_child :: any).entry.id)

            local no_id = call(owner, UPDATE_TOOL, { name = "No ID" })
            test.is_false((no_id :: any).success)
            test.not_nil((no_id :: any).error)

            local no_fields = call(owner, UPDATE_TOOL, { id = child_id })
            test.is_false((no_fields :: any).success)
            test.not_nil((no_fields :: any).error)

            local updated = call(owner, UPDATE_TOOL, {
                id = child_id,
                name = "Renamed Child",
                icon = "tabler:briefcase",
            })
            test.is_true((updated :: any).success, tostring((updated :: any).error))
            test.eq((updated :: any).entry.meta.title, "Renamed Child")
            test.eq((updated :: any).entry.meta.icon, "tabler:briefcase")

            local cleared_icon = call(owner, UPDATE_TOOL, {
                id = child_id,
                icon = "",
            })
            test.is_true((cleared_icon :: any).success, tostring((cleared_icon :: any).error))
            local reread = call(owner, GET_TOOL, { id = child_id })
            test.is_true((reread :: any).success)
            test.eq((reread :: any).entry.meta.title, "Renamed Child")

            local stranger_get, stranger_get_err = executor(stranger):call(GET_TOOL, { id = child_id })
            test.is_true(
                stranger_get_err ~= nil
                    or (type(stranger_get) == "table" and ((stranger_get :: any).success == false or (stranger_get :: any).entry == nil)),
                "stranger must not read another user's workspace entry"
            )

            local stranger_upd, stranger_upd_err = executor(stranger):call(UPDATE_TOOL, { id = child_id, name = "Hijacked" })
            test.is_true(stranger_upd_err ~= nil or (type(stranger_upd) == "table" and (stranger_upd :: any).success == false),
                "stranger must not update another user's workspace entry")

            local stranger_nest, stranger_nest_err = executor(stranger):call(CREATE_TOOL, {
                type = "folder",
                name = "Injected Child",
                parent_id = root_id,
            })
            test.is_true(stranger_nest_err ~= nil or (type(stranger_nest) == "table" and (stranger_nest :: any).success == false),
                "stranger must not nest entries under another user's private folder")

            local after_stranger = call(owner, GET_TOOL, { id = child_id })
            test.is_true((after_stranger :: any).success)
            test.eq((after_stranger :: any).entry.meta.title, "Renamed Child")
        end)
    end)
end

return test.run_cases(define_tests)
