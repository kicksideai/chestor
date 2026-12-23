<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps<{
  digest: string
  saving: boolean
}>()

const emit = defineEmits<{
  close: []
  save: [body: string]
}>()

const text = ref(props.digest)

function submit() {
  if (!text.value.trim() || props.saving) return
  emit('save', text.value.trim())
}
</script>

<template>
  <div class="jr-scrim center" @click="emit('close')">
    <div class="jr-modal" role="dialog" aria-label="Edit executive summary" @click.stop>
      <header class="jr-modal-head">
        <strong style="font-family:var(--kx-font-heading);font-size:16px;">Edit Executive Summary</strong>
        <button type="button" class="jr-icon-btn" aria-label="Close" @click="emit('close')">
          <Icon icon="tabler:x" aria-hidden="true" />
        </button>
      </header>

      <div class="jr-modal-body">
        <div>
          <label class="jr-label" for="jr-digest-text">Current summary (Markdown supported)</label>
          <textarea
            id="jr-digest-text"
            v-model="text"
            class="jr-textarea"
            style="min-height:180px;"
            placeholder="Summarize where the project stands, key decisions, and what happens next…"
          />
        </div>
      </div>

      <footer class="jr-modal-foot">
        <span style="font-size:12px;color:var(--p-text-muted-color);">Shown at the top of Brief and Preview cards</span>
        <div style="display:flex;gap:8px;">
          <button type="button" class="jr-btn-secondary" @click="emit('close')">Cancel</button>
          <button type="button" class="jr-btn-primary" :disabled="!text.trim() || saving" @click="submit">
            <Icon :icon="saving ? 'tabler:loader-2' : 'tabler:check'" :class="{ spin: saving }" aria-hidden="true" />
            {{ saving ? 'Saving…' : 'Save summary' }}
          </button>
        </div>
      </footer>
    </div>
  </div>
</template>
