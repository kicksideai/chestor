<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import type { NeedItem } from './attention'
import { agentIdentity } from './agents'
import { authorOf, factTitle, factType } from './facts'
import { compactCount, kindLabel, relativeAge, remainingDuration, semanticKind, statusLabel } from './format'
import { plainSnippet, renderMarkdown } from './markdown'
import type { DormantProgram } from './staleness'
import type {
  FrontierView, HumanEntryKind, JournalArtifact, JournalEvent, JournalTask, TransitionAction, WorkControlState,
} from './types'

const props = defineProps<{
  digest: string
  digestUpdatedAt: number
  digestLag: number
  stats: { total: number; lastSeq: number; lastTs: number; openTasks: number; artifactCount: number }
  events: JournalEvent[]
  tasks: JournalTask[]
  artifacts: JournalArtifact[]
  frontier: FrontierView
  control: WorkControlState
  needs: NeedItem[]
  quiet: DormantProgram[]
  taskTitle: (id?: string) => string
  now: number
  canEdit: boolean
  saving: boolean
}>()

const emit = defineEmits<{
  openEntry: [id: string]
  openTask: [id: string]
  switchView: [view: 'timeline' | 'tasks' | 'graph', filter?: string]
  openComposer: [kind: HumanEntryKind, taskId?: string]
  openDigestModal: []
  transitionTask: [taskId: string, action: TransitionAction]
}>()

const workTab = ref<'active' | 'ready' | 'stale'>('active')

const blockedTasks = computed(() => props.tasks.filter(t => t.status === 'blocked'))
const blockerEvents = computed(() => props.events.filter(e => factType(e) === 'blocker').slice(0, 4))
const decisionEvents = computed(() => props.events.filter(e => factType(e) === 'decision').slice(0, 4))
const milestoneEvents = computed(() => props.events.filter(e => ['milestone', 'checkpoint'].includes(factType(e))).slice(0, 4))
const latestMilestone = computed(() => milestoneEvents.value[0] || props.events[0] || null)

const activeWorkTasks = computed(() => props.tasks
  .filter(t => t.status === 'in_progress' || t.status === 'blocked')
  .sort((a, b) => b.updated_at - a.updated_at)
  .slice(0, 12))

const leaseByTask = computed(() => new Map(props.control.leases.map(l => [l.task_id, l])))

const readyTasks = computed(() => {
  if (props.frontier.actionable?.length) {
    const byId = new Map(props.tasks.map(t => [t.id, t]))
    return props.frontier.actionable.slice(0, 12).map(item => ({
      id: item.task_id,
      title: byId.get(item.task_id)?.title || item.path?.split('>').pop()?.trim() || item.task_id,
      subtitle: item.why_now || item.path || 'Ready to start',
      status: byId.get(item.task_id)?.status || 'open',
      updated: byId.get(item.task_id)?.updated_at || 0,
    }))
  }
  return props.tasks
    .filter(t => t.status === 'open')
    .sort((a, b) => b.updated_at - a.updated_at)
    .slice(0, 12)
    .map(t => ({
      id: t.id,
      title: t.title,
      subtitle: t.description || t.claim || 'Open task',
      status: t.status,
      updated: t.updated_at,
    }))
})

const blockerCards = computed(() => {
  if (blockerEvents.value.length) {
    return blockerEvents.value.map(e => ({
      key: `ev:${e.id}`,
      entryId: e.id,
      taskId: e.task_id || '',
      title: factTitle(e, props.taskTitle),
      snippet: plainSnippet(e.body || '', 150),
      age: relativeAge(e.ts, props.now),
      canUnblock: Boolean(e.task_id && props.tasks.some(t => t.id === e.task_id && t.status === 'blocked')),
    }))
  }
  return blockedTasks.value.slice(0, 4).map(t => ({
    key: `t:${t.id}`,
    entryId: '',
    taskId: t.id,
    title: t.title,
    snippet: plainSnippet(t.description || t.claim || 'Waiting for review or resolution.', 150),
    age: relativeAge(t.updated_at, props.now),
    canUnblock: true,
  }))
})

const digestHtml = computed(() => renderMarkdown(props.digest))
</script>

