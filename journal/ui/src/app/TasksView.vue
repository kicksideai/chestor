<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { agentIdentity } from './agents'
import { authorOf, factTitle, factType } from './facts'
import { kindLabel, relativeAge, remainingDuration, semanticKind, statusLabel, UNLOADED_TASK } from './format'
import { renderMarkdown } from './markdown'
import type { BranchView, HumanEntryKind, JournalTask, TransitionAction, UpsertTaskInput, WorkControlState } from './types'

const props = defineProps<{
  tasks: JournalTask[]
  selectedTaskId: string
  branch: BranchView | null
  branchLoading: boolean
  branchError: string
  control: WorkControlState
  taskTitle: (id?: string) => string
  initialStatus?: string
  now: number
  canEdit: boolean
  saving: boolean
}>()

const emit = defineEmits<{
  selectTask: [id: string]
  openEntry: [id: string]
  openComposer: [kind: HumanEntryKind, taskId?: string]
  transitionTask: [taskId: string, action: TransitionAction]
  focusTask: [taskId: string]
  createTask: [input: UpsertTaskInput]
}>()

const statusFilter = ref(props.initialStatus || 'all')
const search = ref('')
const expanded = ref<Set<string>>(new Set())
const mobileDetail = ref(false)
const newTaskOpen = ref(false)
const newTaskTitle = ref('')
const newTaskDesc = ref('')

watch(() => props.initialStatus, (val) => {
  if (val) statusFilter.value = val
})

watch(() => props.tasks, (list) => {
  // Expand top-level tasks with children by default on first load.
  if (expanded.value.size === 0 && list.length) {
    const parents = new Set<string>()
    for (const t of list) if (t.parent_task_id) parents.add(t.parent_task_id)
    const next = new Set<string>()
    for (const t of list) if (!t.parent_task_id && parents.has(t.id)) next.add(t.id)
    expanded.value = next
  }
}, { immediate: true })

const childrenByParent = computed(() => {
  const map = new Map<string, JournalTask[]>()
  for (const t of props.tasks) {
    const key = t.parent_task_id || ''
    const list = map.get(key) || []
    list.push(t)
    map.set(key, list)
  }
  return map
})

function matches(task: JournalTask): boolean {
  if (statusFilter.value !== 'all' && task.status !== statusFilter.value) return false
  const q = search.value.trim().toLowerCase()
  if (q && !`${task.title} ${task.description || ''} ${task.claim || ''}`.toLowerCase().includes(q)) return false
  return true
}

interface TreeRow {
  task: JournalTask
  depth: number
  hasChildren: boolean
  isExpanded: boolean
  progress: string
}

const treeRows = computed<TreeRow[]>(() => {
  const rows: TreeRow[] = []
  const byId = new Map(props.tasks.map(t => [t.id, t]))
  const roots = props.tasks.filter(t => !t.parent_task_id || !byId.has(t.parent_task_id))

  const hasMatchingDescendant = (id: string, seen: Set<string>): boolean => {
    const kids = childrenByParent.value.get(id) || []
    for (const k of kids) {
      if (seen.has(k.id)) continue
      seen.add(k.id)
      if (matches(k) || hasMatchingDescendant(k.id, seen)) return true
    }
    return false
  }

  const walk = (list: JournalTask[], depth: number, seen: Set<string>) => {
    for (const task of list) {
      if (seen.has(task.id)) continue
      seen.add(task.id)
      const kids = childrenByParent.value.get(task.id) || []
      const selfOk = matches(task)
      const kidOk = hasMatchingDescendant(task.id, new Set(seen))
      if (!selfOk && !kidOk) continue
      const doneKids = kids.filter(k => ['done', 'closed', 'completed'].includes(k.status)).length
      const isExpanded = expanded.value.has(task.id) || Boolean(search.value.trim()) || statusFilter.value !== 'all'
      rows.push({
        task,
        depth,
        hasChildren: kids.length > 0,
        isExpanded,
        progress: kids.length ? `${doneKids}/${kids.length}` : '',
      })
      if (kids.length && isExpanded) walk(kids, depth + 1, seen)
    }
  }
  walk(roots, 0, new Set())
  return rows
})

