// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

import { api } from '@wippy-fe/proxy'
import { isGone, JournalGoneError } from './gone'
import type {
  AppendEntryInput, BranchView, CreateCheckpointInput, FrontierView, GraphWindow, HealthState,
  JournalEvent, JournalGraph, JournalState, JournalTask, TransitionTaskInput, UpdateDigestInput,
  UpsertTaskInput,
} from './types'

function query(values: Record<string, string | number | undefined>): string {
  const p = new URLSearchParams()
  for (const [key, value] of Object.entries(values)) if (value !== undefined && value !== '') p.set(key, String(value))
  const encoded = p.toString()
  return encoded ? `?${encoded}` : ''
}

/** A readable failure; a journal that is gone is reported as such so no caller keeps asking for it. */
function failure(err: unknown, fallback: string): Error {
  return isGone(err) ? new JournalGoneError() : new Error(errorMessage(err, fallback))
}

function errorMessage(err: unknown, fallback: string): string {
  const value = err as { response?: { data?: { error?: unknown } }; data?: { error?: unknown }; message?: unknown }
  const server = value?.response?.data?.error ?? value?.data?.error
  if (typeof server === 'string' && server) return server
  if (typeof value?.message === 'string' && value.message && !/status code|request failed/i.test(value.message)) return value.message
  return fallback
}

/** The newest facts the page reads; the server's own ceiling for one state read. */
export const RECENT_FACTS = 200

export class JournalApi {
  constructor(private readonly journalId: string) {}

  private base() { return `/api/v1/workspace/journals/${encodeURIComponent(this.journalId)}` }

  /** Counts, executive summary, newest facts, artifacts, graphs, agent positions, spans and live editing sessions. */
  async state(): Promise<JournalState> {
    try {
      const suffix = query({
        limit: RECENT_FACTS,
        cursor_limit: 200,
        span_limit: 200,
        task_limit: 1,
        graph_limit: 25,
        artifact_limit: 25,
      })
      const { data } = await api.get(`${this.base()}${suffix}`)
      if (!data.success) throw new Error(data.error || 'failed to read the journal')
      return data.journal
    } catch (err) { throw failure(err, 'Couldn’t read this journal.') }
  }

  /**
   * The whole task tree, flattened. The state read carries one page of tasks,
   * so counts and searches are taken over the tree read instead.
   */
  async tasks(limit = 5000, depth = 6): Promise<{ tasks: JournalTask[]; bounded: boolean }> {
    try {
      const { data } = await api.get(`${this.base()}/tree${query({ depth, limit })}`)
      if (!data.success) throw new Error(data.error || 'failed to read the task tree')
      const flat: JournalTask[] = []
      const walk = (rows: Array<JournalTask & { children?: JournalTask[] }>, parent?: string) => {
        for (const row of rows || []) {
          const { children, ...task } = row
          flat.push({ ...task, parent_task_id: task.parent_task_id || parent })
          if (children?.length) walk(children as Array<JournalTask & { children?: JournalTask[] }>, task.id)
        }
      }
      walk(data.tree?.children || [])
      return { tasks: flat, bounded: flat.length >= limit }
    } catch (err) { throw failure(err, 'Couldn’t read this journal’s work.') }
  }

  /** Paginated chronological entries for loading earlier timeline history. */
  async events(opts: { limit?: number; beforeSeq?: number } = {}): Promise<{ events: JournalEvent[]; hasMore: boolean; nextBeforeSeq?: number }> {
    try {
      const { data } = await api.get(`${this.base()}/events${query({ limit: opts.limit ?? 60, before_seq: opts.beforeSeq })}`)
      if (!data.success) throw new Error(data.error || 'failed to read entries')
      const page = data.page || data
      return {
        events: page.events || [],
        hasMore: page.has_more === true,
        nextBeforeSeq: page.next_before_seq,
      }
    } catch (err) { throw failure(err, 'Couldn’t load earlier entries.') }
  }

  /** Actionable next tasks ready to pick up. */
  async frontier(limit = 25): Promise<FrontierView> {
    try {
      const { data } = await api.get(`${this.base()}/frontier${query({ limit })}`)
      if (!data.success) return { actionable: [] }
      return data.frontier || { actionable: [] }
    } catch (err) {
      if (isGone(err)) throw new JournalGoneError()
      return { actionable: [] }
    }
  }

  /** One task with its parents, children, dependencies and the facts recorded on it. */
  async branch(taskId: string, factLimit = 100): Promise<BranchView> {
    try {
      const { data } = await api.get(`${this.base()}/branch${query({ task_id: taskId, fact_limit: factLimit })}`)
      if (!data.success) throw new Error(data.error || 'failed to read the task')
      return data.branch
    } catch (err) { throw failure(err, 'Couldn’t open this task.') }
  }

