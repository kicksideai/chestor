<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { agentIdentity } from './agents'
import { authorOf, factTitle } from './facts'
import { absoluteTime, kindLabel, relativeAge, semanticKind } from './format'
import { renderMarkdown } from './markdown'
import type { HumanEntryKind, JournalEvent } from './types'

const props = defineProps<{
  event: JournalEvent | null
  loading: boolean
  error: string
  taskTitle: (id?: string) => string
  now: number
  canEdit: boolean
}>()

const emit = defineEmits<{
  close: []
  openTask: [id: string]
  openEntry: [id: string]
  openGraph: []
  followUp: [kind: HumanEntryKind, taskId?: string]
  copySeq: [seq: number]
}>()

const title = computed(() => props.event ? factTitle(props.event, props.taskTitle) : '')
const author = computed(() => props.event ? authorOf(props.event) : '')
const initials = computed(() => props.event?.actor_id ? agentIdentity(props.event.actor_id).initials : 'JR')
const bodyHtml = computed(() => props.event?.body ? renderMarkdown(props.event.body) : '')
</script>

<template>
  <div class="jr-scrim" @click="emit('close')">
    <aside class="jr-drawer" role="dialog" aria-label="Entry reader" @click.stop>
      <header class="jr-drawer-head">
        <div v-if="event" style="display:flex;align-items:center;gap:8px;">
          <span :class="['jr-kind', `kind-${semanticKind(event.event_type)}`]">{{ kindLabel(event.event_type) }}</span>
          <span class="jr-mono" style="font-size:12px;color:var(--p-text-muted-color);">#{{ event.seq.toLocaleString() }}</span>
        </div>
        <span v-else style="font-weight:600;font-size:14px;">Entry</span>

        <div style="display:flex;align-items:center;gap:6px;">
          <button v-if="event" type="button" class="jr-btn-secondary jr-btn-sm" @click="emit('copySeq', event.seq)">
            Copy #seq
          </button>
          <button type="button" class="jr-icon-btn" aria-label="Close" @click="emit('close')">
            <Icon icon="tabler:x" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div class="jr-drawer-body">
        <div v-if="loading && !event" class="kx-loading">
          <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading entry…
        </div>
        <EmptyState v-else-if="error" icon="tabler:alert-triangle" title="Could not open entry" :hint="error" />
        <template v-else-if="event">
          <div>
            <h2 style="margin:0 0 8px;font-family:var(--kx-font-heading);font-size:20px;line-height:1.3;">{{ title }}</h2>
            <div class="jr-entry-meta">
              <span v-if="author" class="jr-author">
                <span class="jr-avatar">{{ initials }}</span>
                {{ author }}
              </span>
              <span>{{ [absoluteTime(event.ts), relativeAge(event.ts, now)].filter(Boolean).join(' · ') }}</span>
            </div>
          </div>

          <div v-if="bodyHtml" class="jr-prose" v-html="bodyHtml" />
          <p v-else style="margin:0;color:var(--p-text-muted-color);font-size:13.5px;">No additional prose recorded for this entry.</p>

          <div style="border-top:1px solid var(--p-content-border-color);padding-top:16px;display:flex;flex-direction:column;gap:10px;">
            <h3 class="jr-section-title" style="margin:0;">Provenance &amp; Context</h3>

            <button v-if="event.task_id" type="button" class="jr-conn-row" @click="emit('openTask', event.task_id)">
              <span class="jr-conn-rel">Task</span>
              <span class="jr-conn-label">{{ taskTitle(event.task_id) || event.task_id }}</span>
              <Icon icon="tabler:chevron-right" aria-hidden="true" />
            </button>

            <button v-if="event.supersedes_event_id" type="button" class="jr-conn-row" @click="emit('openEntry', event.supersedes_event_id)">
              <span class="jr-conn-rel rel-supersedes">Supersedes</span>
              <span class="jr-conn-label">{{ event.supersedes_event_id }}</span>
              <Icon icon="tabler:chevron-right" aria-hidden="true" />
            </button>

            <button v-if="event.superseded_by_event_id" type="button" class="jr-conn-row" @click="emit('openEntry', event.superseded_by_event_id)">
              <span class="jr-conn-rel rel-supersedes">Superseded by</span>
              <span class="jr-conn-label">{{ event.superseded_by_event_id }}</span>
              <Icon icon="tabler:chevron-right" aria-hidden="true" />
            </button>

            <div v-if="event.linked_file_paths?.length">
              <div class="jr-label">Linked files</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span v-for="file in event.linked_file_paths" :key="file" class="jr-chip jr-mono" style="font-size:11.5px;">
                  <Icon icon="tabler:file" aria-hidden="true" /> {{ file }}
                </span>
              </div>
            </div>

            <div v-if="event.tags?.length" style="display:flex;gap:6px;flex-wrap:wrap;">
              <span v-for="tag in event.tags" :key="tag" class="jr-chip">#{{ tag }}</span>
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:auto;padding-top:14px;border-top:1px solid var(--p-content-border-color);flex-wrap:wrap;">
            <button v-if="canEdit" type="button" class="jr-btn-primary jr-btn-sm" @click="emit('followUp', 'note', event.task_id)">
              <Icon icon="tabler:plus" aria-hidden="true" /> Add follow-up note
            </button>
            <button type="button" class="jr-btn-secondary jr-btn-sm" @click="emit('openGraph')">
              View in Graph
              <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
            </button>
          </div>
        </template>
      </div>
    </aside>
  </div>
</template>