const currentTask = computed(() => props.branch?.task || props.tasks.find(t => t.id === props.selectedTaskId) || props.tasks[0] || null)
const currentLease = computed(() => currentTask.value ? props.control.leases.find(l => l.task_id === currentTask.value!.id) : undefined)
const waitingOn = computed(() => (props.branch?.deps?.incoming || []).filter(d => d.kind === 'blocks').map(d => d.from_task_id))
const holdsUp = computed(() => (props.branch?.deps?.outgoing || []).filter(d => d.kind === 'blocks').map(d => d.to_task_id))
const scopeContract = computed(() => {
  const c = currentTask.value?.metadata?.contract as { allowed?: string[]; forbidden?: string[] } | undefined
  if (!c || (!c.allowed?.length && !c.forbidden?.length)) return null
  return { allowed: c.allowed || [], forbidden: c.forbidden || [] }
})

function toggleExpand(id: string) {
  const next = new Set(expanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expanded.value = next
}

function chooseTask(id: string) {
  mobileDetail.value = true
  emit('selectTask', id)
}

function submitNewTask() {
  const title = newTaskTitle.value.trim()
  if (!title) return
  emit('createTask', {
    title,
    description: newTaskDesc.value.trim() || undefined,
    parent_task_id: currentTask.value?.id,
  })
  newTaskTitle.value = ''
  newTaskDesc.value = ''
  newTaskOpen.value = false
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'in_progress', label: 'In progress' },
  { id: 'blocked', label: 'Blocked' },
  { id: 'open', label: 'Open' },
  { id: 'done', label: 'Done' },
]
</script>

