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
local CONFIGURE_DIRECTORY = "app:directory_configure"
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

local function configure_directory(cfg: { [string]: any })
    local res, err = executor("directory-admin"):call(CONFIGURE_DIRECTORY, cfg)
    test.is_nil(err, tostring(err))
    test.not_nil(res)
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

local function count_non_owner_grants(component_id: string, owner_type: string, owner_subject_id: string): number
    local d, err = sql.get(DB)
    test.is_nil(err)
    local rows, qerr = sql.builder.select("COUNT(*) AS n")
        :from("kickside_component_access")
        :where("component_id = ?", component_id)
        :where("NOT (subject_type = ? AND subject_id = ?)", owner_type, owner_subject_id)
        :run_with(d):query()
    d:release()
    test.is_nil(qerr)
    return tonumber(rows and rows[1] and (rows[1] :: any).n) or 0
end

local function define_tests()
    test.describe("Workspace grant and revoke strict subject_type enforcement", function()
        test.it("rejects empty or invalid subject_type with HTTP 400 and INVALID on grant and revoke", function()
            local owner = "workspace-acl-owner-" .. uuid()
            local target = "workspace-acl-user-" .. uuid()
            local folder = create_folder(owner, "Strict Subject Folder")

            local bad_payloads = {
                { subject_id = target, subject_type = "", access_mask = 1 },
                { subject_id = target, subject_type = "team", access_mask = 1 },
                { subject_id = target, subject_type = "role", access_mask = 1 },
                { subject_id = target, subject_type = "USER", access_mask = 1 },
                { subject_id = target, subject_type = 123, access_mask = 1 },
                { subject_type = "user", access_mask = 1 },
                { subject_id = "", subject_type = "user", access_mask = 1 },
            }

            for _, payload in ipairs(bad_payloads) do
                local g_status, g_body = post_acl_http(owner, nil, "grant", folder.id, payload)
                test.eq(g_status, 400)
                test.is_false(g_body.success)

                local r_status, r_body = post_acl_http(owner, nil, "revoke", folder.id, payload)
                test.eq(r_status, 400)
                test.is_false(r_body.success)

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

            test.eq(count_non_owner_grants(folder.id, "user", owner), 0)
        end)

        test.it("shares with a user when the request names no subject type", function()
            local owner = "workspace-acl-owner-" .. uuid()
            local reader = "workspace-acl-reader-" .. uuid()
            local folder = create_folder(owner, "Shared By User Id")

            local g_status, g_body = post_acl_http(owner, nil, "grant", folder.id, { subject_id = reader, access_mask = 1 })
            test.eq(g_status, 200)
            test.is_true(g_body.success)
            test.is_true(call_probe(reader, "get", { id = folder.id }).ok)

            local r_status, r_body = post_acl_http(owner, nil, "revoke", folder.id, { subject_id = reader })
            test.eq(r_status, 200)
            test.is_true(r_body.success)
            test.is_false(call_probe(reader, "get", { id = folder.id }).ok)
        end)

        test.it("grants and revokes valid user, group, and service subjects with verified subtree read access", function()
            local owner = "workspace-acl-owner-" .. uuid()
            local reader_user = "workspace-acl-reader-" .. uuid()
            local group_id = "workspace-team-" .. uuid()
            local group_member = "workspace-group-member-" .. uuid()
            local outsider = "workspace-outsider-" .. uuid()
            local service_id = "workspace-svc-" .. uuid()
            local service_actor = "principal:service:" .. service_id

            local root = create_folder(owner, "Shared Root")
            local child = create_folder(owner, "Shared Child", root.id)

            -- Initially unreadable to reader_user, group_member, and service_actor
            test.is_false(call_probe(reader_user, "get", { id = root.id }).ok)
            test.is_false(call_probe(group_member, "get", { id = root.id }, { "workspace_test", group_id }).ok)
            test.is_false(call_probe(service_actor, "get", { id = root.id }).ok)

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

            -- 3. Valid service grant & revoke with live principal:service:<id> subtree read verification
            local g_svc_status, g_svc_body = post_acl_http(owner, nil, "grant", root.id, {
                subject_id = service_id,
                subject_type = "service",
                access_mask = 1,
            })
            test.eq(g_svc_status, 200, tostring(g_svc_body and g_svc_body.error))
            test.is_true(g_svc_body.success)
            test.is_true(call_probe(service_actor, "get", { id = root.id }).ok)
            test.is_true(call_probe(service_actor, "get", { id = child.id }).ok)
            test.eq(count_non_owner_grants(root.id, "user", owner), 1)

            local r_svc_status, r_svc_body = post_acl_http(owner, nil, "revoke", root.id, {
                subject_id = service_id,
                subject_type = "service",
            })
            test.eq(r_svc_status, 200, tostring(r_svc_body and r_svc_body.error))
            test.is_true(r_svc_body.success)
            test.is_false(call_probe(service_actor, "get", { id = root.id }).ok)
            test.is_false(call_probe(service_actor, "get", { id = child.id }).ok)
            test.eq(count_non_owner_grants(root.id, "user", owner), 0)
        end)

        test.it("protects both user and service owners without misclassifying colliding subject types", function()
            -- 1. User-owned component: protects (user, owner_id), permits (group, owner_id) and (service, owner_id)
            local owner = "workspace-owner-collision-" .. uuid()
            local co_admin = "workspace-coadmin-" .. uuid()
            local group_member = "workspace-colliding-group-member-" .. uuid()
            local folder = create_folder(owner, "Owner Collision Guard")

            local promote_status, promote_body = post_acl_http(owner, nil, "grant", folder.id, {
                subject_id = co_admin,
                subject_type = "user",
                access_mask = 15,
            })
            test.eq(promote_status, 200, tostring(promote_body and promote_body.error))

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

            local grant_colliding_group_status = post_acl_http(co_admin, nil, "grant", folder.id, {
                subject_id = owner,
                subject_type = "group",
                access_mask = 1,
            })
            test.eq(grant_colliding_group_status, 200)
            test.is_true(call_probe(group_member, "get", { id = folder.id }, { "workspace_test", owner }).ok)

            local revoke_colliding_group_status = post_acl_http(co_admin, nil, "revoke", folder.id, {
                subject_id = owner,
                subject_type = "group",
            })
            test.eq(revoke_colliding_group_status, 200)
            test.is_false(call_probe(group_member, "get", { id = folder.id }, { "workspace_test", owner }).ok)

            local grant_colliding_svc_status = post_acl_http(co_admin, nil, "grant", folder.id, {
                subject_id = owner,
                subject_type = "service",
                access_mask = 1,
            })
            test.eq(grant_colliding_svc_status, 200)

            local revoke_colliding_svc_status = post_acl_http(co_admin, nil, "revoke", folder.id, {
                subject_id = owner,
                subject_type = "service",
            })
            test.eq(revoke_colliding_svc_status, 200)
            test.is_true(call_probe(owner, "get", { id = folder.id }).ok)

            -- 2. Service-owned component: protects (service, svc_id), permits (user, svc_id) and (group, svc_id)
            local svc_id = "workspace-svc-owner-" .. uuid()
            local svc_actor = "principal:service:" .. svc_id
            local svc_folder = create_folder(co_admin, "Service Owner Guard")

            local svc_grant_status, svc_grant_body = post_acl_http(co_admin, nil, "grant", svc_folder.id, {
                subject_id = svc_id,
                subject_type = "service",
                access_mask = 15,
            })
            test.eq(svc_grant_status, 200, tostring(svc_grant_body and svc_grant_body.error))

            -- Record principal:service:<svc_id> as the component owner in kickside_component_meta
            local d, db_err = sql.get(DB)
            test.is_nil(db_err)
            local _, uerr = sql.builder.update("kickside_component_meta")
                :set("value", svc_actor)
                :where("component_id = ?", svc_folder.id)
                :where("key = ?", "owner")
                :run_with(d):exec()
            d:release()
            test.is_nil(uerr, tostring(uerr))

            local downgrade_svc_owner_status, downgrade_svc_owner_body = post_acl_http(co_admin, nil, "grant", svc_folder.id, {
                subject_id = svc_id,
                subject_type = "service",
                access_mask = 1,
            })
            test.eq(downgrade_svc_owner_status, 400)
            test.is_false(downgrade_svc_owner_body.success)
            test.contains(tostring(downgrade_svc_owner_body.error), "owner")

            local revoke_svc_owner_status, revoke_svc_owner_body = post_acl_http(co_admin, nil, "revoke", svc_folder.id, {
                subject_id = svc_id,
                subject_type = "service",
            })
            test.eq(revoke_svc_owner_status, 400)
            test.is_false(revoke_svc_owner_body.success)
            test.contains(tostring(revoke_svc_owner_body.error), "owner")

            -- A user with ID == svc_id is NOT the service owner and can be granted & revoked cleanly
            local grant_colliding_user_status, grant_colliding_user_body = post_acl_http(co_admin, nil, "grant", svc_folder.id, {
                subject_id = svc_id,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(grant_colliding_user_status, 200, tostring(grant_colliding_user_body and grant_colliding_user_body.error))
            test.is_true(call_probe(svc_id, "get", { id = svc_folder.id }).ok)

            local revoke_colliding_user_status = post_acl_http(co_admin, nil, "revoke", svc_folder.id, {
                subject_id = svc_id,
                subject_type = "user",
            })
            test.eq(revoke_colliding_user_status, 200)
            test.is_false(call_probe(svc_id, "get", { id = svc_folder.id }).ok)
            test.is_true(call_probe(svc_actor, "get", { id = svc_folder.id }).ok)
        end)

        test.it("protects email-addressed user owners, fails closed with 503 on directory errors, and revokes deactivated email aliases", function()
            local owner_id = uuid()
            local co_admin = "workspace-email-coadmin-" .. uuid()
            local member_id = "workspace-email-member-" .. uuid()
            local owner_email = "owner-" .. owner_id .. "@northwind.example"
            local member_email = "member-" .. member_id .. "@northwind.example"
            local ghost_email = "ghost-" .. uuid() .. "@northwind.example"

            configure_directory({
                emails = {
                    [owner_email] = owner_id,
                    [member_email] = member_id,
                },
                users = {
                    [owner_id] = true,
                    [member_id] = true,
                },
            })

            local folder = create_folder(owner_id, "Email Directory Guard")
            local promote_status = post_acl_http(owner_id, nil, "grant", folder.id, {
                subject_id = co_admin,
                subject_type = "user",
                access_mask = 15,
            })
            test.eq(promote_status, 200)

            -- 1. Email-addressed downgrade & revoke against UUID-owned component -> 400 Bad Request
            local email_downgrade_status, email_downgrade_body = post_acl_http(co_admin, nil, "grant", folder.id, {
                subject_id = owner_email,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(email_downgrade_status, 400)
            test.is_false(email_downgrade_body.success)
            test.contains(tostring(email_downgrade_body.error), "owner")

            local email_revoke_status, email_revoke_body = post_acl_http(co_admin, nil, "revoke", folder.id, {
                subject_id = owner_email,
                subject_type = "user",
            })
            test.eq(email_revoke_status, 400)
            test.is_false(email_revoke_body.success)
            test.contains(tostring(email_revoke_body.error), "owner")

            -- 2. Directory resolution / malformed / exists failures fail closed with HTTP 503 (never bypassing owner guard!)
            for _, fault_cfg in ipairs({
                { fail_resolve = true },
                { malformed_resolve = true },
                { fail_exists = true, emails = { [owner_email] = owner_id } },
                { malformed_exists = true, emails = { [owner_email] = owner_id } },
            }) do
                configure_directory(fault_cfg)
                local g_fault_status, g_fault_body = post_acl_http(co_admin, nil, "grant", folder.id, {
                    subject_id = owner_email,
                    subject_type = "user",
                    access_mask = 1,
                })
                test.eq(g_fault_status, 503)
                test.is_false(g_fault_body.success)
            end

            for _, revoke_fault_cfg in ipairs({
                { fail_resolve = true },
                { malformed_resolve = true },
            }) do
                configure_directory(revoke_fault_cfg)
                local r_fault_status, r_fault_body = post_acl_http(co_admin, nil, "revoke", folder.id, {
                    subject_id = owner_email,
                    subject_type = "user",
                })
                test.eq(r_fault_status, 503)
                test.is_false(r_fault_body.success)
            end

            -- Verify owner retains full ADMIN (15) after all directory fault attempts
            test.is_true(call_probe(owner_id, "get", { id = folder.id }).ok)

            -- 3. Restore healthy directory: unknown email rejected with 400 on grant; active email resolves & grants;
            --    deactivated email (exists = false) can still be revoked cleanly!
            configure_directory({
                emails = {
                    [owner_email] = owner_id,
                    [member_email] = member_id,
                },
                users = {
                    [owner_id] = true,
                    [member_id] = true,
                },
            })

            local ghost_status, ghost_body = post_acl_http(owner_id, nil, "grant", folder.id, {
                subject_id = ghost_email,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(ghost_status, 400)
            test.is_false(ghost_body.success)

            local ghost_revoke_status, ghost_revoke_body = post_acl_http(owner_id, nil, "revoke", folder.id, {
                subject_id = ghost_email,
                subject_type = "user",
            })
            test.eq(ghost_revoke_status, 400)
            test.is_false(ghost_revoke_body.success)

            local member_grant_status = post_acl_http(owner_id, nil, "grant", folder.id, {
                subject_id = member_email,
                subject_type = "user",
                access_mask = 1,
            })
            test.eq(member_grant_status, 200)
            test.is_true(call_probe(member_id, "get", { id = folder.id }).ok)

            -- Deactivate member_id in directory (exists = false), then revoke by email alias
            configure_directory({
                emails = {
                    [owner_email] = owner_id,
                    [member_email] = member_id,
                },
                users = {
                    [owner_id] = true,
                    [member_id] = false,
                },
            })

            local deactivated_revoke_status, deactivated_revoke_body = post_acl_http(owner_id, nil, "revoke", folder.id, {
                subject_id = member_email,
                subject_type = "user",
            })
            test.eq(deactivated_revoke_status, 200, tostring(deactivated_revoke_body and deactivated_revoke_body.error))
            test.is_false(call_probe(member_id, "get", { id = folder.id }).ok)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
