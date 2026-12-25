local test = require("test")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")
local types = require("types")

local GRAPH_TRAIT = "chestor.graph.traits:graph_model"
local GET_GRAPH_TOOL = "chestor.graph.traits:get_graph_tool"
local APPLY_GRAPH_TOOL = "chestor.graph.traits:apply_graph_tool"

local DEPENDENCIES = {
    ["kickside/core"] = ">=0.3.64",
    ["kickside/contract"] = "*",
    ["wippy/migration"] = "*",
    ["kickside/widgets"] = "*",
}

local function entry_value(entry: any, key: string): any
    if type(entry) ~= "table" then
        return nil
    end
    if type((entry :: any).data) == "table" and (entry :: any).data[key] ~= nil then
        return (entry :: any).data[key]
    end
    return (entry :: any)[key]
end

local function module_dependencies(): any
    local entries, err = registry.find({ [".kind"] = "ns.dependency" })
    test.is_nil(err)
    local found: any = {}
    for _, entry in ipairs(entries or {}) do
        local id = tostring((entry :: any).id or "")
        if id:sub(1, #"chestor.graph:") == "chestor.graph:" then
            local component = tostring(entry_value(entry, "component") or "")
            found[component] = tostring(entry_value(entry, "version") or "")
        end
    end
    return found
end

local function meta(entry: any): any
    return entry and (entry.meta or (entry.data and entry.data.meta)) or {}
end

local function requirement_targets(id: string): any
    local requirement = registry.get(id)
    test.not_nil(requirement)
    local discovery = registry.get("chestor.graph.security:member_discovery")
    test.not_nil(discovery)
    local discovery_data: any = discovery.data or discovery
    test.eq(discovery_data.policy.actions[1], "registry.get")
    test.eq(discovery_data.policy.actions[2], "registry.find")
    local targets: any = {}
    local count = 0
    for _, target in ipairs((((requirement :: any).data or requirement).targets or {}) :: { any }) do
        count = count + 1
        targets[tostring((target :: any).entry)] = tostring((target :: any).path)
    end
    return targets, count
end

local function define_tests()
    test.describe("Graph Packaging", function()
        test.it("ships an injectable member access policy", function()
            local policy = registry.get("chestor.graph.security:member_access")
            local requirement = registry.get("chestor.graph.security:user_security_scope")
            test.not_nil(policy)
            test.not_nil(requirement)
            local discovery = registry.get("chestor.graph.security:member_discovery")
            test.not_nil(discovery)
            local discovery_data: any = discovery.data or discovery
            test.eq(discovery_data.policy.actions[1], "registry.get")
            test.eq(discovery_data.policy.actions[2], "registry.find")
            local data: any = policy.data or policy
            test.eq(data.policy.actions, "access")
            test.eq(data.policy.effect, "allow")
            test.is_true(#data.policy.resources >= 2)
            local shared = registry.get("kickside.contract.http:user_endpoint_access")
            test.not_nil(shared)
            local http_policy: any = shared.data or shared
            test.eq(http_policy.policy.actions, "access")
            local baseline = assert(security.policy("kickside.contract.http:user_endpoint_access"))
            local member = assert(security.policy("chestor.graph.security:module_access"))
            local actor = security.new_actor("module-member", {})
            test.eq(baseline:evaluate(actor, "access", "kickside.core.threads.api:create_thread.endpoint"), "allow")
            test.eq(member:evaluate(actor, "access", "unrelated.module:read.endpoint"), "undefined")
            local endpoints, endpoints_err = registry.find({[".kind"] = "http.endpoint"})
            test.is_nil(endpoints_err)
            local count = 0
            for _, endpoint in ipairs(endpoints or {}) do
                if endpoint.id:sub(1, #"chestor.graph.api:") == "chestor.graph.api:" then
                    count = count + 1
                    test.eq(baseline:evaluate(actor, "access", endpoint.id), "undefined", endpoint.id)
                    test.eq(member:evaluate(actor, "access", endpoint.id), "allow", endpoint.id)
                    test.eq(member:evaluate(actor, "funcs.call", endpoint.id), "undefined", endpoint.id)
                end
            end
            test.is_true(count > 0, "module endpoint declarations are absent")
            test.is_table(http_policy.policy.resources)
            test.is_nil(http_policy.policy.conditions)
            for _, resource in ipairs(data.policy.resources) do
                test.is_false(tostring(resource):find(".api:", 1, true) ~= nil)
            end
            local scope: any = requirement.data or requirement
            test.eq(scope.targets[1].entry, "chestor.graph.security:member_access")
            test.eq(scope.targets[1].path, ".groups +=")
        end)

        test.it("declares the worker consumed by the projection engine", function()
            local entry = registry.get("chestor.graph:projection_worker")
            test.not_nil(entry)
            local data: any = entry.data or entry
            local declared: any = entry.meta or data.meta
            test.not_nil(declared)
            test.eq(declared.type, "projection.worker")
        end)

        test.it("declares every production dependency without harness-only leakage", function()
            local found = module_dependencies()
            local count = 0
            for component, version in pairs(found) do
                count = count + 1
                test.eq(version, DEPENDENCIES[component], "unexpected production dependency " .. component)
            end
            test.eq(count, 4)
            for component, version in pairs(DEPENDENCIES) do
                test.eq(found[component], version, "missing production dependency " .. component)
            end
        end)

        test.it("declares the graph kind, projection, and announced trigger ports coherently", function()
            local binding = registry.get(types.GRAPH_IMPL)
            test.not_nil(binding)
            local m = meta(binding)
            test.eq(m.class, "graph")
            test.eq(m.thread_class, types.THREAD_CLASS)
            test.eq(m.component.manage.view, "chestor.graph:renderer_view")
            local view = registry.get("chestor.graph:renderer_view")
            test.not_nil(view)
            test.eq(meta(view).tag_name, "chestor-graph")

            local event_types = {}
            for _, event in ipairs(((m.events or {}).output or {}) :: { any }) do
                event_types[tostring(event.type)] = true
            end
            for event_type in pairs(event_types) do
                local declaration, err = registry.get(event_type)
                test.is_nil(err, event_type)
                test.not_nil(declaration, event_type)
                test.eq(meta(declaration).type, "kickside.core.threads.event", event_type)
            end
            test.not_nil(event_types[types.EVENT.NODE_ADDED])
            test.not_nil(event_types[types.EVENT.MATERIAL_ATTACHED])

            local projections: { any } = type(m.projections) == "table" and (m.projections :: { any }) or {}
            local projection = projections[1] or {}
            test.eq(projection.kind, types.PROJECTION_KIND)
            test.eq(projection.worker_ref, "func://chestor.graph:projection_worker")

            test.is_nil(m.ports)
            local port_entries, perr = registry.find({ ["meta.type"] = "kickside.automation.port" })
            test.is_nil(perr)
            local port_count = 0
            for _, port in ipairs(port_entries or {}) do
                local id = tostring((port :: any).id or "")
                if id:sub(1, #"chestor.graph.ports:") == "chestor.graph.ports:" then
                    port_count = port_count + 1
                    test.eq(tostring(entry_value(port, "binding")), types.GRAPH_IMPL, id)
                    local ev = tostring(entry_value(port, "event"))
                    test.not_nil(event_types[ev], id)
                    test.not_nil(registry.get(ev), id)
                    test.not_nil(meta(port).title, id)
                end
            end
            test.eq(port_count, 9)
        end)

        test.it("routes migrations and runtime SQL through the same target_db requirement", function()
            local targets, count = requirement_targets("chestor.graph:target_db")
            test.eq(count, 3)
            test.eq(targets["chestor.graph.migrations:01_create_graph_materialized_tables"], ".meta.target_db")
            test.eq(targets["chestor.graph.migrations:02_add_history_stack_order"], ".meta.target_db")
            test.eq(targets[types.DB_CONFIG], ".meta.db_id")

            local previous = types._registry
            local requested = ""
            types._registry = {
                get = function(id: string)
                    requested = id
                    return { meta = { db_id = "tenant:graph-db" } }, nil
                end,
            }
            local resolved = types.db_id()
            types._registry = previous

            test.eq(requested, types.DB_CONFIG)
            test.eq(resolved, "tenant:graph-db")
        end)

        test.it("declares the graph_model agent trait and validates graph tool inputs", function()
            local trait_entry, err = registry.get(GRAPH_TRAIT)
            test.is_nil(err)
            test.not_nil(trait_entry)
            test.eq((trait_entry :: any).kind, "registry.entry")
            local m = meta(trait_entry)
            test.eq(m.type, "agent.trait")
            test.eq(m.public, true)
            local data: any = (trait_entry :: any).data or trait_entry
            test.is_true(type(data.prompt) == "string" and #data.prompt > 20)
            local tools = data.tools or {}
            test.eq(#tools, 2)
            test.eq(tools[1], GET_GRAPH_TOOL)
            test.eq(tools[2], APPLY_GRAPH_TOOL)

            local get_entry, get_err = registry.get(GET_GRAPH_TOOL)
            test.is_nil(get_err)
            test.not_nil(get_entry)
            test.eq(meta(get_entry).type, "tool")
            test.eq(meta(get_entry).llm_alias, "GetGraph")

            local apply_entry, apply_err = registry.get(APPLY_GRAPH_TOOL)
            test.is_nil(apply_err)
            test.not_nil(apply_entry)
            test.eq(meta(apply_entry).type, "tool")
            test.eq(meta(apply_entry).llm_alias, "ApplyGraph")

            local missing_get = funcs.call(GET_GRAPH_TOOL, {})
            test.is_false((missing_get :: any).success)
            test.not_nil((missing_get :: any).error)

            local missing_apply = funcs.call(APPLY_GRAPH_TOOL, { commands = { { type = types.EVENT.NODE_ADDED, body = {} } } })
            test.is_false((missing_apply :: any).success)
            test.not_nil((missing_apply :: any).error)

            local empty_cmds = funcs.call(APPLY_GRAPH_TOOL, { entry_id = "some-id", commands = {} })
            test.is_false((empty_cmds :: any).success)
            test.not_nil((empty_cmds :: any).error)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options)
    return run_cases(options)
end

return { run = run }
