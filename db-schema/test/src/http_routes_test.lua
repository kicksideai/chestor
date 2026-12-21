-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local crypto = require("crypto")
local contract = require("contract")
local json = require("json")
local http_client = require("http_client")
local registry = require("registry")
local time = require("time")

local MINT = "app:mint_token"
local THREADS = "kickside.core:threads"
local COMPONENT_SERVICE = "kickside.component:component_service"
local DB_IMPL = "chestor.db_schema:database"
local THREAD_CLASS = "workspace.schema"
local GROUPS = { "db_schema_test" }
local TABLE_ADDED = "chestor.db_schema.events:table.added"

local function uuid(): string
    local id, err = crypto.random.uuid()
    test.is_nil(err)
    return tostring(id)
end

local function endpoint(path: string): string
    local gateway = assert(registry.get("app:gateway"))
    local port = assert(tostring(gateway.data.addr):match(":(%d+)$"))
    return "http://127.0.0.1:" .. port .. "/api/workspace/db-schema/" .. path
end

local function executor(user_id: string, groups: { string }): any
    local actor: any = security.new_actor(user_id, { security_groups = groups })
    local scope: any = security.named_scope("wippy.security:process")
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function opened(user_id: string, contract_id: string): any
    local actor: any = security.new_actor(user_id, { security_groups = GROUPS })
    local scope: any = security.named_scope("wippy.security:process")
    local def, cerr = contract.get(contract_id)
    test.is_nil(cerr)
    test.not_nil(def)
    local inst, oerr = def:with_actor(actor):with_scope(scope):open()
    test.is_nil(oerr)
    test.not_nil(inst)
    return inst
end

local function token_for(user_id: string, groups: { string }): string
    local minted, err = executor(user_id, groups):call(MINT, { user_id = user_id, groups = groups })
    test.is_nil(err)
    test.not_nil(minted)
    return tostring((minted :: any).token)
end

local function create_schema(owner_id: string, title: string): string
    local reg, err = opened(owner_id, THREADS):create({
        impl_id = DB_IMPL,
        thread_class = THREAD_CLASS,
        title = title,
    })
    test.is_nil(err)
    test.not_nil(reg)
    return tostring((reg :: any).component_id or (reg :: any).thread_id)
end

local function grant_read(owner_id: string, entry_id: string, reader_id: string)
    local res, err = opened(owner_id, COMPONENT_SERVICE):grant_subtree({
        root_component_id = entry_id,
        subject = { subject_id = reader_id, subject_type = "user" },
        access_mask = 1,
    })
    test.is_nil(err)
    test.not_nil(res)
    test.is_true(res.success, tostring(res.error))
end

local function await_head(owner_id: string, entry_id: string)
    local c = opened(owner_id, THREADS)
    local obs, oerr = c:observe_projection({
        thread_id = entry_id,
        kind = "chestor.db_schema:state",
        through = "head",
    })
    test.is_nil(oerr)
    local cov, aerr = c:await_projection({
        thread_id = entry_id,
        token = obs.token,
        deadline = time.now():add(10 * time.SECOND):utc():format(time.RFC3339),
    })
    test.is_nil(aerr)
    test.is_true(cov and cov.covered)
end

local function headers(token: string?): any
    local out: any = { ["Content-Type"] = "application/json" }
    if token then out.Authorization = "Bearer " .. token end
    return out
end

local function send(method: string, path: string, token: string?, body: any?): (any, any)
    local response, err
    if method == "GET" then
        response, err = http_client.get(endpoint(path), { headers = headers(token) })
    else
        local encoded = type(body) == "string" and body or json.encode(body or {})
        response, err = http_client.post(endpoint(path), { headers = headers(token), body = encoded })
    end
    test.is_nil(err)
    test.not_nil(response)
    local decoded, derr = json.decode(tostring((response :: any).body or ""))
    test.is_nil(derr, "undecodable response: " .. tostring((response :: any).body))
    return decoded, response
end

local function define_tests()
    test.describe("DB schema HTTP route answers", function()
        test.it("classifies missing, stranger, reader, and wrong input for every route", function()
            local owner_id = "schema-owner-" .. uuid()
            local reader_id = "schema-reader-" .. uuid()
            local stranger_id = "schema-stranger-" .. uuid()
            local entry_id = create_schema(owner_id, "HTTP Matrix Schema")
            local missing_id = uuid()
            grant_read(owner_id, entry_id, reader_id)
            await_head(owner_id, entry_id)

            local owner_token = token_for(owner_id, GROUPS)
            local reader_token = token_for(reader_id, GROUPS)
            local stranger_token = token_for(stranger_id, GROUPS)

            local routes = {
                { method = "GET", suffix = "" },
                { method = "GET", suffix = "/tables" },
                { method = "GET", suffix = "/relations" },
                { method = "GET", suffix = "/indexes" },
                { method = "POST", suffix = "/apply", body = { commands = { { type = TABLE_ADDED, body = { id = "t1", name = "users" } } } } },
            }

            local matrix = {}
            for _, route in ipairs(routes) do
                matrix[#matrix + 1] = {
                    name = route.method .. " missing" .. route.suffix,
                    method = route.method,
                    path = missing_id .. route.suffix,
                    token = owner_token,
                    body = route.body,
                    status = 404,
                }
                matrix[#matrix + 1] = {
                    name = route.method .. " stranger" .. route.suffix,
                    method = route.method,
                    path = entry_id .. route.suffix,
                    token = stranger_token,
                    body = route.body,
                    status = route.suffix == "" and 403 or (route.method == "POST" and 403 or 404),
                }
                matrix[#matrix + 1] = {
                    name = route.method .. " reader" .. route.suffix,
                    method = route.method,
                    path = entry_id .. route.suffix,
                    token = reader_token,
                    body = route.body,
                    status = route.method == "GET" and 200 or 403,
                }
            end
            matrix[#matrix + 1] = {
                name = "POST invalid json apply",
                method = "POST",
                path = entry_id .. "/apply",
                token = owner_token,
                body = "{not-json",
                status = 400,
            }
            matrix[#matrix + 1] = {
                name = "POST empty commands apply",
                method = "POST",
                path = entry_id .. "/apply",
                token = owner_token,
                body = { commands = {} },
                status = 400,
            }

            for _, case in ipairs(matrix) do
                local decoded, response = send(case.method, case.path, case.token, case.body)
                test.eq((response :: any).status_code, case.status, case.name .. ": " .. tostring((response :: any).body))
                test.eq((decoded :: any).success, case.status == 200, case.name)
            end

            local applied, apply_res = send("POST", entry_id .. "/apply", owner_token, {
                commands = { { type = TABLE_ADDED, body = { id = "t1", name = "users" } } },
            })
            test.eq((apply_res :: any).status_code, 200, tostring((apply_res :: any).body))
            test.is_true((applied :: any).success)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
