<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import type { ChangeDay } from './attention'
import { agentIdentity } from './agents'
import { authorOf, changeCounts, changeSentence, factTitle, factType } from './facts'
import { kindLabel, relativeAge, semanticKind, shortTime } from './format'
import { renderMarkdown } from './markdown'
import type { JournalEvent } from './types'

const props = defineProps<{
  days: ChangeDay[]
  events: JournalEvent[]
  fresh: number
  visited: boolean
  moreHistory: boolean
  loadingMore: boolean
  initialKind?: string
  taskTitle: (id?: string) => string
  now: number
}>()

const emit = defineEmits<{
  openEntry: [id: string]
  openTask: [id: string]
  openSearch: []
  loadMore: []
}>()

const kindFilter = ref(props.initialKind || 'all')
const authorFilter = ref('all')
const textFilter = ref('')
const expandedIds = ref<Set<string>>(new Set())
const openFolds = ref<Set<string>>(new Set())

watch(() => props.initialKind, (val) => {
  if (val) kindFilter.value = val
})

const KINDS = [
  { id: 'all', label: 'All' },
  { id: 'decision', label: 'Decisions' },
  { id: 'milestone', label: 'Milestones' },
  { id: 'blocker', label: 'Blockers' },
  { id: 'checkpoint', label: 'Checkpoints' },
  { id: 'finding', label: 'Findings' },
  { id: 'handoff', label: 'Handoffs' },
  { id: 'note', label: 'Notes' },
]

const authors = computed(() => {
  const names = new Set<string>()
  for (const e of props.events) {
    const a = authorOf(e)
    if (a) names.add(a)
  }
  return [...names].sort((a, b) => a.localeCompare(b))
})

function matchesFilters(event: JournalEvent): boolean {
  if (kindFilter.value !== 'all') {
    const role = semanticKind(event.event_type)
    const raw = factType(event)
    if (role !== kindFilter.value && raw !== kindFilter.value) return false
  }
  if (authorFilter.value !== 'all' && authorOf(event) !== authorFilter.value) return false
  const q = textFilter.value.trim().toLowerCase()
  if (q) {
    const hay = `${event.title || ''} ${event.body || ''} ${(event.tags || []).join(' ')} ${props.taskTitle(event.task_id)} #${event.seq}`.toLowerCase()
    if (!hay.includes(q)) return false
  }
  return true
}

const filteredDays = computed(() => {
  const filtering = kindFilter.value !== 'all' || authorFilter.value !== 'all' || Boolean(textFilter.value.trim())
  const out: ChangeDay[] = []
  for (const day of props.days) {
    const entries = day.entries.filter(entry => {
      if (entry.kind === 'fact') return matchesFilters(entry.event)
      if (filtering) return false
      return true
    })
    if (entries.length) out.push({ day: day.day, entries })
  }
  return out
})

function isLong(body?: string): boolean {
  return (body || '').length > 280 || (body || '').split('\n').length > 6
}

