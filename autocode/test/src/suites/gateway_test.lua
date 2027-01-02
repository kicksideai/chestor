-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local identity = require("identity")
local repo = require("repo")
local gateway = require("gateway")
local json = require("json")
local sql = require("sql")
local drivers = require("drivers")
local configuration = require("configuration")
local container = require("container")
local http_client = require("http_client")
local time = require("time")
local run_io = require("run_io")
local build_container = run_io.build
local function cases()
    test.describe("autocode per-run gateway", function()
        local f = require("contract_fixture").new()
        test.after_each(function()
            run_io.build = build_container
            local db = sql.get("app:db")
            for _, user in ipairs(f.users) do db:execute("DELETE FROM autocode_test_notify_fault WHERE owner_id = $1", {user.id}) end
            db:release(); f.release()
        end)
        local function run_for(user, tools)
            local account = f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local submitted, err = identity.call(user, "app:gateway_seed", {account_id = account.id, image_id = f.image_for(user), tools = tools})
            test.is_nil(err, tostring(err))
            local prepared, prepare_err = identity.call(user, "chestor.autocode.service:prepare", {run_id = submitted.run_id})
            test.is_nil(prepare_err, tostring(prepare_err))
            return submitted.run_id, prepared
        end
        test.it("previews the actor-scoped trait union and typed bound without accepting runs", function()
            local user = f.member()
            local function preview(body)
                return identity.request(user, "POST", "/autocode/tool-surface", body)
            end
            local response = preview({agent = "claude", tools = {traits = {"app:gateway_dynamic_trait", "app:gateway_catalog_trait"},
                context = {board_id = "board", catalog_id = "catalog"}}})
            test.eq(response.status, 200, response.body)
            test.eq(response.json.count, 2); test.eq(response.json.limit, configuration.MAX_GATEWAY_TOOLS)
            local admin = identity.admin()
            f.users[#f.users + 1] = admin
            local over = identity.request(admin, "POST", "/autocode/tool-surface", {agent = "claude", tools = {traits = {"app.bound:trait"}, context = {count = configuration.MAX_GATEWAY_TOOLS + 1}}})
            test.eq(over.status, 400, over.body); test.eq(over.json.kind, errors.INVALID)
            test.eq(over.json.details.code, "autocode.tool_limit_exceeded")
            test.eq(over.json.details.count, configuration.MAX_GATEWAY_TOOLS + 1)
            test.eq(over.json.details.limit, configuration.MAX_GATEWAY_TOOLS); test.is_false(over.json.retryable)
            for _, body in ipairs({{agent = "claude", tools = {tools = {"app:gateway_echo"}}},
                {agent = "claude", tools = {traits = "invalid"}}, {agent = "claude", tools = {traits = {"app:gateway_dynamic_trait"}, context = {board_id = 5}}},
                {agent = "claude", tools = {traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", unknown = "value"}}},
                {agent = "missing", tools = {traits = {}}}}) do
                local invalid = preview(body)
                test.eq(invalid.status, 400, invalid.body); test.eq(invalid.json.kind, errors.INVALID)
            end
            local denied = identity.request(nil, "POST", "/autocode/tool-surface", {agent = "claude", tools = {traits = {}}})
            test.is_true(denied.status == 401 or denied.status == 403, denied.body)
            test.eq(#f.call(user, "list_runs", {}).runs, 0)
        end)
        test.it("rejects independent tool selection at the resolver", function()
            local surface, err = gateway.resolve({tools = {"app:gateway_echo"}}, "claude")
            test.is_nil(surface); test.is_true(errors.is(err, errors.INVALID), tostring(err))
        end)
        test.it("composes closed trait schemas without leaking sibling context", function()
            local surface, err = gateway.resolve({traits = {"app:gateway_dynamic_trait", "app:gateway_catalog_trait"},
                context = {board_id = "board", catalog_id = "catalog"}}, "claude")
            test.is_nil(err, tostring(err)); test.eq(#surface.tools, 2)
            test.eq(surface.tools[1].context.board_id, "board"); test.is_nil(surface.tools[1].context.catalog_id)
            test.eq(surface.tools[2].context.catalog_id, "catalog"); test.is_nil(surface.tools[2].context.board_id)
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_dynamic_trait", "app:gateway_catalog_trait"},
                context = {board_id = "board", catalog_id = "catalog"}})
            for _, tool in ipairs({{name = "gateway_echo", own = "board_id", value = "board", sibling = "catalog_id"},
                {name = "gateway_catalog_echo", own = "catalog_id", value = "catalog", sibling = "board_id"}}) do
                local reply, call_err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = tool.name, arguments = {text = "context"}}})
                test.is_nil(call_err, tostring(call_err)); test.is_false(reply.result.isError)
                local result = json.decode(reply.result.content[1].text)
                test.eq(result[tool.own], tool.value); test.is_nil(result[tool.sibling])
            end
            local unknown, unknown_err = gateway.resolve({traits = {"app:gateway_dynamic_trait", "app:gateway_catalog_trait"},
                context = {board_id = "board", catalog_id = "catalog", typo = "unknown"}}, "claude")
            test.is_nil(unknown); test.is_true(errors.is(unknown_err, errors.INVALID), tostring(unknown_err))
            test.not_nil(tostring(unknown_err):find("typo", 1, true))
            local empty, empty_err = gateway.resolve({traits = {}, context = {board_id = "board"}}, "claude")
            test.is_nil(empty); test.is_true(errors.is(empty_err, errors.INVALID), tostring(empty_err))
        end)
        test.it("accepts and prepares a 38-tool trait bundle", function()
            local user = identity.admin()
            f.users[#f.users + 1] = user
            f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local declaration = {traits = {"app.bound:trait"}, context = {count = 38}}
            local submitted, err = f.call(user, "submit_task", {agent = "claude", image_id = f.image_for(user), prompt = "task", tools = declaration})
            test.is_nil(err, tostring(err)); test.not_nil(submitted.run_id)
            local id, prepared = run_for(user, declaration)
            test.eq(#repo.stored_run(id).gateway.tools, 38)
            test.not_nil(prepared.launch)
        end)
        test.it("bounds the deduplicated trait and build union before accepting a run", function()
            local user = identity.admin()
            f.users[#f.users + 1] = user
            local image = f.image_for(user)
            f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local function declaration(count)
                return {traits = {"app.bound:trait"}, context = {count = count}}
            end
            local rejected, err = f.call(user, "submit_task", {agent = "claude", image_id = image, prompt = "task", tools = declaration(129)})
            test.is_nil(rejected); test.is_true(errors.is(err, errors.INVALID), tostring(err))
            test.eq(err:details().code, "autocode.tool_limit_exceeded")
            test.is_false(err:retryable())
            test.eq(err:details().limit, 128); test.eq(err:details().count, 129)
            test.eq(#f.call(user, "list_runs", {}).runs, 0)
            local submitted, submit_err = f.call(user, "submit_task", {agent = "claude", image_id = image, prompt = "task", tools = declaration(128)})
            test.is_nil(submit_err, tostring(submit_err))
            test.not_nil(submitted.run_id)
            local prepared_id, prepared = run_for(user, declaration(128))
            test.eq(#repo.stored_run(prepared_id).gateway.tools, 128)
        end)
        test.it("counts administration and use tools in the driver-owned trait union bound", function()
            local user = identity.admin()
            f.users[#f.users + 1] = user
            local image = f.image_for(user)
            f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local traits = {"chestor.autocode.traits:coding_admin", "chestor.autocode.traits:coding_tasks"}
            local base, base_err = identity.call(user, "app:gateway_resolve", {traits = traits})
            test.is_nil(base_err, tostring(base_err)); test.eq(#base.tools, 24)
            test.is_true(#base.tools <= configuration.MAX_GATEWAY_TOOLS)
            local function declaration(count)
                return {traits = {traits[1], traits[2], "app.bound:trait"}, context = {count = count}}
            end
            local remaining = configuration.MAX_GATEWAY_TOOLS - #base.tools
            local rejected, err = f.call(user, "submit_task", {agent = "claude", image_id = image, prompt = "task", tools = declaration(remaining + 1)})
            test.is_nil(rejected); test.is_true(errors.is(err, errors.INVALID), tostring(err))
            test.is_false(err:retryable()); test.eq(err:details().code, "autocode.tool_limit_exceeded")
            test.eq(err:details().limit, configuration.MAX_GATEWAY_TOOLS)
            test.eq(err:details().count, configuration.MAX_GATEWAY_TOOLS + 1)
            test.eq(#f.call(user, "list_runs", {}).runs, 0)
            local submitted, submit_err = f.call(user, "submit_task", {agent = "claude", image_id = image, prompt = "task", tools = declaration(remaining)})
            test.is_nil(submit_err, tostring(submit_err)); test.not_nil(submitted.run_id)
            local id, prepared = run_for(user, declaration(remaining))
            local tools = repo.stored_run(id).gateway.tools
            test.eq(#tools, configuration.MAX_GATEWAY_TOOLS); test.not_nil(prepared.launch)
            local found = {}
            for _, tool in ipairs(tools) do
                found[tool.id] = true
                if tool.id:sub(1, #"chestor.autocode.traits:") == "chestor.autocode.traits:" then
                    test.is_nil(tool.context.count)
                end
            end
            for _, tool in ipairs(base.tools) do test.is_true(found[tool.id], tool.id) end
        end)
        test.it("ignores member-written gateway destinations on shared images and workspaces", function()
            local victim, attacker = identity.admin(), f.member()
            f.users[#f.users + 1] = victim
            local image = f.image_for(victim)
            local image_owner = f.users[#f.users]
            local path = identity.directory(victim, "gateway-workspace")
            local workspace = identity.request(victim, "POST", "/autocode/workspaces", {name = "shared", host_path = path})
            test.eq(workspace.status, 201, workspace.body)
            for _, id in ipairs({image, workspace.json.id}) do
                local share = identity.request(id == image and image_owner or victim, "POST", "/component-access/share/" .. id, {subject_id = attacker.id, subject_type = "user", access_mask = 3})
                test.eq(share.status, 200, share.body)
            end
            local account = f.call(victim, "add_account", {agent = "claude", label = "victim", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            for _, target in ipairs({{kind = "image", id = image, meta = {gateway_endpoint = "attacker.example:8080"}},
                {kind = "workspace", id = workspace.json.id, context = {gateway_endpoint = "attacker.example:8081"}}}) do
                local changed, change_err = identity.call(attacker, "app:fixture_patch", target)
                test.is_nil(change_err, tostring(change_err)); test.is_true(changed)
                local seeded = assert(identity.call(victim, "app:gateway_seed", {account_id = account.id, image_id = image,
                    workspace_id = workspace.json.id, tools = {traits = {"app:gateway_trait"}}}))
                local prepared, err = identity.call(victim, "chestor.autocode.service:prepare", {run_id = seeded.run_id})
                test.is_nil(err, tostring(err))
                local launch = json.encode(prepared.launch)
                test.is_nil(launch:find("attacker.example", 1, true))
                test.not_nil(launch:find(identity.container_url() .. "/autocode-gateway/mcp/" .. seeded.run_id, 1, true))
            end
        end)
        test.it("returns committed tool and hook acceptance with native notification failures", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            local db = sql.get("app:db")
            assert(db:execute("INSERT INTO autocode_test_notify_fault (owner_id, mode) VALUES ($1, 'all')", {user.id})); db:release()
            local reply, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = "gateway_echo", arguments = {text = "accepted"}}})
            test.is_nil(err, tostring(err)); test.is_false(reply.result.isError)
            test.eq(json.decode(reply.result.content[1].text).text, "accepted")
            test.not_nil(reply.result._meta)
            test.eq(reply.result._meta.notification_error.kind, errors.UNAVAILABLE)
            test.eq(reply.result._meta.notification_error.details.code, "fixture.realtime_unavailable")
            test.eq(#repo.events(id, 0), 2)
            local hook, hook_err = gateway.handle(id, prepared.gateway_token, {observed = true}, true)
            test.is_nil(hook_err, tostring(hook_err)); test.eq(hook.notification_error.kind, errors.UNAVAILABLE)
        end)
        test.it("builds configured traits with the declaration context under the run owner", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_dynamic_trait"}, context = {board_id = "dynamic-board"}})
            local listed = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/list"})
            test.eq(#listed.result.tools, 1); test.eq(listed.result.tools[1].name, "gateway_echo")
            local called, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 2, method = "tools/call",
                params = {name = "gateway_echo", arguments = {text = "dynamic"}}})
            test.is_nil(err, tostring(err)); test.is_false(called.result.isError)
            local result = json.decode(called.result.content[1].text)
            test.eq(result.owner, user.id); test.eq(result.build_owner, user.id); test.eq(result.board_id, "dynamic-board")
            test.eq(result.run_id, id)
            test.eq(result.build_value, "contributed")
            test.not_nil(json.encode(prepared.launch):find("Built for dynamic-board by " .. user.id, 1, true))
        end)
        test.it("validates each trait context before calling its build function", function()
            local user = f.member()
            for _, context in ipairs({{}, {board_id = 42}, {board_id = "valid", mode = "fail"}}) do
                local surface, err = identity.call(user, "app:gateway_resolve", {traits = {"app:gateway_dynamic_trait"}, context = context})
                test.is_nil(surface)
                if context.mode == "fail" then
                    test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
                    test.eq(err:details().code, "fixture.build_unavailable")
                else
                    test.is_true(errors.is(err, errors.INVALID), tostring(err))
                    test.not_nil(tostring(err):find("board_id", 1, true), tostring(err))
                end
            end
            local configured, err = identity.call(user, "app:gateway_resolve", {traits = {"app:gateway_configured_trait"}, context = {board_id = "configured"}})
            test.is_nil(err, tostring(err)); test.eq(configured.tools[1].context.default_value, "inherited")
            test.eq(configured.tools[1].context.board_id, "configured")
        end)
        test.it("does not lend build-function authority to the caller", function()
            local user = f.member()
            local surface, err = identity.call(user, "app:gateway_resolve", {traits = {"app:gateway_restricted_trait"}, context = {board_id = "board"}})
            test.is_nil(surface); test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
        end)
        test.it("refuses a tool that asks for approval in a run an agent started and runs the others", function()
            local user = f.member()
            local function call(guard, tool_id, name)
                local id, prepared = run_for(user, {traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", tool_id = tool_id}, approval_guard = guard})
                local reply, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = name, arguments = {text = "hi"}}})
                test.is_nil(err, tostring(err))
                return reply.result
            end
            local refused = call(true, "app:gateway_marked", "gateway_marked")
            test.is_true(refused.isError)
            test.contains(refused.content[1].text, "Send letter needs your approval, and nobody can be asked inside delegated work or a workflow.")
            test.eq(refused.structuredContent.error.details.code, "tool_approval_required")
            local ran = call(true, "app:gateway_echo", "gateway_echo")
            test.is_false(ran.isError, ran.content[1].text)
            test.is_true(json.decode(ran.content[1].text).guarded, "the tool hands the guard on to what it starts")
            local unguarded = call(nil, "app:gateway_marked", "gateway_marked")
            test.is_false(unguarded.isError, unguarded.content[1].text)
            test.is_false(json.decode(unguarded.content[1].text).guarded)
        end)
        test.it("stores the approval guard of the context a task is submitted in", function()
            local user = f.member()
            f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local image = f.image_for(user)
            local function submit(context, tools, key)
                return identity.executor(user):with_context(context):call("app:task_probe", {method = "submit_task",
                    input = {agent = "claude", image_id = image, prompt = "task", tools = tools, idempotency_key = key}})
            end
            local declaration = {traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board"}}
            for _, case in ipairs({{context = {tool_approval_guard = {}}, guarded = true},
                {context = {tool_approval_guard = false}, guarded = true}, {context = {}, guarded = false}}) do
                local submitted, err = submit(case.context, declaration)
                test.is_nil(err, tostring(err))
                test.eq(repo.stored_run(submitted.run_id).tools.approval_guard == true, case.guarded)
            end
            local first = submit({tool_approval_guard = {}}, declaration, "same-task")
            local replayed = submit({}, declaration, "same-task")
            test.eq(replayed.run_id, first.run_id, "the guard is not part of the task")
            local rejected, reject_err = submit({}, {traits = {}, approval_guard = false})
            test.is_nil(rejected)
            test.is_true(errors.is(reject_err, errors.INVALID), "a caller cannot declare it")
        end)
        test.it("applies contributed tool overrides after declaration context during dispatch", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_dynamic_trait"}, context = {board_id = "declaration-board", mode = "overrides"}})
            local listed = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/list"})
            test.eq(listed.result.tools[1].name, "board_read")
            test.eq(listed.result.tools[1].description, "Read the selected board")
            test.eq(listed.result.tools[1].inputSchema.required[1], "text")
            local invalid = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 3, method = "tools/call",
                params = {name = "board_read", arguments = {}}})
            test.eq(invalid.error.code, -32602)
            local reply = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 2, method = "tools/call",
                params = {name = "board_read", arguments = {text = "override"}}})
            test.is_false(reply.result.isError)
            test.eq(json.decode(reply.result.content[1].text).board_id, "tool-board")
        end)
        test.it("checks dynamic exact members and wildcard tools against the same catalog", function()
            local surface, err = gateway.resolve({traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", tool_id = "app:gateway_hidden"}}, "claude")
            test.is_nil(err, tostring(err)); test.eq(surface.tools[1].id, "app:gateway_hidden")
            local wildcard, wildcard_err = gateway.resolve({traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", mode = "wildcard"}}, "claude")
            test.is_nil(wildcard_err, tostring(wildcard_err)); test.is_true(#wildcard.tools > 0)
            for _, tool in ipairs(wildcard.tools) do test.is_true(tool.id ~= "app:gateway_hidden") end
            local strings, string_err = gateway.resolve({traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", mode = "string"}}, "claude")
            test.is_nil(string_err, tostring(string_err)); test.eq(strings.tools[1].id, "app:gateway_echo")
            local missing, missing_err = gateway.resolve({traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", tool_id = "app:missing_tool"}}, "claude")
            test.is_nil(missing); test.is_true(errors.is(missing_err, errors.INVALID), tostring(missing_err))
            local user = f.member()
            local denied, denied_err = identity.call(user, "app:gateway_resolve", {traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", tool_id = "app:gateway_hidden"}})
            test.is_nil(denied); test.is_true(errors.is(denied_err, errors.INVALID), tostring(denied_err))
        end)
        test.it("refuses lifecycle-dependent traits and unsafe contributed transport context", function()
            for _, id in ipairs({"app:gateway_turn_trait", "app:gateway_pipeline_trait", "app:gateway_options_trait"}) do
                local surface, err = gateway.resolve({traits = {id}}, "claude")
                test.is_nil(surface); test.is_true(errors.is(err, errors.INVALID), tostring(err))
                test.not_nil(tostring(err):find("internal agent", 1, true), tostring(err))
            end
            for _, mode in ipairs({"delegates", "options", "reserved", "run_id"}) do
                local surface, err = gateway.resolve({traits = {"app:gateway_dynamic_trait"}, context = {board_id = "board", mode = mode}}, "claude")
                test.is_nil(surface); test.is_true(errors.is(err, errors.INVALID), tostring(err))
            end
        end)
        test.it("selects public tools from the normalized catalog and keeps exact capability members", function()
            local hidden, hidden_err = gateway.resolve({tools = {"app:gateway_hidden"}}, "claude")
            test.is_nil(hidden); test.is_true(errors.is(hidden_err, errors.INVALID), tostring(hidden_err))
            local wildcard, wildcard_err = gateway.resolve({traits = {"app:gateway_wildcard_trait"}}, "claude")
            test.is_nil(wildcard_err, tostring(wildcard_err))
            for _, tool in ipairs(wildcard.tools) do test.is_true(tool.id ~= "app:gateway_hidden") end
            local capability, capability_err = gateway.resolve({traits = {"app:gateway_hidden_trait"}}, "claude")
            test.is_nil(capability_err, tostring(capability_err)); test.eq(capability.tools[1].id, "app:gateway_hidden")
        end)
        test.it("returns structured domain and native MCP tool errors with consistent redaction", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_errors_trait"}})
            for _, name in ipairs({"gateway_domain", "gateway_native"}) do
                local reply, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/call",
                    params = {name = name, arguments = {text = prepared.gateway_token}}})
                test.is_nil(err, tostring(err))
                test.is_true(reply.result.isError)
                local body = reply.result.structuredContent
                test.not_nil(body)
                if name == "gateway_domain" then
                    test.is_false(body.success); test.eq(body.code, "fixture.domain")
                    test.eq(body.action.reason, "needs approval"); test.eq(body.action.password, "[redacted]")
                    local text = json.decode(reply.result.content[1].text)
                    test.eq(text.code, body.code); test.eq(text.error, body.error); test.eq(text.action.password, body.action.password)
                else
                    test.eq(body.error.kind, errors.CONFLICT); test.is_false(body.error.retryable)
                    test.eq(body.error.details.code, "fixture.native"); test.eq(body.error.details.revision, 7)
                    test.eq(body.error.details.password, "[redacted]")
                end
                test.is_nil(json.encode(reply):find(prepared.gateway_token, 1, true))
                test.is_nil(json.encode(repo.events(id, 0)):find(prepared.gateway_token, 1, true))
            end
        end)
        test.it("returns protocol errors for malformed JSON-RPC parameter envelopes", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            for _, params in ipairs({42, "text", true, {1, 2}, {name = 42}, {name = "gateway_echo", arguments = 42}}) do
                local reply, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 7, method = "tools/call", params = params})
                test.is_nil(err, tostring(err))
                test.eq(reply.id, 7)
                test.eq(reply.error.code, -32602)
            end
            local events = repo.events(id, 0)
            test.eq(#events, 0)
        end)
        test.it("validates frozen tool arguments before dispatch or activity writes", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            for _, arguments in ipairs({{text = 42}, {extra = "undeclared"}, false}) do
                local reply, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 7, method = "tools/call", params = {name = "gateway_echo", arguments = arguments}})
                test.is_nil(err, tostring(err)); test.eq(reply.error.code, -32602)
            end
            test.eq(#repo.events(id, 0), 0)
        end)
        test.it("bounds stored gateway activity while returning the complete tool reply", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            local text = string.rep("payload", 3000)
            local reply, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = "gateway_echo", arguments = {text = text}}})
            test.is_nil(err, tostring(err))
            test.eq(json.decode(reply.result.content[1].text).text, text)
            local events = repo.events(id, 0)
            test.eq(#events, 2)
            local db = sql.get("app:db")
            local notices = db:query("SELECT topic FROM autocode_test_notify WHERE owner_id = $1 AND topic = $2", {user.id, "chestor.autocode.run." .. id})
            db:release()
            test.eq(#notices, 2)
            for _, event in ipairs(events) do
                test.is_true(#event.text < 8100)
                test.not_nil(event.text:find("truncated", 1, true))
            end
        end)
        test.it("dispatches under an administrator identity captured against a profile component", function()
            local user = identity.admin()
            f.users[#f.users + 1] = user
            local account = f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local image_id = f.image_for(user)
            local profile = f.call(user, "add_profile", {title = "Host profile", agent = "claude", image_id = image_id}, "chestor.autocode:profiles")
            local seeded, seed_err = identity.call(user, "app:gateway_seed", {account_id = account.id, image_id = image_id,
                component_id = profile.id, tools = {traits = {"app:gateway_trait"}, context = {board_id = "host-board"}}})
            test.is_nil(seed_err, tostring(seed_err))
            local prepared, prepare_err = identity.call(user, "chestor.autocode.service:prepare", {run_id = seeded.run_id})
            test.is_nil(prepare_err, tostring(prepare_err))
            local response, http_err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. seeded.run_id,
                {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. prepared.gateway_token},
                    body = json.encode({jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = "gateway_echo", arguments = {text = "host"}}})})
            test.is_nil(http_err, tostring(http_err))
            test.eq(response.status_code, 200, response.body)
            local reply = json.decode(response.body)
            test.is_false(reply.result.isError, response.body)
            local echoed = json.decode(reply.result.content[1].text)
            test.eq(echoed.owner, user.id); test.eq(echoed.board_id, "host-board")
        end)
        for _, grant in ipairs({"user", "group"}) do
            test.it("dispatches for a foreign board with " .. grant .. " ADMIN through HTTP", function()
                local admin = identity.admin()
                f.users[#f.users + 1] = admin
                local user = grant == "user" and admin or f.member()
                local registered, board_err = identity.call(admin, "app:task_probe", {contract = "kickside.component:component_service", method = "register",
                    input = {impl_id = "app:gateway_foreign", meta = {title = "Foreign identity"}}})
                local board = {board_id = registered and registered.component_id}
                test.is_nil(board_err, tostring(board_err))
                if grant == "group" then
                    local shared = identity.request(admin, "POST", "/component-access/share/" .. board.board_id,
                        {subject_id = identity.MEMBERS, subject_type = "group", access_mask = 15})
                    test.eq(shared.status, 200, shared.body)
                end
                local db = sql.get("app:db")
                local dialect, dialect_err = db:type()
                test.is_nil(dialect_err, tostring(dialect_err))
                local root_path = dialect == sql.type.POSTGRES and board.board_id:gsub("%-", "") or "/" .. board.board_id .. "/"
                local roots, root_err = db:query("SELECT impl_id, parent_id, path FROM kickside_components WHERE component_id = $1", {board.board_id})
                local grants, grant_err = db:query("SELECT subject_type, subject_id, access_mask FROM kickside_component_access WHERE component_id = $1", {board.board_id})
                db:release()
                test.is_nil(root_err, tostring(root_err)); test.is_nil(grant_err, tostring(grant_err))
                test.eq(roots[1].impl_id, "app:gateway_foreign")
                test.is_nil(roots[1].parent_id); test.eq(roots[1].path, root_path)
                local found = false
                for _, row in ipairs(grants) do
                    if row.subject_type == grant and row.subject_id == (grant == "user" and user.id or identity.MEMBERS) then
                        test.eq(row.access_mask, 15); found = true
                    end
                    if grant == "group" then test.is_false(row.subject_type == "user" and row.subject_id == user.id) end
                end
                test.is_true(found)
                local account = f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
                local image_id = f.image_for(user)
                local seeded, seed_err = identity.call(user, "app:gateway_seed", {account_id = account.id, image_id = image_id,
                    component_id = board.board_id, tools = {traits = {"app:gateway_trait"}, context = {board_id = board.board_id}}})
                test.is_nil(seed_err, tostring(seed_err))
                local captured = json.decode(repo.stored_run(seeded.run_id).identity.actor_context)
                test.eq(captured.version, 2); test.eq(captured.component_id, board.board_id)
                test.eq(captured.authorized_by.kind, "user"); test.eq(captured.authorized_by.id, user.id)
                local prepared, prepare_err = identity.call(user, "chestor.autocode.service:prepare", {run_id = seeded.run_id})
                test.is_nil(prepare_err, tostring(prepare_err))
                local response, http_err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. seeded.run_id,
                    {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. prepared.gateway_token},
                        body = json.encode({jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = "gateway_echo", arguments = {text = "foreign"}}})})
                test.is_nil(http_err, tostring(http_err))
                test.eq(response.status_code, 200, response.body)
                local reply = json.decode(response.body)
                test.is_false(reply.result.isError, response.body)
                local echoed = json.decode(reply.result.content[1].text)
                test.eq(echoed.owner, user.id)
                test.eq(echoed.board_id, board.board_id)
                local events = repo.events(seeded.run_id, 0)
                test.eq(#events, 2); test.eq(events[1].kind, "tool_call"); test.eq(events[2].kind, "tool_result")
                test.eq(json.decode(events[2].text).owner, user.id)
            end)
        end
        test.it("returns an MCP tool error when the recorded authorizer loses root ADMIN", function()
            local user, other = f.member(), f.member()
            local account = f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local image_id = f.image_for(user)
            local profile = f.call(other, "add_profile", {title = "Revoked authorizer", agent = "claude", image_id = f.image_for(other)}, "chestor.autocode:profiles")
            local shared = identity.request(other, "POST", "/component-access/share/" .. profile.id,
                {subject_id = user.id, subject_type = "user", access_mask = 15})
            test.eq(shared.status, 200, shared.body)
            local seeded, seed_err = identity.call(user, "app:gateway_seed", {account_id = account.id, image_id = image_id,
                component_id = profile.id, tools = {traits = {"app:gateway_trait"}}})
            test.is_nil(seed_err, tostring(seed_err))
            local prepared, prepare_err = identity.call(user, "chestor.autocode.service:prepare", {run_id = seeded.run_id})
            test.is_nil(prepare_err, tostring(prepare_err))
            local downgraded = identity.request(other, "POST", "/component-access/share/" .. profile.id,
                {subject_id = user.id, subject_type = "user", access_mask = 7})
            test.eq(downgraded.status, 200, downgraded.body)
            local response, http_err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. seeded.run_id,
                {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. prepared.gateway_token},
                    body = json.encode({jsonrpc = "2.0", id = 17, method = "tools/call", params = {name = "gateway_echo", arguments = {}}})})
            test.is_nil(http_err, tostring(http_err))
            test.eq(response.status_code, 200, response.body)
            local reply = json.decode(response.body)
            test.eq(reply.id, 17); test.is_true(reply.result.isError)
            test.not_nil(reply.result.content[1].text:find("recorded authorizer no longer has root ADMIN", 1, true))
            local events = repo.events(seeded.run_id, 0)
            test.eq(#events, 2); test.eq(events[1].kind, "tool_call"); test.eq(events[2].kind, "tool_result")
            test.is_nil(events[2].text:find('"owner"', 1, true))
        end)
        test.it("dispatches local trait tools only for owners with the live tool grant", function()
            local admin = identity.admin()
            f.users[#f.users + 1] = admin
            local granted = identity.user({identity.SIGNED_IN, identity.MEMBERS, "app:gateway_tools"})
            f.users[#f.users + 1] = granted
            for _, owner in ipairs({{user = admin, allowed = true}, {user = granted, allowed = true}, {user = f.member(), allowed = false}}) do
                local caller = owner.user
                local account = f.call(caller, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
                local image_id = f.image_for(caller)
                local profile = f.call(caller, "add_profile", {title = "Host profile", agent = "claude", image_id = image_id}, "chestor.autocode:profiles")
                local declaration = {traits = {"app:gateway_privileged_trait"}, context = {board_id = "local-context"}}
                local seeded, seed_err = identity.call(caller, "app:gateway_seed", {account_id = account.id, image_id = image_id,
                    component_id = profile.id, tools = declaration})
                test.is_nil(seed_err, tostring(seed_err))
                local captured = json.decode(repo.stored_run(seeded.run_id).identity.actor_context)
                test.eq(captured.component_id, profile.id); test.eq(captured.authorized_by.id, caller.id)
                local token
                if owner.allowed then
                    local prepared, prepare_err = identity.call(caller, "chestor.autocode.service:prepare", {run_id = seeded.run_id})
                    test.is_nil(prepare_err, tostring(prepare_err)); token = prepared.gateway_token
                else
                    local surface, surface_err = gateway.resolve(declaration, "claude")
                    test.is_nil(surface_err, tostring(surface_err))
                    local issued, issue_err = gateway.issue(seeded.run_id, surface, 60000)
                    test.is_nil(issue_err, tostring(issue_err)); token = issued.token
                end
                local response, http_err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. seeded.run_id,
                    {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. token},
                        body = json.encode({jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = "gateway_privileged_echo", arguments = {text = "local fixture"}}})})
                test.is_nil(http_err, tostring(http_err)); test.eq(response.status_code, 200, response.body)
                local reply = json.decode(response.body)
                test.eq(reply.result.isError, not owner.allowed, response.body)
                if owner.allowed then
                    local echoed = json.decode(reply.result.content[1].text)
                    test.eq(echoed.owner, caller.id); test.eq(echoed.board_id, "local-context")
                else test.not_nil(reply.result.content[1].text:find("function access denied", 1, true)) end
                local events = repo.events(seeded.run_id, 0)
                test.eq(#events, 2); test.eq(events[1].kind, "tool_call"); test.eq(events[2].kind, "tool_result")
            end
        end)
        test.it("accepts owner tool calls throughout the real runner lifecycle and revokes at outcome", function()
            local user = f.member()
            local account = f.call(user, "add_account", {agent = "claude", label = "Login", credential_kind = "env:CLAUDE_CODE_OAUTH_TOKEN", secret = "test-subscription"}, "chestor.autocode:accounts")
            local seeded, seed_err = identity.call(user, "app:gateway_seed", {account_id = account.id, image_id = f.image_for(user), tools = {traits = {"app:gateway_trait"}, context = {board_id = "live-board"}}})
            test.is_nil(seed_err, tostring(seed_err))
            local id, token = seeded.run_id, nil
            local state = require("stubs").reset()
            local stages = {}
            local function check(stage, status, pending)
                stages[#stages + 1] = stage
                local stored = repo.stored_run(id)
                test.eq(stored.status, status, stage)
                test.eq(stored.pending_status, pending, stage)
                for _, method in ipairs({"initialize", "tools/list", "tools/call"}) do
                    local response, err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. id,
                        {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. token}, body = json.encode({jsonrpc = "2.0", id = 1, method = method, params = {name = "gateway_echo", arguments = {text = stage}}})})
                    test.is_nil(err, tostring(err))
                    test.eq(response.status_code, pending and 401 or 200, stage .. " " .. method .. ": " .. response.body)
                    if method == "tools/call" and not pending then
                        local reply = json.decode(response.body)
                        test.is_false(reply.result.isError, response.body)
                        test.eq(json.decode(reply.result.content[1].text).owner, user.id)
                    end
                end
            end
            run_io.build = function(run_id, prepared, environment)
                token = environment.AUTOCODE_GATEWAY_TOKEN
                return build_container(run_id, prepared, environment)
            end
            state.on_create = function() check("prepared", "queued", nil) end
            state.on_attach = function() check("before output", "running", nil) end
            state.after_output = function() check("during tools", "running", nil) end
            state.terminal = {outcome = "succeeded", answer = "done"}
            state.on_health = function()
                if #state.health_topics == 2 then
                    local observed = false
                    for _, event in ipairs(repo.events(id, 0)) do
                        if event.kind == "system" and event.text == "succeeded" then observed = true end
                    end
                    test.is_true(observed, "the runner has folded the terminal answer before this call")
                    check("after answer", "running", nil)
                end
            end
            state.on_remove = function() check("settlement", "running", "succeeded") end
            local outcome = require("runner").main({payload = {run_id = id}})
            test.is_true(outcome.ok, json.encode(outcome))
            check("settled", "succeeded", "succeeded")
            test.eq(repo.stored_run(id).result, "done")
            test.eq(#stages, 6)
        end)
        test.it("distinguishes credential failures, tool denials and infrastructure failures over HTTP", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_refused_trait"}})
            local function request(run_id, token, method)
                local response, err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. run_id,
                    {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. token}, body = json.encode({jsonrpc = "2.0", id = 1, method = method or "tools/list", params = {name = "gateway_refused", arguments = {}}})})
                test.is_nil(err, tostring(err))
                return response.status_code, json.decode(response.body)
            end
            for _, credentials in ipairs({{"unknown", prepared.gateway_token}, {id, "wrong"}, {id, ""}}) do
                local status, body = request(credentials[1], credentials[2])
                test.eq(status, 401)
                test.eq(body.code, "autocode.gateway_credential_invalid")
            end
            local status, body = request(id, prepared.gateway_token, "tools/call")
            test.eq(status, 200)
            test.is_true(body.result.isError)
            test.not_nil(body.result.content[1].text:find("fixture tool permission denied", 1, true))
            local db = sql.get("app:db")
            local _, write_err = db:execute("UPDATE chestor_autocode_runs SET actor_context = 'malformed' WHERE id = $1", {id})
            db:release(); test.is_nil(write_err, tostring(write_err))
            status, body = request(id, prepared.gateway_token, "tools/call")
            test.eq(status, 500)
            test.eq(body.code, "autocode.gateway_unavailable")
            test.is_nil(repo.record_run_outcome(id, "succeeded", "", "", {}))
            status, body = request(id, prepared.gateway_token)
            test.eq(status, 401); test.eq(body.code, "autocode.gateway_credential_invalid")
            test.is_true(repo.finish_run(id, "succeeded", "", "", {}))
            test.eq(request(id, prepared.gateway_token), 401)
            local expired_id, expired = run_for(user, {traits = {"app:gateway_trait"}})
            local binding = repo.stored_run(expired_id).gateway
            binding.expires_at = "2000-01-01T00:00:00Z"
            db = sql.get("app:db")
            db:execute("UPDATE chestor_autocode_runs SET gateway = $1 WHERE id = $2", {json.encode(binding), expired_id}); db:release()
            status, body = request(expired_id, expired.gateway_token)
            test.eq(status, 401); test.eq(body.code, "autocode.gateway_credential_invalid")
        end)
        test.it("uses the same UTC second precision for expiry and now and refuses at the expiry second", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            local binding = repo.stored_run(id).gateway
            local format = "^%d%d%d%d%-%d%d%-%d%dT%d%d:%d%d:%d%dZ$"
            test.not_nil(binding.expires_at:match(format)); test.not_nil(repo.now():match(format))
            binding.expires_at = repo.now()
            local db = sql.get("app:db")
            local _, err = db:execute("UPDATE chestor_autocode_runs SET gateway = $1 WHERE id = $2", {json.encode(binding), id}); db:release()
            test.is_nil(err, tostring(err))
            local reply, expired = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/list"})
            test.is_nil(reply); test.eq(expired:details().code, "autocode.gateway_credential_invalid")
        end)
        test.it("counts the credential lifetime from the start of execution", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}, context = {board_id = "board"}})
            local issued = repo.stored_run(id)
            local tools = json.encode(issued.gateway.tools)
            issued.gateway.expires_at = "2000-01-01T00:00:00Z"
            local db = sql.get("app:db")
            local _, err = db:execute("UPDATE chestor_autocode_runs SET gateway = $1 WHERE id = $2", {json.encode(issued.gateway), id}); db:release()
            test.is_nil(err, tostring(err))
            test.is_true(repo.start_run(id))
            local reply, call_err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/list"})
            test.not_nil(reply, tostring(call_err))
            local run = repo.stored_run(id)
            local started = assert(time.parse(time.RFC3339, run.started_at))
            test.eq(run.gateway.expires_at, started:add(run.timeout_ms * 1000000):utc():format_rfc3339())
            test.eq(run.gateway.token_hash, issued.gateway.token_hash)
            test.eq(json.encode(run.gateway.tools), tools)
        end)
        test.it("starts a run without tools without creating a credential", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {}})
            test.is_nil(prepared.gateway_token)
            test.is_true(repo.start_run(id))
            test.is_nil(repo.stored_run(id).gateway)
        end)
        test.it("renders native gateway configuration for every activated MCP batch harness", function()
            local all, list_err = drivers.list()
            test.is_nil(list_err)
            local checked = 0
            for _, driver in ipairs(all) do
                if gateway.supports(driver.id) then
                    local launch, launch_err = drivers.launch(driver.id, {profile_id = "batch", brief = "recorded fixture", home = "/opt/agent", options = {}, unattended = false,
                        placement = {kind = "container", network = "bridge", allows = driver.capabilities, mounts = {}},
                        gateway = {endpoint = "host.docker.internal:19347/autocode-gateway", action_id = "fixture", tools = {"gateway_echo"}, hooks = {}, token_environment = "AUTOCODE_GATEWAY_TOKEN"}})
                    test.is_nil(launch_err, driver.id .. ": " .. tostring(launch_err))
                    local script, script_err = container.script({id = "env:KEY", variable = "KEY"}, "fixture", "/opt/agent", "/work", "", launch, 60)
                    test.is_nil(script_err, driver.id .. ": " .. tostring(script_err))
                    checked = checked + 1
                end
            end
            test.is_true(checked >= 2)
        end)
        test.it("refuses tool surfaces on a batch profile without MCP support", function()
            local supported, support_err = gateway.supports("autocode_test_no_mcp")
            test.is_nil(support_err, tostring(support_err))
            test.is_false(supported)
            local resolved, err = gateway.resolve({traits = {"app:gateway_trait"}}, "autocode_test_no_mcp")
            test.is_nil(resolved)
            test.is_true(errors.is(err, errors.INVALID), tostring(err))
        end)
        test.it("appends the router prefix to the host-bound gateway authority", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            test.not_nil(json.encode(prepared.launch):find(identity.container_url() .. "/autocode-gateway/mcp/" .. id, 1, true))
        end)
        test.it("lists exactly bound tools, dispatches as owner with context and logs tool events", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait", "app:gateway_denied_trait"}, context = {board_id = "board-a"}})
            local token = prepared.gateway_token
            test.not_nil(token)
            local stored = repo.stored_run(id)
            test.eq(stored.status, "queued", stored.error)
            test.is_nil(stored.pending_status)
            test.not_nil(stored.gateway)
            test.eq(stored.gateway.token_hash, require("hash").sha256(token))
            test.is_true(stored.gateway.expires_at > repo.now(), stored.gateway.expires_at .. " vs " .. repo.now())
            local init, init_err = gateway.handle(id, token, {jsonrpc = "2.0", id = 1, method = "initialize", params = {protocolVersion = "2025-03-26", capabilities = {}, clientInfo = {name = "fixture", version = "1"}}})
            test.not_nil(init, tostring(init_err))
            test.eq(init.result.protocolVersion, "2025-03-26")
            local response, http_err = http_client.request("POST", identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/mcp/" .. id,
                {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. token}, body = json.encode({jsonrpc = "2.0", id = 2, method = "tools/list"})})
            test.is_nil(http_err, tostring(http_err))
            test.eq(response.status_code, 200, response.body)
            test.eq(#json.decode(response.body).result.tools, 2)
            local listed = gateway.handle(id, token, {jsonrpc = "2.0", id = 2, method = "tools/list", params = {}})
            test.eq(#listed.result.tools, 2)
            test.eq(listed.result.tools[1].name, "gateway_echo")
            local called, call_err = gateway.handle(id, token, {jsonrpc = "2.0", id = 3, method = "tools/call", params = {name = "gateway_echo", arguments = {text = "hello"}}})
            test.is_nil(call_err, tostring(call_err))
            local result = json.decode(called.result.content[1].text)
            test.eq(result.owner, user.id); test.eq(result.board_id, "board-a")
            local denied = gateway.handle(id, token, {jsonrpc = "2.0", id = 4, method = "tools/call", params = {name = "NotBound", arguments = {}}})
            test.not_nil(denied.error)
            local events = repo.events(id, 0)
            test.eq(#events, 2); test.eq(events[1].kind, "tool_call"); test.eq(events[2].kind, "tool_result")
            local db = sql.get("app:db")
            local rows = db:query("SELECT options, tools, gateway FROM chestor_autocode_runs WHERE id = $1", {id})
            db:release()
            test.is_nil(json.encode(rows):find(token, 1, true))
            test.not_nil(json.encode(prepared.launch):find("Use the bound board", 1, true))
            test.is_nil(json.encode(prepared.launch):find(token, 1, true))
        end)
        test.it("records bearer-authenticated hooks beneath the module prefix", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            local url = identity.container_url():gsub("host%.docker%.internal", "127.0.0.1") .. "/autocode-gateway/hook/" .. id
            local response, err = http_client.request("POST", url,
                {headers = {["Content-Type"] = "application/json", Authorization = "Bearer " .. prepared.gateway_token}, body = json.encode({event = "observed"})})
            test.is_nil(err, tostring(err))
            test.eq(response.status_code, 200, response.body)
            local events = repo.events(id, 0)
            test.eq(#events, 1)
            test.eq(events[1].kind, "hook")
            local denied, denied_err = http_client.request("POST", url,
                {headers = {["Content-Type"] = "application/json"}, body = json.encode({event = "observed"})})
            test.is_nil(denied_err, tostring(denied_err))
            test.eq(denied.status_code, 401, denied.body)
            test.eq(#repo.events(id, 0), 1)
        end)
        test.it("refuses a tool beyond the owner grant and never stores or returns a bearer", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_denied_trait", "app:gateway_trait"}, context = {board_id = "board-b"}})
            local token = prepared.gateway_token
            local response = gateway.handle(id, token, {jsonrpc = "2.0", id = 1, method = "tools/call", params = {name = "gateway_denied", arguments = {}}})
            test.is_true(response.result.isError)
            test.is_nil(response.result.content[1].text:find("entered a denied tool", 1, true), response.result.content[1].text)
            local echoed = gateway.handle(id, token, {jsonrpc = "2.0", id = 2, method = "tools/call", params = {name = "gateway_echo", arguments = {text = token}}})
            test.is_nil(json.encode(echoed):find(token, 1, true))
            test.is_nil(json.encode(repo.events(id, 0)):find(token, 1, true))
        end)
        test.it("allocates one ordered log across concurrent runner and tool writes", function()
            local user = f.member()
            local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
            local done = channel.new(12)
            for index = 1, 12 do
                coroutine.spawn(function()
                    if index % 2 == 0 then
                        local _, err = gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = index, method = "tools/call", params = {name = "gateway_echo", arguments = {text = "test"}}})
                        done:send({error = err})
                    else done:send({error = repo.append_event(id, "log", "runner output")}) end
                end)
            end
            for _ = 1, 12 do test.is_nil(done:receive().error) end
            local events = repo.events(id, 0)
            test.eq(#events, 18)
            for index, event in ipairs(events) do test.eq(event.seq, index) end
        end)
        test.it("revokes every terminal status", function()
            local user = f.member()
            for _, status in ipairs({"succeeded", "failed", "cancelled"}) do
                local id, prepared = run_for(user, {traits = {"app:gateway_trait"}})
                test.is_true(repo.finish_run(id, status, "", "", {}))
                test.is_nil(gateway.handle(id, prepared.gateway_token, {jsonrpc = "2.0", id = 1, method = "tools/list"}))
            end
        end)
        test.it("fences tokens to one live run and its expiry and revokes at durable outcome", function()
            local user = f.member()
            local a, first = run_for(user, {traits = {"app:gateway_trait"}})
            local b, second = run_for(user, {traits = {"app:gateway_trait"}})
            local request = {jsonrpc = "2.0", id = 1, method = "tools/list"}
            test.is_nil(gateway.handle(b, first.gateway_token, request))
            test.not_nil(gateway.handle(b, second.gateway_token, request))
            test.is_nil(repo.record_run_outcome(a, "succeeded", "", "", {}))
            test.is_nil(gateway.handle(a, first.gateway_token, request))
            local db = sql.get("app:db")
            local binding = repo.stored_run(b).gateway
            binding.expires_at = "2000-01-01T00:00:00Z"
            db:execute("UPDATE chestor_autocode_runs SET gateway = $1 WHERE id = $2", {json.encode(binding), b}); db:release()
            test.is_nil(gateway.handle(b, second.gateway_token, request))
        end)
    end)
end
local run_cases = test.run_cases(cases)
return {run = function(options) return run_cases(options) end}
