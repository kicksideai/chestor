// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { ComputedRef } from 'vue'
import { on } from '@wippy-fe/proxy'
import { JournalApi } from './api'
import { agentTaskId, groupByLiveness, mergeAgents } from './agents'
import { changeDays, freshCount, inProgress, matchTasks, needsYou } from './attention'
import type { ItemRef } from './attention'
import { isMeaningful } from './facts'
import { dormantPrograms } from './staleness'
import { isGone, JournalGoneError } from './gone'
import type {
  AppendEntryInput, BranchView, FrontierView, GraphWindow, HealthState, JournalArtifact,
  JournalCursor, JournalEvent, JournalGraph, JournalSummaryState, JournalTask, TransitionAction,
  UpsertTaskInput, WorkControlState, WorkSpan,
} from './types'

const EMPTY_CONTROL: WorkControlState = {
  now: 0, leases: [], resumable: [], counts: { active: 0, write: 0, planning: 0, resumable: 0 }, limit: 100, has_more: false,
}

/** The newest fact this browser has shown for one journal. */
function seenKey(journalId: string) { return `chestor.journal.seen:${journalId}` }

function readSeen(journalId: string): number | null {
  try {
    const value = Number(localStorage.getItem(seenKey(journalId)))
    return Number.isFinite(value) && value > 0 ? value : null
  } catch { return null }
}

function writeSeen(journalId: string, seq: number) {
  try { if (seq > 0) localStorage.setItem(seenKey(journalId), String(seq)) } catch { /* Private windows keep no visit marker. */ }
}

export type Detail =
  | { kind: 'task'; branch: BranchView }
  | { kind: 'fact'; event: JournalEvent }

function message(cause: unknown, fallback: string): string {
  return cause instanceof Error ? cause.message : fallback
}