function toggleExpand(id: string) {
  const next = new Set(expandedIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expandedIds.value = next
}

function toggleFold(key: string) {
  const next = new Set(openFolds.value)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  openFolds.value = next
}

function resetFilters() {
  kindFilter.value = 'all'
  authorFilter.value = 'all'
  textFilter.value = ''
}

function initialsFor(event: JournalEvent): string {
  return event.actor_id ? agentIdentity(event.actor_id).initials : 'JR'
}
</script>

<template>
  <div class="jr-container-narrow">
    <div v-if="visited && fresh > 0" class="jr-banner-stack">
      <div class="jr-card" style="padding:10px 14px;display:flex;align-items:center;gap:8px;border-left:3px solid var(--p-primary-color);">
        <span class="jr-dot st-in_progress" aria-hidden="true" />
        <span style="font-size:13px;font-weight:500;">{{ fresh }} new since your last visit.</span>
      </div>
    </div>

    <div class="jr-filter-bar">
      <div class="jr-filter-row">
        <div class="jr-input-wrap">
          <Icon icon="tabler:search" aria-hidden="true" />
          <input
            v-model="textFilter"
            type="search"
            class="jr-input"
            placeholder="Filter entries, #seq, tags, or decisions…"
            aria-label="Filter timeline entries"
          />
        </div>
        <select v-model="authorFilter" class="jr-select" aria-label="Filter by author">
          <option value="all">All authors</option>
          <option v-for="name in authors" :key="name" :value="name">{{ name }}</option>
        </select>
        <button type="button" class="jr-btn-secondary jr-btn-sm" @click="emit('openSearch')">
          <Icon icon="tabler:sparkles" aria-hidden="true" />
          Search full journal
        </button>
      </div>

      <div class="jr-pills" role="group" aria-label="Filter by entry type">
        <button
          v-for="k in KINDS"
          :key="k.id"
          type="button"
          :class="['jr-pill', { active: kindFilter === k.id }]"
          @click="kindFilter = k.id"
        >
          {{ k.label }}
        </button>
      </div>
    </div>

    <EmptyState
      v-if="!filteredDays.length"
      icon="tabler:notes"
      title="No matching entries"
      hint="Try clearing your filters or run a full-journal search."
      cta="Reset filters"
      @cta="resetFilters"
    />

    <section v-for="group in filteredDays" :key="group.day" class="jr-day-group">
      <div class="jr-day-head">
        <span class="jr-day-title">{{ group.day }}</span>
        <span class="jr-day-line" aria-hidden="true" />
        <span class="jr-day-count jr-tnum">{{ group.entries.length }} {{ group.entries.length === 1 ? 'item' : 'items' }}</span>
      </div>

      <div class="jr-feed">
        <template v-for="entry in group.entries" :key="entry.key">
          <article v-if="entry.kind === 'fact'" :class="['jr-entry-card', { fresh: entry.fresh }]">
            <div class="jr-entry-top">
              <div class="jr-entry-badges">
                <span :class="['jr-kind', `kind-${semanticKind(entry.event.event_type)}`]">
                  {{ kindLabel(entry.event.event_type) }}
                </span>
                <span v-for="tag in (entry.event.tags || []).slice(0, 3)" :key="tag" class="jr-chip" style="font-size:11px;padding:1px 7px;">
                  #{{ tag }}
                </span>
              </div>
              <span class="jr-mono" style="font-size:11.5px;color:var(--p-text-muted-color);">
                #{{ entry.event.seq.toLocaleString() }} · {{ shortTime(entry.event.ts) }}
              </span>
            </div>

            <h2 class="jr-entry-title" @click="emit('openEntry', entry.event.id)">
              {{ factTitle(entry.event, taskTitle) }}
            </h2>

            <template v-if="entry.event.body && entry.event.body.trim() !== factTitle(entry.event, taskTitle)">
              <div
                :class="['jr-prose', { 'jr-prose-collapsed': isLong(entry.event.body) && !expandedIds.has(entry.event.id) }]"
                v-html="renderMarkdown(entry.event.body)"
              />
              <button
                v-if="isLong(entry.event.body)"
                type="button"
                class="jr-btn-ghost"
                style="margin-top:6px;padding-left:0;color:var(--p-primary-color);"
                @click="toggleExpand(entry.event.id)"
              >
                {{ expandedIds.has(entry.event.id) ? 'Show less' : 'Read full entry' }}
              </button>
            </template>

            <div class="jr-entry-foot">
              <div class="jr-entry-meta">
                <span v-if="authorOf(entry.event)" class="jr-author">
                  <span class="jr-avatar">{{ initialsFor(entry.event) }}</span>
                  {{ authorOf(entry.event) }}
                </span>
                <span>{{ relativeAge(entry.event.ts, now) }}</span>
                <button
                  v-if="entry.event.task_id"
                  type="button"
                  class="jr-chip jr-chip-link"
                  @click="emit('openTask', entry.event.task_id)"
                >
                  <Icon icon="tabler:git-branch" aria-hidden="true" />
                  <span>{{ taskTitle(entry.event.task_id) || entry.event.task_id }}</span>
                </button>
              </div>
              <button type="button" class="jr-btn-ghost" @click="emit('openEntry', entry.event.id)">
                Inspect
                <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
              </button>
            </div>
          </article>

          <div v-else :class="['jr-fold-card', { open: openFolds.has(entry.key) }]">
            <button type="button" class="jr-fold-head" :aria-expanded="openFolds.has(entry.key)" @click="toggleFold(entry.key)">
              <Icon icon="tabler:chevron-right" aria-hidden="true" />
              <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                <strong v-if="entry.taskId && taskTitle(entry.taskId)" style="color:var(--p-text-color);font-weight:500;">
                  {{ taskTitle(entry.taskId) }} ·
                </strong>
                {{ changeCounts(entry.events) }}
              </span>
              <span class="jr-tnum" style="font-size:11.5px;">{{ relativeAge(entry.at, now) }}</span>
            </button>
            <ul v-if="openFolds.has(entry.key)" class="jr-fold-list">
              <li v-for="ev in entry.events" :key="ev.id">
                <span>{{ changeSentence(ev, taskTitle) }}</span>
                <small>{{ [authorOf(ev), relativeAge(ev.ts, now)].filter(Boolean).join(' · ') }}</small>
              </li>
              <li v-if="entry.taskId">
                <button type="button" class="jr-btn-ghost" style="padding-left:0;color:var(--p-primary-color);" @click="emit('openTask', entry.taskId)">
                  Open task branch
                </button>
              </li>
            </ul>
          </div>
        </template>
      </div>
    </section>

    <div v-if="moreHistory" style="display:flex;justify-content:center;margin-top:8px;">
      <button type="button" class="jr-btn-secondary" :disabled="loadingMore" @click="emit('loadMore')">
        <Icon :icon="loadingMore ? 'tabler:loader-2' : 'tabler:history'" :class="{ spin: loadingMore }" aria-hidden="true" />
        {{ loadingMore ? 'Loading earlier entries…' : 'Load earlier entries' }}
      </button>
    </div>
  </div>
</template>
