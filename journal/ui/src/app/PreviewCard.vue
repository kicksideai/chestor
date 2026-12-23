<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { factTitle, factType } from './facts'
import { compactCount, kindLabel, relativeAge, semanticKind } from './format'
import { plainSnippet } from './markdown'
import type { HealthState, HumanEntryKind, JournalEvent, JournalTask } from './types'

const props = defineProps<{
  digest: string
  digestUpdatedAt: number
  health: HealthState
  activeAgentsCount: number
  stats: { total: number; lastSeq: number; openTasks: number; artifactCount: number }
  tasks: JournalTask[]
  events: JournalEvent[]
  taskTitle: (id?: string) => string
  now: number
  canEdit: boolean
}>()

const emit = defineEmits<{
  openFull: [view?: 'brief' | 'timeline']
  openEntry: [id: string]
  openComposer: [kind: HumanEntryKind]
}>()

const blockerCount = computed(() => props.tasks.filter(t => t.status === 'blocked').length)
const decisionCount = computed(() => props.events.filter(e => factType(e) === 'decision').length)
const highlights = computed(() => {
  const out: JournalEvent[] = []
  const blocker = props.events.find(e => factType(e) === 'blocker')
  const milestone = props.events.find(e => ['milestone', 'decision', 'checkpoint'].includes(factType(e)))
  if (blocker) out.push(blocker)
  if (milestone && milestone.id !== blocker?.id) out.push(milestone)
  if (!out.length && props.events[0]) out.push(props.events[0])
  return out
})

const healthStatus = computed(() => props.health.status === 'ok' ? 'ok' : props.health.status === 'degraded' ? 'degraded' : 'unknown')
const healthText = computed(() => healthStatus.value === 'ok' ? 'Healthy' : healthStatus.value === 'degraded' ? 'Behind' : 'Ready')
</script>

<template>
  <div class="jr-preview-wrap">
    <article class="jr-preview-card" aria-label="Journal summary preview">
      <header class="jr-preview-head">
        <div class="jr-brand">
          <span class="jr-brand-mark"><Icon icon="tabler:notebook" aria-hidden="true" /></span>
          <div class="jr-brand-text">
            <div class="jr-brand-row">
              <span class="jr-brand-title">Journal</span>
              <span :class="['jr-health', healthStatus]">{{ healthText }}</span>
            </div>
            <span class="jr-brand-sub">
              {{ [digestUpdatedAt ? `Updated ${relativeAge(digestUpdatedAt, now)}` : '', activeAgentsCount ? `${activeAgentsCount} active` : ''].filter(Boolean).join(' · ') || 'Project log & decisions' }}
            </span>
          </div>
        </div>
        <button type="button" class="jr-btn-primary jr-btn-sm" @click="emit('openFull', 'brief')">
          Open journal
          <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
        </button>
      </header>

      <div class="jr-preview-body">
        <p class="jr-preview-digest">
          {{ plainSnippet(digest, 240) || 'Track executive summaries, decisions, active blockers, tasks, and milestones in one readable journal.' }}
        </p>

        <div class="jr-preview-stats">
          <div :class="['jr-pstat', { alert: blockerCount > 0 }]">
            <div class="jr-pstat-val jr-tnum">{{ blockerCount }}</div>
            <div class="jr-pstat-lbl">Blockers</div>
          </div>
          <div class="jr-pstat">
            <div class="jr-pstat-val jr-tnum">{{ compactCount(stats.openTasks) }}</div>
            <div class="jr-pstat-lbl">Open tasks</div>
          </div>
          <div class="jr-pstat">
            <div class="jr-pstat-val jr-tnum">{{ decisionCount }}</div>
            <div class="jr-pstat-lbl">Decisions</div>
          </div>
          <div class="jr-pstat">
            <div class="jr-pstat-val jr-tnum">{{ compactCount(stats.total) }}</div>
            <div class="jr-pstat-lbl">Entries</div>
          </div>
        </div>

        <div v-if="highlights.length" style="display:flex;flex-direction:column;gap:6px;">
          <button v-for="item in highlights" :key="item.id" type="button" class="jr-preview-hl" @click="emit('openEntry', item.id)">
            <span :class="['jr-kind', `kind-${semanticKind(item.event_type)}`]">{{ kindLabel(item.event_type) }}</span>
            <span class="jr-preview-hl-title">{{ factTitle(item, taskTitle) }}</span>
            <span class="jr-mono" style="font-size:11px;color:var(--p-text-muted-color);flex-shrink:0;">{{ relativeAge(item.ts, now) }}</span>
          </button>
        </div>
      </div>

      <footer class="jr-preview-foot">
        <span class="jr-tnum" style="font-size:12px;color:var(--p-text-muted-color);">
          <template v-if="stats.lastSeq">#{{ stats.lastSeq.toLocaleString() }} · </template>
          {{ compactCount(stats.artifactCount) }} artifacts
        </span>
        <div style="display:flex;align-items:center;gap:6px;">
          <button v-if="canEdit" type="button" class="jr-btn-secondary jr-btn-sm" @click="emit('openComposer', 'note')">
            <Icon icon="tabler:plus" aria-hidden="true" /> Quick note
          </button>
          <button type="button" class="jr-btn-ghost" @click="emit('openFull', 'timeline')">
            Timeline →
          </button>
        </div>
      </footer>
    </article>
  </div>
</template>