export function useJournal(entryId: ComputedRef<string>, canEdit: ComputedRef<boolean>) {
  const client = computed(() => new JournalApi(entryId.value))

  const tasks = shallowRef<JournalTask[]>([])
  const tasksBounded = ref(false)
  const events = shallowRef<JournalEvent[]>([])
  const eventsHasMore = ref(false)
  const nextBeforeSeq = ref<number | undefined>(undefined)
  const loadingMoreEvents = ref(false)
  const summaryState = shallowRef<JournalSummaryState>({})
  const artifacts = shallowRef<JournalArtifact[]>([])
  const stats = ref<{ total: number; lastSeq: number; lastTs: number; openTasks: number; artifactCount: number }>({
    total: 0, lastSeq: 0, lastTs: 0, openTasks: 0, artifactCount: 0,
  })
  const frontier = shallowRef<FrontierView>({ actionable: [] })
  const graphs = shallowRef<JournalGraph[]>([])
  const activeGraphId = ref('')
  const graphWindow = shallowRef<GraphWindow | null>(null)
  const graphLoading = ref(false)
  const graphError = ref('')

  const control = shallowRef<WorkControlState>(EMPTY_CONTROL)
  const cursors = shallowRef<JournalCursor[]>([])
  const spans = shallowRef<WorkSpan[]>([])
  const health = ref<HealthState>({ status: 'unknown' })
  const loading = ref(true)
  const loaded = ref(false)
  const error = ref('')
  const gone = ref(false)
  const saving = ref(false)
  const seenSeq = ref<number | null>(null)
  const clock = ref(Math.floor(Date.now() / 1000))

  const query = ref('')
  const searchMode = ref<'semantic' | 'text'>('semantic')
  const matchedFacts = shallowRef<JournalEvent[]>([])
  const searching = ref(false)
  const searchError = ref('')

  const selected = ref<ItemRef | null>(null)
  const trail = ref<ItemRef[]>([])
  const detail = shallowRef<Detail | null>(null)
  const detailLoading = ref(false)
  const detailError = ref('')

  let searchTimer: ReturnType<typeof setTimeout> | undefined
  let clockTimer: ReturnType<typeof setInterval> | undefined
  let refreshTimer: ReturnType<typeof setInterval> | undefined
  let searchGeneration = 0
  let detailGeneration = 0
  let readGeneration = 0
  let graphGeneration = 0

  const needs = computed(() => needsYou(tasks.value, events.value, control.value, clock.value))
  const taskById = computed(() => new Map(tasks.value.map(task => [task.id, task])))
  function taskTitle(id?: string): string { return id ? taskById.value.get(id)?.title || '' : '' }
  const working = computed(() => inProgress(control.value, needs.value, taskTitle))
  const days = computed(() => changeDays(events.value, seenSeq.value, clock.value))
  const fresh = computed(() => freshCount(days.value))
  const agentRows = computed(() => mergeAgents(cursors.value, spans.value, clock.value))
  const agents = computed(() => groupByLiveness(agentRows.value))
  const agentTasks = computed(() => {
    const factTasks = new Map(events.value.map(event => [event.id, event.task_id]))
    return new Map(agentRows.value.map(row => [row.id, agentTaskId(row, factTasks)]))
  })
  const quiet = computed(() => dormantPrograms(tasks.value, clock.value))
  const matchedTasks = computed(() => matchTasks(tasks.value, query.value))

  const digest = computed(() => (summaryState.value.digest || '').trim())
  const digestUpdatedAt = computed(() => summaryState.value.digest_updated_at || 0)
  const digestLag = computed(() => {
    const src = summaryState.value.digest_source_seq || 0
    return src > 0 && stats.value.lastSeq > src ? stats.value.lastSeq - src : 0
  })

  async function read(generation: number) {
    const [state, tree, status, frontierData] = await Promise.all([
      client.value.state(),
      client.value.tasks(),
      client.value.health(),
      client.value.frontier(25),
    ])
    if (generation !== readGeneration) return
    tasks.value = tree.tasks
    tasksBounded.value = tree.bounded
    events.value = state.events || []
    eventsHasMore.value = state.event_page?.has_more === true
    nextBeforeSeq.value = state.event_page?.next_before_seq
    summaryState.value = state.journal_state || {}
    artifacts.value = state.artifacts || []
    if (state.graphs?.length) {
      graphs.value = state.graphs
      if (!activeGraphId.value) {
        const preferred = state.graphs.find(g => g.kind === 'current-work')
          || state.graphs.find(g => g.id !== 'map')
          || state.graphs[0]
        activeGraphId.value = preferred?.id || ''
      }
    }
    stats.value = {
      total: state.stats?.total || (state.events || []).length,
      lastSeq: state.stats?.last_seq || 0,
      lastTs: state.stats?.last_ts || 0,
      openTasks: state.stats?.open_task_count ?? tree.tasks.filter(t => !['done', 'closed', 'completed', 'cancelled', 'canceled', 'abandoned'].includes(t.status)).length,
      artifactCount: state.stats?.artifact_count ?? (state.artifacts || []).length,
    }
    frontier.value = frontierData || { actionable: [] }
    control.value = state.work_control || EMPTY_CONTROL
    cursors.value = state.cursors?.items || []
    spans.value = state.spans?.items || []
    health.value = status
    if (!loaded.value) seenSeq.value = readSeen(entryId.value)
    writeSeen(entryId.value, state.stats?.last_seq || 0)
    loaded.value = true
  }

  async function load() {
    const generation = ++readGeneration
    if (!entryId.value) {
      error.value = 'Journal entry id is required.'
      loading.value = false
      return
    }
    loading.value = true
    try {
      await read(generation)
      if (generation === readGeneration) error.value = ''
    } catch (cause) {
      if (generation === readGeneration) {
        if (isGone(cause)) markGone()
        else error.value = message(cause, 'Couldn’t read this journal.')
      }
    } finally {
      if (generation === readGeneration) loading.value = false
    }
  }

  /** A live update keeps the last good view when a read fails; the next signal retries. */
  async function refresh() {
    if (gone.value || !entryId.value || loading.value) return
    const generation = ++readGeneration
    try {
      await read(generation)
      if (generation === readGeneration && selected.value?.kind === 'task') await openDetail(selected.value, true)
    } catch (cause) {
      if (isGone(cause)) markGone()
    }
  }

  function markGone() {
    gone.value = true
    error.value = new JournalGoneError().message
    if (refreshTimer) { clearInterval(refreshTimer); refreshTimer = undefined }
  }

  async function loadMoreEvents() {
    if (loadingMoreEvents.value || !eventsHasMore.value) return
    const cursorSeq = nextBeforeSeq.value ?? events.value[events.value.length - 1]?.seq
    if (!cursorSeq) return
    loadingMoreEvents.value = true
    try {
      const page = await client.value.events({ limit: 60, beforeSeq: cursorSeq })
      const seen = new Set(events.value.map(e => e.id))
      const appended = page.events.filter(e => !seen.has(e.id))
      events.value = [...events.value, ...appended]
      eventsHasMore.value = page.hasMore
      nextBeforeSeq.value = page.nextBeforeSeq
    } catch (cause) {
      if (isGone(cause)) markGone()
      else error.value = message(cause, 'Couldn’t load earlier entries.')
    } finally {
      loadingMoreEvents.value = false
    }
  }

  async function loadGraphWindow(graphId?: string, nodeId?: string) {
    const generation = ++graphGeneration
    graphError.value = ''
    if (!graphs.value.length) {
      graphLoading.value = true
      try {
        const list = await client.value.graphs()
        if (generation !== graphGeneration) return
        graphs.value = list
      } catch (cause) {
        if (generation === graphGeneration) {
          graphError.value = message(cause, 'Couldn’t load the relationship map.')
          graphWindow.value = null
          graphLoading.value = false
        }
        return
      }
    }
    const targetId = graphId || activeGraphId.value
      || graphs.value.find(g => g.kind === 'current-work')?.id
      || graphs.value.find(g => g.id !== 'map')?.id
      || graphs.value[0]?.id
      || ''
    if (!targetId) {
      graphWindow.value = { nodes: [], edges: [] }
      graphLoading.value = false
      return
    }
    activeGraphId.value = targetId
    graphLoading.value = true
    graphError.value = ''
    try {
      const result = await client.value.graphWindow(targetId, nodeId)
      if (generation !== graphGeneration) return
      graphWindow.value = result
    } catch (cause) {
      if (generation === graphGeneration) graphError.value = message(cause, 'Couldn’t load the relationship map.')
    } finally {
      if (generation === graphGeneration) graphLoading.value = false
    }
  }

  let shownFacts: JournalEvent[] = []
  function knownFact(id: string): JournalEvent | undefined {
    return shownFacts.find(event => event.id === id)
  }
  function holdShownFacts() {
    shownFacts = [...events.value, ...matchedFacts.value, ...(detail.value?.kind === 'task' ? detail.value.branch.facts : [])]
  }

  async function openDetail(target: ItemRef, quietly = false) {
    const generation = ++detailGeneration
    if (!quietly) { detailLoading.value = true; detailError.value = '' }
    try {
      let value: Detail
      if (target.kind === 'task') {
        value = { kind: 'task', branch: await client.value.branch(target.id) }
      } else {
        const local = knownFact(target.id)
        const event = local && local.body !== undefined ? local : await client.value.event(target.id)
        value = { kind: 'fact', event }
      }
      if (generation !== detailGeneration) return
      detail.value = value
      detailError.value = ''
    } catch (cause) {
      if (generation === detailGeneration && !quietly) detailError.value = message(cause, 'Couldn’t open this item.')
    } finally {
      if (generation === detailGeneration) detailLoading.value = false
    }
  }

  function open(target: ItemRef, follow = false) {
    trail.value = follow && selected.value ? [...trail.value, selected.value] : []
    holdShownFacts()
    selected.value = target
    detail.value = null
    void openDetail(target)
  }

  function back() {
    const previous = trail.value[trail.value.length - 1]
    if (!previous) return
    trail.value = trail.value.slice(0, -1)
    holdShownFacts()
    selected.value = previous
    detail.value = null
    void openDetail(previous)
  }

  function close() {
    detailGeneration++
    trail.value = []
    selected.value = null
    detail.value = null
    detailError.value = ''
    detailLoading.value = false
  }

  async function search() {
    const text = query.value.trim()
    const generation = ++searchGeneration
    if (!text) { matchedFacts.value = []; searching.value = false; searchError.value = ''; return }
    searching.value = true
    try {
      const found = searchMode.value === 'text'
        ? await client.value.searchText(text)
        : await client.value.recall(text)
      if (generation !== searchGeneration) return
      matchedFacts.value = found.filter(isMeaningful)
      searchError.value = ''
    } catch (cause) {
      if (generation === searchGeneration) { matchedFacts.value = []; searchError.value = message(cause, 'Search failed.') }
    } finally {
      if (generation === searchGeneration) searching.value = false
    }
  }

  // ── Human Write Actions (Strictly guarded by `canEdit`) ─────────────────

  async function publishEntry(input: AppendEntryInput): Promise<void> {
    if (!canEdit.value) throw new Error('This journal is read-only.')
    saving.value = true
    try {
      if (input.event_type === 'checkpoint') {
        await client.value.createCheckpoint({
          title: input.title,
          body: input.body?.trim() || input.title,
          task_id: input.task_id,
          tags: input.tags,
        })
      } else {
        await client.value.appendEntry(input)
      }
      await refresh()
    } finally {
      saving.value = false
    }
  }

  async function saveDigest(body: string): Promise<void> {
    if (!canEdit.value) throw new Error('This journal is read-only.')
    saving.value = true
    try {
      await client.value.updateDigest({ digest: body, source_seq: stats.value.lastSeq || undefined })
      await refresh()
    } finally {
      saving.value = false
    }
  }

  async function createTask(input: UpsertTaskInput): Promise<string | undefined> {
    if (!canEdit.value) throw new Error('This journal is read-only.')
    saving.value = true
    try {
      const res = await client.value.upsertTask(input)
      await refresh()
      return res.task_id
    } finally {
      saving.value = false
    }
  }

  async function transitionTask(taskId: string, action: TransitionAction, reason?: string): Promise<void> {
    if (!canEdit.value) throw new Error('This journal is read-only.')
    saving.value = true
    try {
      await client.value.transitionTask(taskId, { action, reason })
      await refresh()
    } finally {
      saving.value = false
    }
  }

  async function focusTask(taskId: string): Promise<void> {
    if (!canEdit.value) throw new Error('This journal is read-only.')
    saving.value = true
    try {
      await client.value.focusTask(taskId)
      await refresh()
    } finally {
      saving.value = false
    }
  }

  watch(query, () => {
    searchGeneration++
    clearTimeout(searchTimer)
    searchTimer = setTimeout(search, 300)
  })
  watch(searchMode, () => {
    if (query.value.trim()) void search()
  })
  watch(entryId, () => {
    loaded.value = false
    gone.value = false
    tasks.value = []
    events.value = []
    summaryState.value = {}
    artifacts.value = []
    graphs.value = []
    activeGraphId.value = ''
    graphWindow.value = null
    graphError.value = ''
    frontier.value = { actionable: [] }
    control.value = EMPTY_CONTROL
    spans.value = []
    cursors.value = []
    matchedFacts.value = []
    shownFacts = []
    searchGeneration++
    graphGeneration++
    query.value = ''
    searchError.value = ''
    searching.value = false
    close()
    void load()
  })

  onMounted(() => {
    watch(entryId, (id, _, onCleanup) => {
      if (!id) return
      const offState = on(`kickside.thread.${id}.projection.chestor.journal:state`, () => { void refresh() })
      const offGraph = on(`kickside.thread.${id}.projection.chestor.journal:graph_state`, () => {
        if (graphWindow.value && activeGraphId.value) void loadGraphWindow(activeGraphId.value)
      })
      onCleanup(() => { offState(); offGraph() })
    }, { immediate: true })
    refreshTimer = setInterval(refresh, 15000)
    clockTimer = setInterval(() => { clock.value = Math.floor(Date.now() / 1000) }, 30000)
  })
  onBeforeUnmount(() => {
    clearTimeout(searchTimer)
    if (refreshTimer) clearInterval(refreshTimer)
    if (clockTimer) clearInterval(clockTimer)
    readGeneration++
    searchGeneration++
    detailGeneration++
    graphGeneration++
  })

  return {
    tasks, tasksBounded, events, eventsHasMore, loadingMoreEvents, summaryState, digest, digestUpdatedAt, digestLag,
    artifacts, stats, frontier, graphs, activeGraphId, graphWindow, graphLoading, graphError,
    control, spans, health, loading, loaded, error, gone, saving, clock, seenSeq,
    needs, working, days, fresh, agents, agentTasks, quiet, taskById, taskTitle,
    query, searchMode, matchedTasks, matchedFacts, searching, searchError,
    selected, trail, detail, detailLoading, detailError,
    load, refresh, loadMoreEvents, loadGraphWindow, open, back, close,
    publishEntry, saveDigest, createTask, transitionTask, focusTask,
  }
}
