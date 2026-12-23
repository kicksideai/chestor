<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { renderMarkdown } from './markdown'
import type { AppendEntryInput, HumanEntryKind, JournalTask } from './types'

const props = defineProps<{
  initialKind: HumanEntryKind
  initialTaskId?: string
  tasks: JournalTask[]
  saving: boolean
}>()

const emit = defineEmits<{
  close: []
  submit: [input: AppendEntryInput]
}>()

const kind = ref<HumanEntryKind>(props.initialKind)
const title = ref('')
const body = ref('')
const taskId = ref(props.initialTaskId || '')
const tagsRaw = ref('')
const preview = ref(false)

const KINDS: Array<{ id: HumanEntryKind; label: string; placeholder: string }> = [
  { id: 'note', label: 'Note', placeholder: 'Quick note or observation…' },
  { id: 'decision', label: 'Decision', placeholder: 'What was decided and why?' },
  { id: 'milestone', label: 'Milestone', placeholder: 'What milestone just landed?' },
  { id: 'checkpoint', label: 'Checkpoint', placeholder: 'Summary of current verified state…' },
  { id: 'blocker', label: 'Blocker', placeholder: 'What is blocked and what unblocks it?' },
  { id: 'finding', label: 'Finding', placeholder: 'What did you observe or verify?' },
  { id: 'handoff', label: 'Handoff', placeholder: 'Context for the next person or agent…' },
]

const currentMeta = computed(() => KINDS.find(k => k.id === kind.value) || KINDS[0])
const previewHtml = computed(() => renderMarkdown(body.value || '*Nothing written yet.*'))
const canSubmit = computed(() => Boolean(title.value.trim()) && !props.saving)

function submit() {
  if (!canSubmit.value) return
  const tags = tagsRaw.value.split(',').map(s => s.trim()).filter(Boolean)
  emit('submit', {
    event_type: kind.value,
    title: title.value.trim(),
    body: body.value.trim() || undefined,
    task_id: taskId.value || undefined,
    tags: tags.length ? tags : undefined,
  })
}
</script>

<template>
  <div class="jr-scrim center" @click="emit('close')">
    <div class="jr-modal" role="dialog" aria-label="Log journal entry" @click.stop>
      <header class="jr-modal-head">
        <strong style="font-family:var(--kx-font-heading);font-size:16px;">Log Journal Entry</strong>
        <button type="button" class="jr-icon-btn" aria-label="Close" @click="emit('close')">
          <Icon icon="tabler:x" aria-hidden="true" />
        </button>
      </header>

      <div class="jr-modal-body">
        <div>
          <label class="jr-label">Entry type</label>
          <div class="jr-pills" role="radiogroup" aria-label="Entry type">
            <button
              v-for="item in KINDS"
              :key="item.id"
              type="button"
              role="radio"
              :aria-checked="kind === item.id"
              :class="['jr-pill', { active: kind === item.id }]"
              @click="kind = item.id"
            >
              {{ item.label }}
            </button>
          </div>
        </div>

        <div>
          <label class="jr-label" for="jr-comp-title">Title</label>
          <input
            id="jr-comp-title"
            v-model="title"
            type="text"
            class="jr-field"
            :placeholder="currentMeta.placeholder"
            @keydown.meta.enter="submit"
            @keydown.ctrl.enter="submit"
          />
        </div>

        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <label class="jr-label" for="jr-comp-body" style="margin:0;">Details (Markdown supported)</label>
            <div class="jr-subtabs">
              <button type="button" :class="['jr-subtab', { active: !preview }]" @click="preview = false">Write</button>
              <button type="button" :class="['jr-subtab', { active: preview }]" @click="preview = true">Preview</button>
            </div>
          </div>
          <div
            v-if="preview"
            class="jr-prose"
            style="min-height:136px;padding:12px;border-radius:var(--kx-radius-6);border:1px solid var(--p-content-border-color);background:var(--kx-surface-1);"
            v-html="previewHtml"
          />
          <textarea
            v-else
            id="jr-comp-body"
            v-model="body"
            class="jr-textarea"
            placeholder="Add rationale, measurements, code snippets, or next steps…"
          />
        </div>

        <div class="jr-two-fields">
          <div>
            <label class="jr-label" for="jr-comp-task">Link to task (optional)</label>
            <select id="jr-comp-task" v-model="taskId" class="jr-select" style="width:100%;">
              <option value="">No linked task</option>
              <option v-for="t in tasks.slice(0, 100)" :key="t.id" :value="t.id">{{ t.title }}</option>
            </select>
          </div>
          <div>
            <label class="jr-label" for="jr-comp-tags">Tags (comma separated)</label>
            <input id="jr-comp-tags" v-model="tagsRaw" type="text" class="jr-field" placeholder="e.g. architecture, release" />
          </div>
        </div>
      </div>

      <footer class="jr-modal-foot">
        <span style="font-size:12px;color:var(--p-text-muted-color);">Saved to journal timeline</span>
        <div style="display:flex;gap:8px;">
          <button type="button" class="jr-btn-secondary" @click="emit('close')">Cancel</button>
          <button type="button" class="jr-btn-primary" :disabled="!canSubmit" @click="submit">
            <Icon :icon="saving ? 'tabler:loader-2' : 'tabler:check'" :class="{ spin: saving }" aria-hidden="true" />
            {{ saving ? 'Publishing…' : `Publish ${currentMeta.label}` }}
          </button>
        </div>
      </footer>
    </div>
  </div>
</template>
