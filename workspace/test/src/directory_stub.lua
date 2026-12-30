-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local store = require("store")

local STORE_ID = "app:directory_store"
local CONFIG_KEY = "config"

local function load_config(): { [string]: any }
    local s, err = store.get(STORE_ID)
    if err or not s then return {} end
    local raw = s:get(CONFIG_KEY)
    s:release()
    if raw == nil then return {} end
    local decoded, derr = json.decode(tostring(raw))
    if derr or type(decoded) ~= "table" then return {} end
    return decoded :: { [string]: any }
end

local function configure(input: any): (any?, error?)
    local cfg = type(input) == "table" and input or {}
    local encoded, jerr = json.encode(cfg)
    if jerr then return nil, jerr end
    local s, serr = store.get(STORE_ID)
    if serr or not s then
        return nil, serr or errors.new({ kind = errors.UNAVAILABLE, message = "directory store unavailable" })
    end
    local _, werr = s:set(CONFIG_KEY, tostring(encoded), 0)
    s:release()
    if werr then return nil, werr end
    return { ok = true }, nil
end

local function resolve(input: any): (any?, error?)
    local cfg = load_config()
    if cfg.fail_resolve == true then
        return nil, errors.new({ kind = errors.INTERNAL, message = "directory backend down" })
    end
    if cfg.malformed_resolve == true then
        return { principals = { { type = "user", id = "" } } }, nil
    end
    local emails = type(cfg.emails) == "table" and cfg.emails or {}
    local out = {}
    local refs = type(input) == "table" and type((input :: any).refs) == "table" and (input :: any).refs or {}
    for _, ref in ipairs(refs) do
        local mapped = ref.type == "user" and type(emails[ref.id]) == "string" and emails[ref.id] or nil
        out[#out + 1] = {
            type = ref.type,
            id = mapped or ref.id,
            label = "Workspace Test User",
            sublabel = ref.id,
        }
    end
    return { principals = out }, nil
end

local function exists(input: any): (any?, error?)
    local cfg = load_config()
    if cfg.fail_exists == true then
        return nil, errors.new({ kind = errors.INTERNAL, message = "directory existence backend down" })
    end
    if cfg.malformed_exists == true then
        return { exists = "unknown" }, nil
    end
    local users = type(cfg.users) == "table" and cfg.users or {}
    local id = type(input) == "table" and tostring((input :: any).id or "") or ""
    return { exists = users[id] == true }, nil
end

local function groups(input: any): (any?, error?)
    local cfg = load_config()
    local users = type(cfg.users) == "table" and cfg.users or {}
    local id = type(input) == "table" and tostring((input :: any).id or "") or ""
    return { active = users[id] == true, groups = {} }, nil
end

return {
    configure = configure,
    resolve = resolve,
    exists = exists,
    groups = groups,
}