  async event(eventId: string): Promise<JournalEvent> {
    try {
      const { data } = await api.get(`${this.base()}/events/${encodeURIComponent(eventId)}`)
      if (!data.success) throw new Error(data.error || 'failed to read the fact')
      return data.event
    } catch (err) { throw failure(err, 'Couldn’t open this fact.') }
  }

  /** Available knowledge & decision graphs on this journal. */
  async graphs(limit = 50): Promise<JournalGraph[]> {
    try {
      const { data } = await api.get(`${this.base()}/graphs${query({ limit })}`)
      if (!data.success) throw new Error(data.error || 'failed to load graphs')
      return data.graphs || []
    } catch (err) { throw failure(err, 'Couldn’t load the relationship map.') }
  }

  /** Focused window of one graph for readable card-based exploration. */
  async graphWindow(graphId: string, nodeId?: string): Promise<GraphWindow> {
    try {
      const suffix = query({ mode: 'window', node_id: nodeId, levels: 2, limit: 60, edge_limit: 160 })
      const { data } = await api.get(`${this.base()}/graphs/${encodeURIComponent(graphId)}${suffix}`)
      if (!data.success) throw new Error(data.error || 'failed to load graph')
      return data.result || { nodes: [], edges: [] }
    } catch (err) { throw failure(err, 'Couldn’t load the relationship map.') }
  }

  /** Facts across the whole journal that match by text or, when available, by meaning. */
  async recall(text: string, limit = 30): Promise<JournalEvent[]> {
    try {
      const { data } = await api.post(`${this.base()}/search`, { query: text, limit })
      if (!data.success) throw new Error(data.error || 'search failed')
      return data.events || []
    } catch (err) { throw failure(err, 'Couldn’t search this journal.') }
  }

  /** Exact full-text search across the journal. */
  async searchText(text: string, limit = 30): Promise<JournalEvent[]> {
    try {
      const { data } = await api.post(`${this.base()}/search_text`, { query: text, limit })
      if (!data.success) throw new Error(data.error || 'search failed')
      return data.events || []
    } catch (err) { throw failure(err, 'Couldn’t search this journal.') }
  }

  async health(): Promise<HealthState> {
    try {
      const { data } = await api.get(`${this.base()}/health`)
      return data.success ? (data.health || {}) : { status: 'unknown' }
    } catch (err) {
      if (isGone(err)) throw new JournalGoneError()
      return { status: 'unknown' }
    }
  }

  // ── Human Write Mutations ───────────────────────────────────────────────

  async appendEntry(input: AppendEntryInput): Promise<{ event_id?: string }> {
    try {
      const { data } = await api.post(`${this.base()}/events`, input)
      if (!data.success) throw new Error(data.error || 'failed to save entry')
      return data.journal || data
    } catch (err) { throw failure(err, 'Couldn’t save this entry.') }
  }

  async createCheckpoint(input: CreateCheckpointInput): Promise<{ event_id?: string }> {
    try {
      const { data } = await api.post(`${this.base()}/checkpoints`, input)
      if (!data.success) throw new Error(data.error || 'failed to save checkpoint')
      return data.result || data
    } catch (err) { throw failure(err, 'Couldn’t save this checkpoint.') }
  }

  async updateDigest(input: UpdateDigestInput): Promise<void> {
    try {
      const { data } = await api.put(`${this.base()}/digest`, input)
      if (!data.success) throw new Error(data.error || 'failed to update summary')
    } catch (err) { throw failure(err, 'Couldn’t update the summary.') }
  }

  async upsertTask(input: UpsertTaskInput): Promise<{ task_id?: string }> {
    try {
      const { data } = await api.post(`${this.base()}/tasks`, input)
      if (!data.success) throw new Error(data.error || 'failed to save task')
      return data.journal || data
    } catch (err) { throw failure(err, 'Couldn’t save this task.') }
  }

  async transitionTask(taskId: string, input: TransitionTaskInput): Promise<void> {
    try {
      const { data } = await api.post(`${this.base()}/tasks/${encodeURIComponent(taskId)}/transition`, input)
      if (!data.success) throw new Error(data.error || 'failed to update task status')
    } catch (err) { throw failure(err, 'Couldn’t update task status.') }
  }

  async focusTask(taskId: string): Promise<void> {
    try {
      const { data } = await api.post(`${this.base()}/focus`, { task_id: taskId })
      if (!data.success) throw new Error(data.error || 'failed to focus task')
    } catch (err) { throw failure(err, 'Couldn’t focus this task.') }
  }
}
