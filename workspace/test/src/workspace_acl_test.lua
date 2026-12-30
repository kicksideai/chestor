-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local crypto = require("crypto")
local json = require("json")
local http_client = require("http_client")
local registry = require("registry")
local sql = require("sql")

local PROBE = "app:workspace_probe"
local MINT = "app:mint_token"
local DB = "app:db"

local function uuid(): string
    local id, err = crypto.random.uuid()
    test.is_nil(err)
    return tostring(id)
end

local function executor(user_id: string, groups: { string }?): any
    local actor: any = security.new_actor(user_id, { security_groups = groups or { "workspace_test" } })
    local scope: any = security.named_scope("wippy.security:process")
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function call_probe(user_id: string, op: string, input: any, groups: { string }?): any
    local result, err = executor(user_id, groups):call(PROBE, { op = op, input = input })
    test.is_nil(err)
    test.not_nil(result)
    return result
end

local function create_folder(user_id: string, name: string, parent_id: string?): any
    local res = call_probe(user_id, "create", { type = "folder", name = name, parent_id = parent_id })
    test.is_true(res.ok, tostring(res.err))
    test.not_nil(res.entry)
    return res.entry
end

local function token_for(user_id: string, groups: { string }?): string
    local use_groups = groups or { "workspace_test" }
    local minted, err = executor(user_id, use_groups):call(MINT, { user_id = user_id, groups = use_groups })
    test.is_nil(err, tostring(err))
    test.not_nil(minted)
    return tostring((minted :: any).token)
end

local function endpoint_url(entry_id: string, action: string): string
    local gateway = assert(registry.get("app:gateway"))
    local port = assert(tostring(gateway.data.addr):match(":(%d+)$"))
    return "http://127.0.0.1:" .. port .. "/api/workspace/entries/" .. entry_id .. "/" .. action
end

local function post_acl_http(user_id: string, groups: { string }?, action: string, entry_id: string, payload: any): (number, any)
    local raw_body: string
    if type(payload) == "string" then
        raw_body = payload
    else
        local encoded, jerr = json.encode(payload)
        test.is_nil(jerr)
        raw_body = tostring(encoded)
    end
    local token = token_for(user_id, groups)
    local resp, err = http_client.post(endpoint_url(entry_id, action), {
        headers = {
            ["Content-Type"] = "application/json",
            ["Authorization"] = "Bearer " .. token,
        },
        body = raw_body,
    })
    test.is_nil(err, tostring(err))
    test.not_nil(resp)
    local decoded, derr = json.decode(tostring((resp :: any).body or ""))
    test.is_nil(derr, tostring(derr))
    return tonumber((resp :: any).status_code) or 0, decoded
end

local function count_non_owner_grants(component_id: string, owner_id: string): number
    local d, err = sql.get(DB)
    test.is_nil(err)
    local rows, qerr = sql.builder.select("COUNT(*) AS n")
        :from("kickside_component_access")
        :where("component_id = ?", component_id)
        :where("NOT (subject_type = 'user' AND subject_id = ?)", owner_id)
        :run_with(d):query()
    d:release()
    test.is_nil(qerr)
    return tonumber(rows and rows[1] and (rows[1] :: any).n) or 0
end

