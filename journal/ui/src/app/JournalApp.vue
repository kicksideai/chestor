<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useHostVisibilityRefresh, useProps } from '@wippy-fe/webcomponent-vue'
import Message from 'primevue/message'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import BriefView from './BriefView.vue'
import DigestModal from './DigestModal.vue'
import EntryComposerModal from './EntryComposerModal.vue'
import EntryReaderDrawer from './EntryReaderDrawer.vue'
import GlobalSearchModal from './GlobalSearchModal.vue'
import GraphView from './GraphView.vue'
import PreviewCard from './PreviewCard.vue'
import TasksView from './TasksView.vue'
import TimelineView from './TimelineView.vue'
import { agentIdentity } from './agents'
import { compactCount, remainingDuration } from './format'
import { useJournal } from './useJournal'
import type { AppendEntryInput, HumanEntryKind, TransitionAction, UpsertTaskInput } from './types'

interface Props { entryId?: string; mode?: string; readOnly?: boolean }
type ViewTab = 'brief' | 'timeline' | 'tasks' | 'graph'

const props = useProps<Props>()
const entryId = computed(() => props.value?.entryId || '')
const isPreview = computed(() => (props.value?.mode || 'preview') === 'preview')
const canEdit = computed(() => !props.value?.readOnly)

const view = ref<ViewTab>('brief')
const previewExpanded = ref(false)
const timelineInitialKind = ref<string | undefined>(undefined)
const tasksInitialStatus = ref<string | undefined>(undefined)
const selectedTaskId = ref('')
const activityOpen = ref(false)
const searchOpen = ref(false)
const digestModalOpen = ref(false)
const composer = ref<{ open: boolean; kind: HumanEntryKind; taskId?: string }>({ open: false, kind: 'note' })
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

const journal = useJournal(entryId, canEdit)
const {
  tasks, tasksBounded, events, eventsHasMore, loadingMoreEvents, digest, digestUpdatedAt, digestLag,
  artifacts, stats, frontier, graphs, activeGraphId, graphWindow, graphLoading, graphError,
  control, health, loading, loaded, error, saving, clock, seenSeq,
  needs, days, fresh, agents, agentTasks, quiet, taskById, taskTitle,
  query, searchMode, matchedTasks, matchedFacts, searching, searchError,
  selected, detail, detailLoading, detailError,
  load, loadMoreEvents, loadGraphWindow, open, close,
  publishEntry, saveDigest, createTask, transitionTask, focusTask,
} = journal

useHostVisibilityRefresh(load)

const showPreviewCard = computed(() => isPreview.value && !previewExpanded.value)
const degraded = computed(() => health.value.status === 'degraded')
const healthStatus = computed(() => health.value.status === 'ok' ? 'ok' : health.value.status === 'degraded' ? 'degraded' : 'unknown')
const healthLabel = computed(() => healthStatus.value === 'ok' ? 'Healthy' : healthStatus.value === 'degraded' ? 'Behind' : 'Ready')

const activeContributors = computed(() => {
  const fromLeases = control.value.leases.map(l => ({
    id: `lease:${l.lease_id}`,
    name: agentIdentity(l.agent_id).label,
    initials: agentIdentity(l.agent_id).initials,
    role: l.capability === 'WRITE' ? 'Editing' : 'Planning',
    taskId: l.task_id,
    taskTitle: l.task_title || taskTitle(l.task_id) || l.task_id,
    remaining: remainingDuration(l.remaining_s),
  }))
  const seen = new Set(fromLeases.map(item => item.name))
  const fromSpans = agents.value.now
    .filter(a => a.working && !seen.has(a.label))
    .map(a => ({
      id: a.id,
      name: a.label,
      initials: a.initials,
      role: 'Active',
      taskId: agentTasks.value.get(a.id) || '',
      taskTitle: a.purpose,
      remaining: '',
    }))
  return [...fromLeases, ...fromSpans]
})

const selectedBranch = computed(() => detail.value?.kind === 'task' ? detail.value.branch : null)
const readerEvent = computed(() => selected.value?.kind === 'fact' && detail.value?.kind === 'fact' ? detail.value.event : null)
const readerOpen = computed(() => selected.value?.kind === 'fact')

function notify(msg: string) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2800)
}

