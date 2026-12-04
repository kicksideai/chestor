// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { z } from 'zod'
import { credentialKind, endpoint, profile, usage, nativeError } from './wire.ts'
export { credentialKind, endpoint, profile, usage, nativeError } from './wire.ts'

const strings = z.array(z.string())
const values = z.record(z.unknown())
export const driverOption = z.object({ name: z.string(), label: z.string(), description: z.string(), section: z.string(), group: z.string(), order: z.number(), type: z.string(), values: z.array(z.unknown()).optional(), schema: values.optional(), default: z.unknown().optional(), profiles: strings.optional() })
export const agentInfo = z.object({ id: z.string(), title: z.string(), icon: z.string(), credentials: z.array(credentialKind), endpoints: strings, capabilities: strings, unattended: values.optional(), options: z.array(driverOption) })
export const imageRunSettings = z.object({ memory: z.string(), cpus: z.string(), pids_limit: z.number().int(), gpus: z.string(), network: z.string(), extra_args: strings, allows: strings })
export const defaultImage = z.object({ ref: z.string(), label: z.string(), home: z.string(), dockerfile: z.string(), settings: imageRunSettings.optional() })
export const accountLimits = z.object({ label_bytes: z.number().int().positive(), secret_bytes: z.number().int().positive(), endpoint_url_bytes: z.number().int().positive(), endpoint_model_bytes: z.number().int().positive() })
export const catalog = z.object({ agents: z.array(agentInfo), default_image: defaultImage, can_images: z.boolean(), can_workspaces: z.boolean(), can_prune: z.boolean(), build_cache_retention: z.string(), settings_path: z.string().optional(), can_limits: z.boolean().optional(), can_accounts: z.boolean().optional(), account_limits: accountLimits.optional() })
// usable describes eligibility; cooldown_until separately controls readiness.
export const rateLimits = z.object({ windows: z.array(z.object({ window: z.string(), utilization: z.number().optional(), status: z.enum(['allowed', 'warning', 'rejected']), resets_at: z.number().int().optional() })), overage_status: z.string().optional(), overage_disabled_reason: z.string().optional(), is_using_overage: z.boolean().optional() })
export type Profile = z.infer<typeof profile>
export type ProfileInput = Omit<Profile, 'id' | 'owner_user_id' | 'owner' | 'writable' | 'deletable'>
export const account = z.object({
  id: z.string(), agent: z.string(), label: z.string(), credential_kind: z.string(), subscription: z.boolean(), enabled: z.boolean(), reconnect_required: z.boolean().optional(),
  rate_limits: rateLimits.optional(), endpoint: endpoint.optional(), owner_user_id: z.string(), owner: z.string(), mine: z.boolean(), usable: z.boolean(), unavailable_reason: z.string().optional(),
  writable: z.boolean(), deletable: z.boolean(), shareable: z.boolean().optional(), last_used_at: z.string(), cooldown_until: z.string(), last_error: z.string(), runs_day: z.number().int(), failures_day: z.number().int(),
})
const limitValue = z.union([z.string(), z.number().int()])
export const limit = z.object({
  key: z.string(), title: z.string(), category: z.string(), description: z.string(), unit: z.string(), order: z.number(),
  value_type: z.enum(['duration', 'int']), value: limitValue, default: limitValue, overridden: z.boolean(),
})
export type Limit = z.infer<typeof limit>
export const accountProvider = z.object({
  agent: z.string(), title: z.string(), icon: z.string().optional(), provider_id: z.string(), create_ui_id: z.string().optional(),
})
export type AccountProvider = z.infer<typeof accountProvider>
// Component metadata may contain an unrecognised image status.
export const image = z.object({ id: z.string(), ref: z.string(), label: z.string(), home: z.string(), status: z.string(), usable: z.boolean(), agents: strings, last_error: z.string(), owner_user_id: z.string(), owner: z.string(), writable: z.boolean(), deletable: z.boolean(), shareable: z.boolean() })
export const imageDetail = z.object({ image, build_log: z.string(), dockerfile: z.string().optional(), settings: imageRunSettings.optional() })
export const workspace = z.object({ conflicts: z.array(z.object({ id: z.string(), host_path: z.string() })).optional(), unavailable_reason: z.string().optional(), id: z.string(), name: z.string(), writable: z.boolean(), deletable: z.boolean(), shareable: z.boolean(), host_path: z.string().optional() })
export const runStatus = z.enum(['queued', 'running', 'succeeded', 'failed', 'cancelled'])
export const run = z.object({
  owner_user_id: z.string(), endpoint: endpoint.optional(), id: z.string(), agent: z.string(), account_id: z.string(), image_id: z.string(), workspace_id: z.string().optional(), options: values, unattended: z.boolean(), repo_url: z.string(), prompt: z.string(), status: runStatus, outcome: z.enum(['passed', 'failed']).optional(), outcome_reason: z.string().optional(), result: z.string(), error: z.string(), error_native: nativeError.optional(), usage, cancel_requested: z.boolean(), timeout_ms: z.number(), workflow: z.boolean(), created_at: z.string(), started_at: z.string(), finished_at: z.string(),
})
export const runSummary = run.pick({ id: true, agent: true, account_id: true, image_id: true, workspace_id: true, status: true, outcome: true, workflow: true, cancel_requested: true, created_at: true, started_at: true, finished_at: true }).extend({ prompt_summary: z.string(), usage: usage.optional() })
export const runEvent = z.object({ seq: z.number().int(), kind: z.enum(['assistant', 'reasoning', 'tool', 'tool_call', 'hook', 'tool_result', 'tool_error', 'system', 'error', 'log']), text: z.string(), created_at: z.string() })

export const runPage = z.object({ run, events: z.array(runEvent), more: z.boolean(), next_seq: z.number().int().nonnegative() })

export type AgentInfo = z.infer<typeof agentInfo>
export type Endpoint = z.infer<typeof endpoint>
export type Catalog = z.infer<typeof catalog>
export type Account = z.infer<typeof account>
export type ImageRunSettings = z.infer<typeof imageRunSettings>
export type ImageSettings = ImageRunSettings & { label: string; home: string }
export type Image = z.infer<typeof image>
export type ImageDetail = z.infer<typeof imageDetail>
export type Workspace = z.infer<typeof workspace>
export type DriverOption = z.infer<typeof driverOption>
export type RunStatus = z.infer<typeof runStatus>
export type Run = z.infer<typeof run>
export type RunEvent = z.infer<typeof runEvent>

export type RunSummary = z.infer<typeof runSummary>
