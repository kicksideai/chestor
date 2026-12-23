// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

/** One unit of work, as the journal's task tree carries it. */
export interface JournalTask {
  id: string
  title: string
  description?: string
  claim?: string
  status: string
  priority?: string
  parent_task_id?: string
  work_kind?: string
  sort_order?: number
  revision: number
  created_at: number
  updated_at: number
  assignee?: string
  agent_id?: string
  metadata?: Record<string, unknown>
  /** Branch reads only: the distilled summary of the subtree. */
  digest?: string
  /** Branch reads only: open tasks anywhere under this one. */
  open_count?: number
}

/** One fact as the journal stores it. */
export interface JournalEvent {
  id: string
  seq: number
  event_type: string
  title?: string
  body?: string
  ts: number
  actor_id?: string
  actor_type?: string
  task_id?: string
  span_id?: string
  tags?: string[]
  /** For a dependency change: the task it starts from, then the task it points to. */
  linked_task_ids?: string[]
  linked_file_paths?: string[]
  /** For a dependency change: `relation` names it, such as blocks or relates_to. */
  metadata?: Record<string, unknown>
  lifecycle?: string
  effective_state?: string
  supersedes_event_id?: string
  superseded_by_event_id?: string
  /** Recall reads only: semantic distance when the match was by meaning. */
  distance?: number
}

/** One artifact linked to the journal or a task. */
export interface JournalArtifact {
  id: string
  title?: string
  name?: string
  kind?: string
  artifact_type?: string
  ref?: string
  uri?: string
  path?: string
  task_id?: string
  created_at?: number
  metadata?: Record<string, unknown>
}

/** One identity's stretch of work: it opens at a first write and seals after inactivity. */
export interface WorkSpan {
  span_id: string
  agent_id?: string
  cursor_id?: string
  task_id?: string
  origin?: 'auto' | 'explicit'
  state: 'open' | 'sealed'
  started_at: number
  last_activity_at: number
  ended_at?: number
  last_seq?: number
  fact_count?: number
  working_on?: { text?: string; kind?: string; task_id?: string }
  last_fact?: { seq: number; event_id: string; title?: string; ts?: number; task_id?: string }
}

/** A live editing session on one task. */
export interface WorkLease {
  lease_id: string
  agent_id: string
  task_id: string
  task_title?: string
  task_status?: string
  capability: 'WRITE' | 'PLANNING'
  issued_at: number
  expires_at: number
  remaining_s: number
}

/** Started work that nobody holds an editing session on. */
export interface ResumableWork {
  task_id: string
  task_title?: string
  task_status: string
  task_updated_at?: number
}

export interface WorkControlState {
  now: number
  leases: WorkLease[]
  resumable: ResumableWork[]
  counts: { active: number; write: number; planning: number; resumable: number }
  limit: number
  has_more: boolean
}

/** One durable position an agent holds in the journal. */
export interface JournalCursor {
  cursor_id: string
  agent_id: string
  origin: 'auto' | 'explicit'
  state: string
  purpose?: string
  last_seen_seq: number
  created_at: number
  updated_at: number
  checkpoint?: { headline?: string }
  last_touch?: { seq: number; event_id: string; title?: string; ts?: number }
}

export interface JournalGraph {
  id: string
  title: string
  description?: string
  kind: string
  lifecycle?: string
  health?: string
  node_count: number
  edge_count: number
  revision?: number
  updated_at?: number
}

export interface GraphNode {
  id: string
  label: string
  kind: string
  summary?: string
  status?: string
  parent_id?: string
  child_count?: number
  metadata?: Record<string, unknown>
  attrs?: Record<string, unknown>
  revision?: number
  created_at?: number
  updated_at?: number
}

export interface GraphEdge {
  id: string
  from: string
  to: string
  kind: string
  label?: string
  metadata?: Record<string, unknown>
}

export interface GraphWindow {
  graph?: JournalGraph
  root_id?: string
  nodes: GraphNode[]
  edges: GraphEdge[]
  collapsed_node_count?: number
  collapsed_edge_count?: number
}

export interface FrontierTask {
  task_id: string
  path?: string
  position?: number
  why_now?: string
}

export interface FrontierView {
  actionable: FrontierTask[]
  excluded?: { behind_gate?: number; blocked_by?: number; folded?: number; leased?: number }
  has_more?: boolean
}

interface KeysetPage { limit?: number; has_more?: boolean }

export interface JournalSummaryState {
  digest?: string
  digest_updated_at?: number
  digest_source_seq?: number
  active_task_id?: string
}

/** The journal state read: counts, recent facts, summary, artifacts, graphs, agent positions, spans and editing sessions. */
export interface JournalState {
  journal_id: string
  stats?: {
    total?: number
    last_seq?: number
    last_ts?: number
    task_count?: number
    open_task_count?: number
    artifact_count?: number
  }
  journal_state?: JournalSummaryState
  events?: JournalEvent[]
  event_page?: KeysetPage & { next_before_seq?: number }
  artifacts?: JournalArtifact[]
  graphs?: JournalGraph[]
  cursors?: { items?: JournalCursor[] } & KeysetPage
  spans?: { items?: WorkSpan[] } & KeysetPage
  work_control?: WorkControlState
}

/** One task with its surroundings, from the branch read. */
export interface BranchView {
  task: JournalTask | null
  ancestors: JournalTask[]
  children: JournalTask[]
  facts: JournalEvent[]
  deps?: {
    outgoing: Array<{ from_task_id: string; to_task_id: string; kind: string }>
    incoming: Array<{ from_task_id: string; to_task_id: string; kind: string }>
  }
}

export interface HealthState {
  status?: 'ok' | 'degraded' | 'unknown'
  reasons?: string[]
}

export type HumanEntryKind = 'note' | 'decision' | 'milestone' | 'checkpoint' | 'blocker' | 'finding' | 'handoff'

export interface AppendEntryInput {
  event_type: HumanEntryKind
  title: string
  body?: string
  task_id?: string
  tags?: string[]
}

export interface CreateCheckpointInput {
  title: string
  body: string
  task_id?: string
  tags?: string[]
}

export interface UpdateDigestInput {
  digest: string
  source_seq?: number
}

export interface UpsertTaskInput {
  id?: string
  title: string
  description?: string
  parent_task_id?: string
  status?: string
  priority?: string
}

export type TransitionAction = 'start' | 'block' | 'unblock' | 'complete' | 'reopen' | 'cancel' | 'close' | 'fold'

export interface TransitionTaskInput {
  action: TransitionAction
  reason?: string
  result?: string
}
