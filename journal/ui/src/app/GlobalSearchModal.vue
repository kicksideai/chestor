<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { factTitle } from './facts'
import { kindLabel, semanticKind, statusLabel } from './format'
import { plainSnippet } from './markdown'
import type { JournalEvent, JournalTask } from './types'

defineProps<{
  query: string
  searchMode: 'semantic' | 'text'
  matchedTasks: JournalTask[]
  matchedFacts: JournalEvent[]
  searching: boolean
  searchError: string
  taskTitle: (id?: string) => string
}>()

const emit = defineEmits<{
  'update:query': [value: string]
  'update:searchMode': [value: 'semantic' | 'text']
  openEntry: [id: string]
  openTask: [id: string]
  close: []
}>()

const inputEl = ref<HTMLInputElement | null>(null)
onMounted(() => void nextTick(() => inputEl.value?.focus()))
</script>

<template>
  <div class="jr-scrim center" @click="emit('close')">
    <div class="jr-modal" role="dialog" aria-label="Search journal" @click.stop>
      <div style="padding:12px 16px;border-bottom:1px solid var(--p-content-border-color);display:flex;align-items:center;gap:10px;">
        <Icon icon="tabler:search" style="width:16px;height:16px;color:var(--p-text-muted-color);flex-shrink:0;" aria-hidden="true" />
        <input
          ref="inputEl"
          type="search"
          :value="query"
          placeholder="Search entries, decisions, tasks, or commits…"
          aria-label="Search journal"
          style="flex:1;border:0;background:none;font-size:14.5px;outline:none;color:var(--p-text-color);"
          @input="emit('update:query', ($event.target as HTMLInputElement).value)"
        />
        <div class="jr-subtabs">
          <button type="button" :class="['jr-subtab', { active: searchMode === 'semantic' }]" @click="emit('update:searchMode', 'semantic')">
            Smart
          </button>
          <button type="button" :class="['jr-subtab', { active: searchMode === 'text' }]" @click="emit('update:searchMode', 'text')">
            Exact
          </button>
        </div>
        <button type="button" class="jr-icon-btn" aria-label="Close search" @click="emit('close')">
          <Icon icon="tabler:x" aria-hidden="true" />
        </button>
      </div>

      <div class="jr-modal-body" style="padding:12px 14px;gap:14px;">
        <p v-if="searchError" style="margin:0;color:var(--jr-blocker);font-size:13px;">{{ searchError }}</p>
        <div v-else-if="searching" class="kx-loading">
          <Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Searching…
        </div>
        <p v-else-if="!query.trim()" style="margin:6px 8px;color:var(--p-text-muted-color);font-size:13px;">
          Type a phrase to search across journal entries and tasks by meaning or exact text.
        </p>
        <template v-else>
          <div v-if="matchedFacts.length">
            <div class="jr-label" style="padding:0 10px;">Journal Entries</div>
            <button v-for="fact in matchedFacts.slice(0, 8)" :key="fact.id" type="button" class="jr-search-row" @click="emit('openEntry', fact.id)">
              <span :class="['jr-kind', `kind-${semanticKind(fact.event_type)}`]">{{ kindLabel(fact.event_type) }}</span>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13.5px;font-weight:600;color:var(--p-text-color);">{{ factTitle(fact, taskTitle) }}</div>
                <div v-if="fact.body" style="font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                  {{ plainSnippet(fact.body, 110) }}
                </div>
              </div>
              <span class="jr-mono" style="font-size:11px;color:var(--p-text-muted-color);flex-shrink:0;">#{{ fact.seq.toLocaleString() }}</span>
            </button>
          </div>

          <div v-if="matchedTasks.length">
            <div class="jr-label" style="padding:0 10px;">Tasks</div>
            <button v-for="task in matchedTasks.slice(0, 6)" :key="task.id" type="button" class="jr-search-row" @click="emit('openTask', task.id)">
              <span :class="['jr-status', `st-${task.status}`]">{{ statusLabel(task.status) }}</span>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13.5px;font-weight:600;color:var(--p-text-color);">{{ task.title }}</div>
                <div v-if="task.description" style="font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                  {{ plainSnippet(task.description, 110) }}
                </div>
              </div>
            </button>
          </div>

          <p v-if="!matchedFacts.length && !matchedTasks.length" style="margin:6px 8px;color:var(--p-text-muted-color);font-size:13px;">
            Nothing matched “{{ query }}”. Try a broader phrase or switch between Smart and Exact mode.
          </p>
        </template>
      </div>
    </div>
  </div>
</template>