function switchView(next: ViewTab, filter?: string) {
  view.value = next
  activityOpen.value = false
  if (next === 'timeline') timelineInitialKind.value = filter || 'all'
  if (next === 'tasks') {
    tasksInitialStatus.value = filter || 'all'
    const pick = selectedTaskId.value || tasks.value[0]?.id
    if (pick) selectTask(pick)
  }
  if (next === 'graph' && !graphWindow.value) {
    void loadGraphWindow()
  }
}

function openFullFromPreview(target: 'brief' | 'timeline' = 'brief') {
  previewExpanded.value = true
  switchView(target)
}

function openEntry(id: string) {
  searchOpen.value = false
  activityOpen.value = false
  open({ kind: 'fact', id })
}

function selectTask(id: string) {
  selectedTaskId.value = id
  open({ kind: 'task', id })
}

function openTask(id: string) {
  previewExpanded.value = true
  searchOpen.value = false
  activityOpen.value = false
  view.value = 'tasks'
  selectTask(id)
}

function openComposer(kind: HumanEntryKind = 'note', taskId?: string) {
  if (!canEdit.value) return
  close()
  composer.value = { open: true, kind, taskId }
}

async function handlePublishEntry(input: AppendEntryInput) {
  try {
    await publishEntry(input)
    composer.value.open = false
    notify('Entry published to journal')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not publish entry.'
  }
}

async function handleSaveDigest(body: string) {
  try {
    await saveDigest(body)
    digestModalOpen.value = false
    notify('Executive summary updated')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not update summary.'
  }
}

async function handleCreateTask(input: UpsertTaskInput) {
  try {
    const id = await createTask(input)
    if (id) selectTask(id)
    notify('Task created')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not create task.'
  }
}

async function handleTransitionTask(taskId: string, action: TransitionAction) {
  try {
    await transitionTask(taskId, action)
    notify(`Task updated (${action})`)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not update task.'
  }
}

async function handleFocusTask(taskId: string) {
  try {
    await focusTask(taskId)
    notify('Task set as current focus')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Could not focus task.'
  }
}

function copySeq(seq: number) {
  void navigator.clipboard?.writeText(`#${seq}`).catch(() => {})
  notify(`Copied #${seq.toLocaleString()}`)
}

function keydown(event: KeyboardEvent) {
  const target = event.composedPath()[0] as HTMLElement | undefined
  const inInput = Boolean(target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
    return
  }
  if (event.key === 'Escape') {
    searchOpen.value = false
    composer.value.open = false
    digestModalOpen.value = false
    activityOpen.value = false
    if (readerOpen.value) close()
    return
  }
  if (!inInput && event.key === '/') {
    event.preventDefault()
    searchOpen.value = true
  }
}

watch(entryId, () => {
  previewExpanded.value = false
  selectedTaskId.value = ''
})

onMounted(() => { window.addEventListener('keydown', keydown) })
onBeforeUnmount(() => {
  window.removeEventListener('keydown', keydown)
  clearTimeout(toastTimer)
})
</script>