local function define_tests()
    test.describe("Workspace grant and revoke strict subject_type enforcement", function()
        test.it("rejects missing, empty, or invalid subject_type with HTTP 400 and INVALID on grant and revoke", function()
            local owner = "workspace-acl-owner-" .. uuid()
            local target = "workspace-acl-user-" .. uuid()
            local folder = create_folder(owner, "Strict Subject Folder")

            local bad_payloads = {
                { subject_id = target, access_mask = 1 },
                { subject_id = target, subject_type = "", access_mask = 1 },
                { subject_id = target, subject_type = "team", access_mask = 1 },
                { subject_id = target, subject_type = "role", access_mask = 1 },
                { subject_id = target, subject_type = "USER", access_mask = 1 },
                { subject_id = target, subject_type = 123, access_mask = 1 },
                { subject_type = "user", access_mask = 1 },
                { subject_id = "", subject_type = "user", access_mask = 1 },
            }

            for _, payload in ipairs(bad_payloads) do
                -- Authenticated HTTP endpoint over TCP -> 400 Bad Request
                local g_status, g_body = post_acl_http(owner, nil, "grant", folder.id, payload)
                test.eq(g_status, 400)
                test.is_false(g_body.success)

                local r_status, r_body = post_acl_http(owner, nil, "revoke", folder.id, payload)
                test.eq(r_status, 400)
                test.is_false(r_body.success)

                -- Direct handler library call -> errors.INVALID
                local g_probe = call_probe(owner, "grant", {
                    id = folder.id,
                    subject_id = payload.subject_id,
                    subject_type = payload.subject_type,
                    access_mask = payload.access_mask,
                })
                test.is_false(g_probe.ok)
                test.is_true(g_probe.invalid, "expected INVALID on grant, got: " .. tostring(g_probe.err))

                local r_probe = call_probe(owner, "revoke", {
                    id = folder.id,
                    subject_id = payload.subject_id,
                    subject_type = payload.subject_type,
                })
                test.is_false(r_probe.ok)
                test.is_true(r_probe.invalid, "expected INVALID on revoke, got: " .. tostring(r_probe.err))
            end

            -- Malformed JSON and invalid access_mask on grant return 400 Bad Request
            local bad_json_status, bad_json_body = post_acl_http(owner, nil, "grant", folder.id, "{not-json")
            test.eq(bad_json_status, 400)
            test.is_false(bad_json_body.success)

            for _, bad_mask in ipairs({ -1, 16, 1.5, "read" :: any }) do
                local status, body = post_acl_http(owner, nil, "grant", folder.id, {
                    subject_id = target,
                    subject_type = "user",
                    access_mask = bad_mask,
                })
                test.eq(status, 400)
                test.is_false(body.success)
            end

            test.eq(count_non_owner_grants(folder.id, owner), 0)
        end)

        test.it("grants and revokes valid user, group, and service subjects across subtrees", function()
            local owner = "workspace-acl-owner-" .. uuid()
            local reader_user = "workspace-acl-reader-" .. uuid()
            local group_id = "workspace-team-" .. uuid()
            local group_member = "workspace-group-member-" .. uuid()
            local outsider = "workspace-outsider-" .. uuid()
            local service_id = "workspace-svc-" .. uuid()

            local root = create_folder(owner, "Shared Root")
            local child = create_folder(owner, "Shared Child", root.id)

            -- Initially unreadable to reader_user and group_member
            test.is_false(call_probe(reader_user, "get", { id = root.id }).ok)
            test.is_false(call_probe(group_member, "get", { id = root.id }, { "workspace_test", group_id }).ok)

            -- 1. Valid user grant & revoke via HTTP endpoint
            local g_user_status, g_user_body = post_acl_http(owner, nil, "grant", root.id, {
                subject_id = reader_user,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(g_user_status, 200, tostring(g_user_body and g_user_body.error))
            test.is_true(g_user_body.success)
            test.is_true(call_probe(reader_user, "get", { id = root.id }).ok)
            test.is_true(call_probe(reader_user, "get", { id = child.id }).ok)

            -- Non-admin reader cannot share further -> 403 Forbidden
            local non_admin_status, non_admin_body = post_acl_http(reader_user, nil, "grant", root.id, {
                subject_id = outsider,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(non_admin_status, 403)
            test.is_false(non_admin_body.success)

            local r_user_status, r_user_body = post_acl_http(owner, nil, "revoke", root.id, {
                subject_id = reader_user,
                subject_type = "user",
            })
            test.eq(r_user_status, 200, tostring(r_user_body and r_user_body.error))
            test.is_true(r_user_body.success)
            test.is_false(call_probe(reader_user, "get", { id = root.id }).ok)
            test.is_false(call_probe(reader_user, "get", { id = child.id }).ok)

            -- 2. Valid group grant & revoke via HTTP endpoint
            local g_grp_status, g_grp_body = post_acl_http(owner, nil, "grant", root.id, {
                subject_id = group_id,
                subject_type = "group",
                access_mask = 1,
            })
            test.eq(g_grp_status, 200, tostring(g_grp_body and g_grp_body.error))
            test.is_true(g_grp_body.success)
            test.is_true(call_probe(group_member, "get", { id = root.id }, { "workspace_test", group_id }).ok)
            test.is_true(call_probe(group_member, "get", { id = child.id }, { "workspace_test", group_id }).ok)
            test.is_false(call_probe(outsider, "get", { id = root.id }, { "workspace_test" }).ok)

            local r_grp_status, r_grp_body = post_acl_http(owner, nil, "revoke", root.id, {
                subject_id = group_id,
                subject_type = "group",
            })
            test.eq(r_grp_status, 200, tostring(r_grp_body and r_grp_body.error))
            test.is_true(r_grp_body.success)
            test.is_false(call_probe(group_member, "get", { id = root.id }, { "workspace_test", group_id }).ok)
            test.is_false(call_probe(group_member, "get", { id = child.id }, { "workspace_test", group_id }).ok)

            -- 3. Valid service grant & revoke via HTTP endpoint
            local g_svc_status, g_svc_body = post_acl_http(owner, nil, "grant", root.id, {
                subject_id = service_id,
                subject_type = "service",
                access_mask = 1,
            })
            test.eq(g_svc_status, 200, tostring(g_svc_body and g_svc_body.error))
            test.is_true(g_svc_body.success)
            test.eq(count_non_owner_grants(root.id, owner), 1)

            local r_svc_status, r_svc_body = post_acl_http(owner, nil, "revoke", root.id, {
                subject_id = service_id,
                subject_type = "service",
            })
            test.eq(r_svc_status, 200, tostring(r_svc_body and r_svc_body.error))
            test.is_true(r_svc_body.success)
            test.eq(count_non_owner_grants(root.id, owner), 0)
        end)

        test.it("protects the user owner while never treating (group, <owner_id>) or (service, <owner_id>) as owner", function()
            local owner = "workspace-owner-collision-" .. uuid()
            local co_admin = "workspace-coadmin-" .. uuid()
            local group_member = "workspace-colliding-group-member-" .. uuid()
            local folder = create_folder(owner, "Owner Collision Guard")

            -- Grant co_admin full ADMIN (15) so last-admin check alone would not block touching owner
            local promote_status, promote_body = post_acl_http(owner, nil, "grant", folder.id, {
                subject_id = co_admin,
                subject_type = "user",
                access_mask = 15,
            })
            test.eq(promote_status, 200, tostring(promote_body and promote_body.error))

            -- Attempting to downgrade or revoke (user, owner) is rejected with 400 / INVALID
            local downgrade_owner_status, downgrade_owner_body = post_acl_http(co_admin, nil, "grant", folder.id, {
                subject_id = owner,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(downgrade_owner_status, 400)
            test.is_false(downgrade_owner_body.success)
            test.contains(tostring(downgrade_owner_body.error), "owner")

            local revoke_owner_status, revoke_owner_body = post_acl_http(co_admin, nil, "revoke", folder.id, {
                subject_id = owner,
                subject_type = "user",
            })
            test.eq(revoke_owner_status, 400)
            test.is_false(revoke_owner_body.success)
            test.contains(tostring(revoke_owner_body.error), "owner")

            -- Granting and revoking (group, <owner_id>) succeeds and leaves (user, <owner_id>) intact
            local grant_colliding_group_status, grant_colliding_group_body = post_acl_http(co_admin, nil, "grant", folder.id, {
                subject_id = owner,
                subject_type = "group",
                access_mask = 1,
            })
            test.eq(grant_colliding_group_status, 200, tostring(grant_colliding_group_body and grant_colliding_group_body.error))
            test.is_true(call_probe(group_member, "get", { id = folder.id }, { "workspace_test", owner }).ok)

            local revoke_colliding_group_status, revoke_colliding_group_body = post_acl_http(co_admin, nil, "revoke", folder.id, {
                subject_id = owner,
                subject_type = "group",
            })
            test.eq(revoke_colliding_group_status, 200, tostring(revoke_colliding_group_body and revoke_colliding_group_body.error))
            test.is_false(call_probe(group_member, "get", { id = folder.id }, { "workspace_test", owner }).ok)

            -- Granting and revoking (service, <owner_id>) also succeeds without colliding with (user, <owner_id>)
            local grant_colliding_svc_status, grant_colliding_svc_body = post_acl_http(co_admin, nil, "grant", folder.id, {
                subject_id = owner,
                subject_type = "service",
                access_mask = 1,
            })
            test.eq(grant_colliding_svc_status, 200, tostring(grant_colliding_svc_body and grant_colliding_svc_body.error))

            local revoke_colliding_svc_status, revoke_colliding_svc_body = post_acl_http(co_admin, nil, "revoke", folder.id, {
                subject_id = owner,
                subject_type = "service",
            })
            test.eq(revoke_colliding_svc_status, 200, tostring(revoke_colliding_svc_body and revoke_colliding_svc_body.error))

            -- Owner still retains full access to their own folder
            local owner_read = call_probe(owner, "get", { id = folder.id })
            test.is_true(owner_read.ok)
            test.eq(owner_read.entry.id, folder.id)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