<template>
  <div class="jr-container">
    <div class="jr-brief">
      <!-- Executive Summary Card -->
      <section class="jr-card" aria-label="Executive summary">
        <div class="jr-digest-top">
          <div class="jr-digest-head">
            <div class="jr-digest-head-copy">
              <div class="jr-digest-kicker">
                <span class="jr-kicker-label">Executive Summary</span>
                <span v-if="digestUpdatedAt" class="jr-fresh-pill jr-tnum">
                  Updated {{ relativeAge(digestUpdatedAt, now) }}
                  <template v-if="stats.lastSeq"> · #{{ stats.lastSeq.toLocaleString() }}</template>
                </span>
                <span v-if="digestLag >= 25" class="jr-fresh-pill lag jr-tnum">
                  {{ digestLag }} new entries since summary
                </span>
              </div>
              <div v-if="digest" class="jr-prose" v-html="digestHtml" />
              <p v-else style="margin:0;color:var(--p-text-muted-color);font-size:13.5px;">
                No summary written yet. Add an executive summary so anyone opening this journal immediately knows where things stand.
              </p>
            </div>
            <div v-if="canEdit" class="jr-digest-actions">
              <button type="button" class="jr-btn-secondary jr-btn-sm" :disabled="saving" @click="emit('openDigestModal')">
                <Icon icon="tabler:pencil" aria-hidden="true" />
                {{ digest ? 'Edit summary' : 'Write summary' }}
              </button>
              <button type="button" class="jr-btn-secondary jr-btn-sm" :disabled="saving" @click="emit('openComposer', 'checkpoint')">
                <Icon icon="tabler:flag" aria-hidden="true" />
                Checkpoint
              </button>
            </div>
          </div>
        </div>

        <div v-if="latestMilestone" class="jr-digest-bar">
          <div class="jr-digest-bar-info">
            <span :class="['jr-kind', `kind-${semanticKind(latestMilestone.event_type)}`]">
              {{ kindLabel(latestMilestone.event_type) }}
            </span>
            <span class="jr-digest-bar-title">{{ factTitle(latestMilestone, taskTitle) }}</span>
            <span class="jr-mono" style="font-size:11.5px;color:var(--p-text-muted-color);flex-shrink:0;">
              #{{ latestMilestone.seq.toLocaleString() }} · {{ relativeAge(latestMilestone.ts, now) }}
            </span>
          </div>
          <button type="button" class="jr-btn-ghost" @click="emit('openEntry', latestMilestone.id)">
            Read update
            <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
          </button>
        </div>
      </section>

      <!-- KPI Summary Strip -->
      <section class="jr-kpi-grid" aria-label="Journal overview">
        <button type="button" class="jr-kpi" @click="emit('switchView', 'tasks', 'blocked')">
          <div>
            <div class="jr-kpi-label">Active Blockers</div>
            <div class="jr-kpi-val jr-tnum" :style="blockedTasks.length ? { color: 'var(--jr-blocker)' } : undefined">
              {{ blockedTasks.length }}
            </div>
            <div class="jr-kpi-sub">{{ needs.length }} items need attention</div>
          </div>
          <span class="jr-kpi-ico" style="background:var(--jr-blocker-wash);color:var(--jr-blocker);">
            <Icon icon="tabler:alert-triangle" aria-hidden="true" />
          </span>
        </button>

        <button type="button" class="jr-kpi" @click="emit('switchView', 'timeline', 'decision')">
          <div>
            <div class="jr-kpi-label">Recent Decisions</div>
            <div class="jr-kpi-val jr-tnum" style="color:var(--jr-decision);">{{ decisionEvents.length }}</div>
            <div class="jr-kpi-sub">Recorded rulings & calls</div>
          </div>
          <span class="jr-kpi-ico" style="background:var(--jr-decision-wash);color:var(--jr-decision);">
            <Icon icon="tabler:gavel" aria-hidden="true" />
          </span>
        </button>

        <button type="button" class="jr-kpi" @click="emit('switchView', 'tasks')">
          <div>
            <div class="jr-kpi-label">Open Tasks</div>
            <div class="jr-kpi-val jr-tnum" style="color:var(--p-primary-color);">{{ compactCount(stats.openTasks) }}</div>
            <div class="jr-kpi-sub">{{ control.leases.length }} active editing sessions</div>
          </div>
          <span class="jr-kpi-ico" style="background:var(--kx-wash-primary);color:var(--p-primary-color);">
            <Icon icon="tabler:git-branch" aria-hidden="true" />
          </span>
        </button>

        <button type="button" class="jr-kpi" @click="emit('switchView', 'timeline')">
          <div>
            <div class="jr-kpi-label">Journal Entries</div>
            <div class="jr-kpi-val jr-tnum" style="color:var(--jr-milestone);">{{ compactCount(stats.total) }}</div>
            <div class="jr-kpi-sub">{{ compactCount(stats.artifactCount) }} linked artifacts</div>
          </div>
          <span class="jr-kpi-ico" style="background:var(--jr-milestone-wash);color:var(--jr-milestone);">
            <Icon icon="tabler:notebook" aria-hidden="true" />
          </span>
        </button>
      </section>

      <!-- Needs Attention: Active Blockers & Recent Decisions -->
      <section class="jr-two-col">
        <div class="jr-card">
          <div class="jr-card-head">
            <div class="jr-card-title-group">
              <Icon icon="tabler:alert-triangle" style="color:var(--jr-blocker);" aria-hidden="true" />
              <h2 class="jr-card-title">Active Blockers</h2>
              <span class="jr-count-pill jr-tnum">{{ blockerCards.length }}</span>
            </div>
            <button type="button" class="jr-btn-ghost" @click="emit('switchView', 'timeline', 'blocker')">View all</button>
          </div>
          <div v-if="!blockerCards.length" style="padding:0 16px 16px;">
            <EmptyState icon="tabler:circle-check" title="No active blockers" hint="Nothing is currently waiting on a blocker." />
          </div>
          <div v-else class="jr-stack-list">
            <div v-for="item in blockerCards" :key="item.key" class="jr-attn-item is-blocker">
              <div class="jr-attn-head">
                <button
                  type="button"
                  class="jr-attn-title"
                  @click="item.entryId ? emit('openEntry', item.entryId) : emit('openTask', item.taskId)"
                >
                  {{ item.title }}
                </button>
                <span class="jr-mono" style="font-size:11px;color:var(--p-text-muted-color);flex-shrink:0;">{{ item.age }}</span>
              </div>
              <div v-if="item.snippet" class="jr-attn-desc">{{ item.snippet }}</div>
              <div class="jr-attn-foot">
                <button v-if="item.taskId" type="button" class="jr-chip jr-chip-link" @click="emit('openTask', item.taskId)">
                  <Icon icon="tabler:git-branch" aria-hidden="true" />
                  <span>{{ taskTitle(item.taskId) || item.taskId }}</span>
                </button>
                <div style="display:flex;gap:6px;margin-left:auto;">
                  <button v-if="item.entryId" type="button" class="jr-btn-ghost" @click="emit('openEntry', item.entryId)">Read</button>
                  <button
                    v-if="canEdit && item.canUnblock && item.taskId"
                    type="button"
                    class="jr-btn-secondary jr-btn-sm"
                    :disabled="saving"
                    @click="emit('transitionTask', item.taskId, 'unblock')"
                  >
                    <Icon icon="tabler:check" aria-hidden="true" />
                    Unblock
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="jr-card">
          <div class="jr-card-head">
            <div class="jr-card-title-group">
              <Icon icon="tabler:gavel" style="color:var(--jr-decision);" aria-hidden="true" />
              <h2 class="jr-card-title">Recent Decisions</h2>
              <span class="jr-count-pill jr-tnum">{{ decisionEvents.length }}</span>
            </div>
            <button type="button" class="jr-btn-ghost" @click="emit('switchView', 'timeline', 'decision')">View all</button>
          </div>
          <div v-if="!decisionEvents.length" style="padding:0 16px 16px;">
            <EmptyState icon="tabler:gavel" title="No decisions recorded yet" hint="Record key decisions so teammates and agents share the same context." />
          </div>
          <div v-else class="jr-stack-list">
            <button
              v-for="dec in decisionEvents"
              :key="dec.id"
              type="button"
              class="jr-attn-item is-decision"
              @click="emit('openEntry', dec.id)"
            >
              <div class="jr-attn-head">
                <span class="jr-attn-title">{{ factTitle(dec, taskTitle) }}</span>
                <span class="jr-mono" style="font-size:11px;color:var(--p-text-muted-color);flex-shrink:0;">#{{ dec.seq.toLocaleString() }}</span>
              </div>
              <div v-if="dec.body" class="jr-attn-desc">{{ plainSnippet(dec.body, 140) }}</div>
              <div class="jr-attn-foot">
                <span style="font-size:12px;color:var(--p-text-muted-color);">
                  {{ [authorOf(dec), relativeAge(dec.ts, now)].filter(Boolean).join(' · ') }}
                </span>
                <span v-if="dec.tags?.[0]" class="jr-chip">#{{ dec.tags[0] }}</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- Active Work & Next Up -->
      <section class="jr-card" aria-label="Active work">
        <div class="jr-card-head">
          <div class="jr-card-title-group">
            <h2 class="jr-card-title">Active Work &amp; Next Up</h2>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="jr-subtabs" role="tablist">
              <button type="button" role="tab" :aria-selected="workTab === 'active'" :class="['jr-subtab', { active: workTab === 'active' }]" @click="workTab = 'active'">
                Active ({{ activeWorkTasks.length }})
              </button>
              <button type="button" role="tab" :aria-selected="workTab === 'ready'" :class="['jr-subtab', { active: workTab === 'ready' }]" @click="workTab = 'ready'">
                Ready Next ({{ readyTasks.length }})
              </button>
              <button type="button" role="tab" :aria-selected="workTab === 'stale'" :class="['jr-subtab', { active: workTab === 'stale' }]" @click="workTab = 'stale'">
                Stale ({{ quiet.length }})
              </button>
            </div>
            <button type="button" class="jr-btn-ghost" @click="emit('switchView', 'tasks')">
              All tasks
              <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div v-if="workTab === 'active'" class="jr-work-rows">
          <div v-if="!activeWorkTasks.length" style="padding:18px 20px;color:var(--p-text-muted-color);font-size:13px;">
            No tasks are currently in progress or blocked.
          </div>
          <div v-for="task in activeWorkTasks" :key="task.id" class="jr-work-row">
            <span :class="['jr-dot', `st-${task.status}`]" aria-hidden="true" />
            <button type="button" class="jr-work-main" @click="emit('openTask', task.id)">
              <span class="jr-work-title">{{ task.title }}</span>
              <span class="jr-work-sub">
                {{ [task.parent_task_id ? taskTitle(task.parent_task_id) : '', plainSnippet(task.claim || task.description, 120)].filter(Boolean).join(' · ') || 'Open branch details' }}
              </span>
            </button>
            <div class="jr-work-meta">
              <span v-if="leaseByTask.get(task.id)" class="jr-live-pill">
                <span class="jr-pulse" aria-hidden="true" />
                {{ agentIdentity(leaseByTask.get(task.id)!.agent_id).label }}
                <template v-if="remainingDuration(leaseByTask.get(task.id)!.remaining_s)">
                  · {{ remainingDuration(leaseByTask.get(task.id)!.remaining_s) }}
                </template>
              </span>
              <span v-else :class="['jr-status', `st-${task.status}`]">{{ statusLabel(task.status) }}</span>
              <span class="jr-tnum" style="font-size:12px;color:var(--p-text-muted-color);">{{ relativeAge(task.updated_at, now) }}</span>
            </div>
          </div>
        </div>

        <div v-else-if="workTab === 'ready'" class="jr-work-rows">
          <div v-if="!readyTasks.length" style="padding:18px 20px;color:var(--p-text-muted-color);font-size:13px;">
            No queued tasks waiting to start.
          </div>
          <div v-for="item in readyTasks" :key="item.id" class="jr-work-row">
            <span class="jr-dot" aria-hidden="true" />
            <button type="button" class="jr-work-main" @click="emit('openTask', item.id)">
              <span class="jr-work-title">{{ item.title }}</span>
              <span class="jr-work-sub">{{ item.subtitle }}</span>
            </button>
            <div class="jr-work-meta">
              <span class="jr-status">Ready next</span>
              <button
                v-if="canEdit"
                type="button"
                class="jr-btn-secondary jr-btn-sm"
                :disabled="saving"
                @click="emit('transitionTask', item.id, 'start')"
              >
                Start
              </button>
            </div>
          </div>
        </div>

        <div v-else class="jr-work-rows">
          <div v-if="!quiet.length" style="padding:18px 20px;color:var(--p-text-muted-color);font-size:13px;">
            Everything in this journal has recent activity.
          </div>
          <div v-for="item in quiet" :key="item.root.id" class="jr-work-row">
            <span class="jr-dot" aria-hidden="true" />
            <button type="button" class="jr-work-main" @click="emit('openTask', item.root.id)">
              <span class="jr-work-title">{{ item.root.title }}</span>
              <span class="jr-work-sub">{{ item.open }} open of {{ item.tasks }} tasks · quiet since {{ relativeAge(item.lastActivityAt, now) }}</span>
            </button>
            <div class="jr-work-meta">
              <span class="jr-status st-stale">Stale</span>
              <button
                v-if="canEdit"
                type="button"
                class="jr-btn-secondary jr-btn-sm"
                :disabled="saving"
                @click="emit('transitionTask', item.root.id, 'fold')"
              >
                Archive
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom Row: Milestones & Linked Artifacts -->
      <section class="jr-two-col">
        <div class="jr-card">
          <div class="jr-card-head">
            <div class="jr-card-title-group">
              <Icon icon="tabler:flag" style="color:var(--jr-milestone);" aria-hidden="true" />
              <h2 class="jr-card-title">Recent Milestones &amp; Checkpoints</h2>
            </div>
            <button type="button" class="jr-btn-ghost" @click="emit('switchView', 'timeline')">Timeline</button>
          </div>
          <div v-if="!milestoneEvents.length" style="padding:0 16px 16px;">
            <EmptyState icon="tabler:flag" title="No milestones yet" hint="Log a milestone or checkpoint to mark verified progress." />
          </div>
          <div v-else class="jr-stack-list">
            <button v-for="m in milestoneEvents" :key="m.id" type="button" class="jr-mini-row" @click="emit('openEntry', m.id)">
              <span :class="['jr-kind', `kind-${semanticKind(m.event_type)}`]">{{ kindLabel(m.event_type) }}</span>
              <span class="jr-mini-copy">
                <span class="jr-mini-title">{{ m.title || factTitle(m, taskTitle) }}</span>
                <span class="jr-mini-sub">{{ [authorOf(m), relativeAge(m.ts, now), `#${m.seq.toLocaleString()}`].filter(Boolean).join(' · ') }}</span>
              </span>
            </button>
          </div>
        </div>

        <div class="jr-card">
          <div class="jr-card-head">
            <div class="jr-card-title-group">
              <Icon icon="tabler:paperclip" aria-hidden="true" />
              <h2 class="jr-card-title">Linked Artifacts</h2>
              <span class="jr-count-pill jr-tnum">{{ compactCount(stats.artifactCount) }}</span>
            </div>
          </div>
          <div v-if="!artifacts.length" style="padding:0 16px 16px;">
            <EmptyState icon="tabler:file" title="No linked artifacts" hint="Commits, reports, and files attached to this journal appear here." />
          </div>
          <div v-else class="jr-stack-list">
            <div v-for="art in artifacts.slice(0, 5)" :key="art.id" class="jr-mini-row">
              <span class="jr-chip jr-mono" style="font-size:11px;flex-shrink:0;">{{ art.kind || art.artifact_type || 'File' }}</span>
              <span class="jr-mini-copy">
                <span class="jr-mini-title jr-mono" style="font-size:12.5px;">{{ art.title || art.name || art.path || art.ref || art.id }}</span>
                <span class="jr-mini-sub">{{ [art.path || art.uri, relativeAge(art.created_at, now)].filter(Boolean).join(' · ') }}</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