<template>
  <div :class="['jr-tasks-layout', { 'mobile-detail': mobileDetail }]">
    <!-- Left Tree Panel -->
    <aside class="jr-tree-panel" aria-label="Tasks and branches">
      <div class="jr-tree-head">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong style="font-family:var(--kx-font-heading);font-size:15px;">Tasks &amp; Branches</strong>
          <button v-if="canEdit" type="button" class="jr-btn-secondary jr-btn-sm" @click="newTaskOpen = !newTaskOpen">
            <Icon icon="tabler:plus" aria-hidden="true" />
            New task
          </button>
        </div>

        <div v-if="newTaskOpen && canEdit" style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:var(--kx-radius-8);background:var(--kx-surface-1);border:1px solid var(--p-content-border-color);">
          <input v-model="newTaskTitle" class="jr-field" placeholder="Task title…" aria-label="New task title" @keydown.enter="submitNewTask" />
          <input v-model="newTaskDesc" class="jr-field" placeholder="Short goal or description (optional)" aria-label="New task description" />
          <div style="display:flex;justify-content:flex-end;gap:6px;">
            <button type="button" class="jr-btn-ghost" @click="newTaskOpen = false">Cancel</button>
            <button type="button" class="jr-btn-primary jr-btn-sm" :disabled="!newTaskTitle.trim() || saving" @click="submitNewTask">Create</button>
          </div>
        </div>

        <div class="jr-input-wrap">
          <Icon icon="tabler:search" aria-hidden="true" />
          <input v-model="search" type="search" class="jr-input" placeholder="Filter tasks…" aria-label="Filter tasks" />
        </div>

        <div class="jr-pills">
          <button
            v-for="f in FILTERS"
            :key="f.id"
            type="button"
            :class="['jr-pill', { active: statusFilter === f.id }]"
            @click="statusFilter = f.id"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <div class="jr-tree-scroll" role="tree">
        <EmptyState v-if="!treeRows.length" icon="tabler:list-check" title="No tasks match" hint="Adjust your filter or create a new task." />
        <div
          v-for="row in treeRows"
          :key="row.task.id"
          role="treeitem"
          :aria-selected="currentTask?.id === row.task.id"
          :class="['jr-tree-node', { selected: currentTask?.id === row.task.id, 'is-root': row.depth === 0 }]"
          :style="{ '--depth': row.depth }"
          @click="chooseTask(row.task.id)"
        >
          <button
            v-if="row.hasChildren"
            type="button"
            class="jr-tree-chev"
            :aria-label="row.isExpanded ? 'Collapse branch' : 'Expand branch'"
            @click.stop="toggleExpand(row.task.id)"
          >
            <Icon :icon="row.isExpanded ? 'tabler:chevron-down' : 'tabler:chevron-right'" aria-hidden="true" />
          </button>
          <span v-else style="width:18px;flex-shrink:0;" aria-hidden="true" />
          <span :class="['jr-dot', `st-${row.task.status}`]" aria-hidden="true" />
          <span class="jr-tree-title" :title="row.task.title">{{ row.task.title }}</span>
          <span v-if="row.progress" class="jr-count-pill jr-tnum" style="font-size:10.5px;">{{ row.progress }}</span>
        </div>
      </div>
    </aside>

    <!-- Right Branch Reader -->
    <section class="jr-branch-pane" aria-label="Selected task branch">
      <button type="button" class="jr-btn-ghost jr-mobile-back" @click="mobileDetail = false">
        <Icon icon="tabler:arrow-left" aria-hidden="true" />
        Back to tasks
      </button>

      <EmptyState v-if="!currentTask" icon="tabler:git-branch" title="Select a task" hint="Pick a task from the tree to inspect its goal, status, dependencies, and entries." />

      <template v-else>
        <nav v-if="branch?.ancestors?.length" class="jr-crumbs" aria-label="Task hierarchy">
          <template v-for="(anc, idx) in branch.ancestors" :key="anc.id">
            <span v-if="idx">/</span>
            <button type="button" @click="chooseTask(anc.id)">{{ anc.title }}</button>
          </template>
          <span>/</span>
          <span style="color:var(--p-text-color);font-weight:500;">{{ currentTask.title }}</span>
        </nav>

        <header class="jr-branch-head">
          <h1 class="jr-branch-title">{{ currentTask.title }}</h1>
          <div class="jr-branch-meta">
            <div class="jr-branch-pills">
              <span :class="['jr-status', `st-${currentTask.status}`]">{{ statusLabel(currentTask.status) }}</span>
              <span v-if="currentLease" class="jr-live-pill">
                <span class="jr-pulse" aria-hidden="true" />
                {{ agentIdentity(currentLease.agent_id).label }} · {{ currentLease.capability === 'WRITE' ? 'editing' : 'planning' }}
                <template v-if="remainingDuration(currentLease.remaining_s)">
                  ({{ remainingDuration(currentLease.remaining_s) }})
                </template>
              </span>
              <span style="font-size:12px;color:var(--p-text-muted-color);">Updated {{ relativeAge(currentTask.updated_at, now) }}</span>
            </div>

            <div v-if="canEdit" class="jr-branch-actions">
              <button v-if="currentTask.status === 'blocked'" type="button" class="jr-btn-primary jr-btn-sm" :disabled="saving" @click="emit('transitionTask', currentTask.id, 'unblock')">
                <Icon icon="tabler:check" aria-hidden="true" /> Unblock
              </button>
              <button v-else-if="currentTask.status === 'open'" type="button" class="jr-btn-primary jr-btn-sm" :disabled="saving" @click="emit('transitionTask', currentTask.id, 'start')">
                Start
              </button>
              <template v-else-if="currentTask.status === 'in_progress'">
                <button type="button" class="jr-btn-secondary jr-btn-sm" :disabled="saving" @click="emit('transitionTask', currentTask.id, 'block')">
                  Mark blocked
                </button>
                <button type="button" class="jr-btn-primary jr-btn-sm" :disabled="saving" @click="emit('transitionTask', currentTask.id, 'complete')">
                  <Icon icon="tabler:check" aria-hidden="true" /> Complete
                </button>
              </template>
              <button v-else type="button" class="jr-btn-secondary jr-btn-sm" :disabled="saving" @click="emit('transitionTask', currentTask.id, 'reopen')">
                Reopen
              </button>
              <button type="button" class="jr-btn-secondary jr-btn-sm" :disabled="saving" @click="emit('focusTask', currentTask.id)">
                Focus
              </button>
              <button type="button" class="jr-btn-secondary jr-btn-sm" :disabled="saving" @click="emit('openComposer', 'note', currentTask.id)">
                <Icon icon="tabler:plus" aria-hidden="true" /> Add note
              </button>
            </div>
          </div>
        </header>

        <div v-if="branchLoading && !branch" class="kx-loading"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading branch…</div>
        <EmptyState v-else-if="branchError" icon="tabler:alert-triangle" title="Could not load branch" :hint="branchError" />

        <template v-else>
          <div v-if="currentTask.claim || currentTask.description || currentTask.digest" class="jr-claim-box">
            <div class="jr-claim-label">Goal &amp; Summary</div>
            <div v-if="currentTask.claim" class="jr-prose" style="margin-bottom:6px;font-weight:500;">{{ currentTask.claim }}</div>
            <div v-if="currentTask.description || currentTask.digest" class="jr-prose" v-html="renderMarkdown(currentTask.description || currentTask.digest)" />
          </div>

          <details v-if="scopeContract" class="jr-contract">
            <summary>
              <span>Scope Contract</span>
              <span class="jr-tnum" style="font-size:11.5px;font-weight:500;">{{ scopeContract.allowed.length }} allowed · {{ scopeContract.forbidden.length }} forbidden</span>
            </summary>
            <div class="jr-contract-body">
              <div>
                <div class="jr-label">Allowed paths</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  <span v-for="p in scopeContract.allowed" :key="p" class="jr-path-pill jr-mono">{{ p }}</span>
                </div>
              </div>
              <div>
                <div class="jr-label">Forbidden</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  <span v-for="p in scopeContract.forbidden" :key="p" class="jr-path-pill forbidden jr-mono">{{ p }}</span>
                </div>
              </div>
            </div>
          </details>

          <div v-if="waitingOn.length || holdsUp.length" style="display:flex;gap:16px;flex-wrap:wrap;">
            <div v-if="waitingOn.length">
              <div class="jr-label">Waiting on</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button v-for="id in waitingOn" :key="id" type="button" class="jr-chip jr-chip-link" @click="chooseTask(id)">
                  <Icon icon="tabler:link" aria-hidden="true" /> {{ taskTitle(id) || UNLOADED_TASK }}
                </button>
              </div>
            </div>
            <div v-if="holdsUp.length">
              <div class="jr-label">Blocks</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button v-for="id in holdsUp" :key="id" type="button" class="jr-chip jr-chip-link" @click="chooseTask(id)">
                  <Icon icon="tabler:alert-triangle" aria-hidden="true" /> {{ taskTitle(id) || UNLOADED_TASK }}
                </button>
              </div>
            </div>
          </div>

          <div v-if="branch?.children?.length">
            <h3 class="jr-section-title">Sub-tasks <span class="jr-count-pill jr-tnum">{{ branch.children.length }}</span></h3>
            <div class="jr-card" style="overflow:hidden;">
              <div v-for="child in branch.children" :key="child.id" class="jr-work-row" style="padding:10px 14px;">
                <span :class="['jr-dot', `st-${child.status}`]" aria-hidden="true" />
                <button type="button" class="jr-work-main" @click="chooseTask(child.id)">
                  <span class="jr-work-title">{{ child.title }}</span>
                </button>
                <span :class="['jr-status', `st-${child.status}`]">{{ statusLabel(child.status) }}</span>
              </div>
            </div>
          </div>

          <div>
            <div class="jr-section-title">
              <span>Branch Entries <span class="jr-count-pill jr-tnum" style="margin-left:4px;">{{ branch?.facts?.length || 0 }}</span></span>
              <button v-if="canEdit" type="button" class="jr-btn-ghost" @click="emit('openComposer', 'checkpoint', currentTask.id)">
                + Log checkpoint
              </button>
            </div>
            <EmptyState v-if="!branch?.facts?.length" icon="tabler:notes" title="Nothing recorded on this task yet" hint="Log a decision, finding, blocker, or checkpoint to capture progress on this branch." />
            <div v-else style="display:flex;flex-direction:column;gap:10px;">
              <article v-for="fact in branch.facts" :key="fact.id" :class="['jr-fact-card', { 'is-blocker': factType(fact) === 'blocker' }]">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                    <span :class="['jr-kind', `kind-${semanticKind(fact.event_type)}`]">{{ kindLabel(fact.event_type) }}</span>
                    <button type="button" style="font-size:14px;font-weight:600;text-align:left;" @click="emit('openEntry', fact.id)">
                      {{ fact.title || factTitle(fact, taskTitle) }}
                    </button>
                  </div>
                  <span class="jr-mono" style="font-size:11.5px;color:var(--p-text-muted-color);">
                    #{{ fact.seq.toLocaleString() }} · {{ [authorOf(fact), relativeAge(fact.ts, now)].filter(Boolean).join(' · ') }}
                  </span>
                </div>
                <div v-if="fact.body" class="jr-prose" style="font-size:13.5px;" v-html="renderMarkdown(fact.body)" />
              </article>
            </div>
          </div>
        </template>
      </template>
    </section>
  </div>
</template>