<template>
  <div class="jr">
    <div v-if="!loaded && loading" class="kx-loading kx-loading-centered">
      <div class="kx-loading-inner"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />Opening the journal…</div>
    </div>

    <EmptyState
      v-else-if="!loaded"
      icon="tabler:alert-triangle"
      title="Journal is unavailable"
      :hint="error"
      cta="Try again"
      cta-icon="tabler:refresh"
      @cta="load"
    />

    <!-- Compact Embedded Card when mode="preview" -->
    <PreviewCard
      v-else-if="showPreviewCard"
      :digest="digest"
      :digest-updated-at="digestUpdatedAt"
      :health="health"
      :active-agents-count="activeContributors.length"
      :stats="stats"
      :tasks="tasks"
      :events="events"
      :task-title="taskTitle"
      :now="clock"
      :can-edit="canEdit"
      @open-full="openFullFromPreview"
      @open-entry="openEntry"
      @open-composer="k => openComposer(k)"
    />

    <!-- Full Human-First Journal Workspace -->
    <template v-else>
      <header class="jr-topbar">
        <div class="jr-topbar-inner">
          <div class="jr-brand">
            <span class="jr-brand-mark"><Icon icon="tabler:notebook" aria-hidden="true" /></span>
            <div class="jr-brand-text">
              <div class="jr-brand-row">
                <span class="jr-brand-title">Journal</span>
                <span :class="['jr-health', healthStatus]">{{ healthLabel }}</span>
              </div>
              <span class="jr-brand-sub jr-tnum">
                {{ compactCount(stats.total) }} entries · {{ compactCount(stats.openTasks) }} open tasks
              </span>
            </div>
          </div>

          <nav class="jr-nav-tabs" aria-label="Journal views">
            <button type="button" :class="['jr-nav-tab', { active: view === 'brief' }]" @click="switchView('brief')">
              <Icon icon="tabler:layout-dashboard" aria-hidden="true" />
              <span>Brief</span>
            </button>
            <button type="button" :class="['jr-nav-tab', { active: view === 'timeline' }]" @click="switchView('timeline')">
              <Icon icon="tabler:list-details" aria-hidden="true" />
              <span>Timeline</span>
              <span v-if="fresh > 0" class="jr-tab-count jr-tnum">{{ fresh }}</span>
            </button>
            <button type="button" :class="['jr-nav-tab', { active: view === 'tasks' }]" @click="switchView('tasks')">
              <Icon icon="tabler:git-branch" aria-hidden="true" />
              <span>Tasks</span>
              <span v-if="stats.openTasks" class="jr-tab-count jr-tnum">{{ compactCount(stats.openTasks) }}</span>
            </button>
            <button type="button" :class="['jr-nav-tab', { active: view === 'graph' }]" @click="switchView('graph')">
              <Icon icon="tabler:topology-star-3" aria-hidden="true" />
              <span>Graph</span>
            </button>
          </nav>

          <div class="jr-spacer" />

          <div class="jr-actions">
            <button type="button" class="jr-search-trigger" title="Search journal (⌘K)" @click="searchOpen = true">
              <Icon icon="tabler:search" aria-hidden="true" />
              <span class="jr-search-lbl">Search journal…</span>
              <span class="jr-kbd">⌘K</span>
            </button>

            <div class="jr-activity-wrap">
              <button
                type="button"
                class="jr-activity-pill"
                :aria-expanded="activityOpen"
                aria-label="Active contributors"
                @click="activityOpen = !activityOpen"
              >
                <span v-if="activeContributors.length" class="jr-pulse" aria-hidden="true" />
                <span class="jr-tnum">{{ activeContributors.length }}</span>
                <span class="jr-act-lbl">active</span>
                <Icon icon="tabler:chevron-down" style="width:14px;height:14px;" aria-hidden="true" />
              </button>

              <div v-if="activityOpen" class="jr-popover" role="dialog" aria-label="Active contributors">
                <div class="jr-popover-head">
                  <span>Active right now ({{ activeContributors.length }})</span>
                  <span style="font-size:11px;color:var(--p-text-muted-color);font-weight:500;">Live sessions</span>
                </div>
                <div v-if="!activeContributors.length" style="padding:14px;font-size:12.5px;color:var(--p-text-muted-color);">
                  No active editing sessions right now.
                </div>
                <button
                  v-for="item in activeContributors"
                  :key="item.id"
                  type="button"
                  class="jr-popover-row"
                  @click="item.taskId ? openTask(item.taskId) : (activityOpen = false)"
                >
                  <span class="jr-avatar">{{ item.initials }}</span>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <strong style="font-size:13px;">{{ item.name }}</strong>
                      <span v-if="item.remaining" class="jr-tnum" style="font-size:11px;color:var(--jr-milestone);font-weight:600;">{{ item.remaining }}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--p-text-muted-color);">{{ item.role }}</div>
                    <div style="font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;">{{ item.taskTitle }}</div>
                  </div>
                </button>
              </div>
            </div>

            <button v-if="canEdit" type="button" class="jr-btn-primary" @click="openComposer('note')">
              <Icon icon="tabler:plus" aria-hidden="true" />
              <span class="jr-btn-lbl">Log entry</span>
            </button>
          </div>
        </div>
      </header>

      <main :class="['jr-main', { 'is-graph': view === 'graph' }]">
        <div v-if="error || degraded || tasksBounded" class="jr-container" style="padding-bottom:0;">
          <div class="jr-banner-stack">
            <Message v-if="error" severity="error" :closable="false">{{ error }}</Message>
            <Message v-if="degraded" severity="warn" :closable="false">
              This journal is behind on processing new entries{{ health.reasons?.length ? `: ${health.reasons.join(', ')}` : '' }}. What you see may be out of date.
            </Message>
            <Message v-if="tasksBounded" severity="secondary" :closable="false">
              Showing the first {{ taskById.size.toLocaleString() }} tasks in this journal.
            </Message>
          </div>
        </div>

        <BriefView
          v-if="view === 'brief'"
          :digest="digest"
          :digest-updated-at="digestUpdatedAt"
          :digest-lag="digestLag"
          :stats="stats"
          :events="events"
          :tasks="tasks"
          :artifacts="artifacts"
          :frontier="frontier"
          :control="control"
          :needs="needs"
          :quiet="quiet"
          :task-title="taskTitle"
          :now="clock"
          :can-edit="canEdit"
          :saving="saving"
          @open-entry="openEntry"
          @open-task="openTask"
          @switch-view="switchView"
          @open-composer="openComposer"
          @open-digest-modal="digestModalOpen = true"
          @transition-task="handleTransitionTask"
        />

        <TimelineView
          v-else-if="view === 'timeline'"
          :days="days"
          :events="events"
          :fresh="fresh"
          :visited="seenSeq !== null"
          :more-history="eventsHasMore"
          :loading-more="loadingMoreEvents"
          :initial-kind="timelineInitialKind"
          :task-title="taskTitle"
          :now="clock"
          @open-entry="openEntry"
          @open-task="openTask"
          @open-search="searchOpen = true"
          @load-more="loadMoreEvents"
        />

        <TasksView
          v-else-if="view === 'tasks'"
          :tasks="tasks"
          :selected-task-id="selectedTaskId"
          :branch="selectedBranch"
          :branch-loading="detailLoading"
          :branch-error="detailError"
          :control="control"
          :task-title="taskTitle"
          :initial-status="tasksInitialStatus"
          :now="clock"
          :can-edit="canEdit"
          :saving="saving"
          @select-task="selectTask"
          @open-entry="openEntry"
          @open-composer="openComposer"
          @transition-task="handleTransitionTask"
          @focus-task="handleFocusTask"
          @create-task="handleCreateTask"
        />

        <GraphView
          v-else
          :graphs="graphs"
          :active-graph-id="activeGraphId"
          :graph-window="graphWindow"
          :loading="graphLoading"
          :error="graphError"
          :now="clock"
          @select-graph="id => loadGraphWindow(id)"
          @open-entry="openEntry"
          @open-task="openTask"
        />
      </main>
    </template>

    <!-- Slide-Over Entry Reader & Provenance Drawer -->
    <EntryReaderDrawer
      v-if="readerOpen"
      :event="readerEvent"
      :loading="detailLoading"
      :error="detailError"
      :task-title="taskTitle"
      :now="clock"
      :can-edit="canEdit"
      @close="close"
      @open-task="openTask"
      @open-entry="openEntry"
      @open-graph="() => { close(); switchView('graph') }"
      @follow-up="openComposer"
      @copy-seq="copySeq"
    />

    <!-- Human Entry Composer Modal -->
    <EntryComposerModal
      v-if="composer.open && canEdit"
      :initial-kind="composer.kind"
      :initial-task-id="composer.taskId"
      :tasks="tasks"
      :saving="saving"
      @close="composer.open = false"
      @submit="handlePublishEntry"
    />

    <!-- Executive Summary Editor Modal -->
    <DigestModal
      v-if="digestModalOpen && canEdit"
      :digest="digest"
      :saving="saving"
      @close="digestModalOpen = false"
      @save="handleSaveDigest"
    />

    <!-- Global Search Modal (⌘K) -->
    <GlobalSearchModal
      v-if="searchOpen"
      v-model:query="query"
      v-model:search-mode="searchMode"
      :matched-tasks="matchedTasks"
      :matched-facts="matchedFacts"
      :searching="searching"
      :search-error="searchError"
      :task-title="taskTitle"
      @open-entry="openEntry"
      @open-task="openTask"
      @close="searchOpen = false"
    />

    <!-- Toast Confirmation -->
    <div v-if="toast" class="jr-toast" role="status">
      <Icon icon="tabler:check" aria-hidden="true" />
      <span>{{ toast }}</span>
    </div>
  </div>
</template>
