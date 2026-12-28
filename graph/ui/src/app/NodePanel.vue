<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { COLOR_CHOICES } from './color-choices'
import { renderMarkdown } from './markdown'
import { parseHandles, type HandleDef } from './graph-sync'
import MaterialCard from './MaterialCard.vue'
import type { GraphMaterial, GraphNode, GraphTypeDef } from './types'

const props = defineProps<{
  readOnly?: boolean
  node: GraphNode
  nodeTypes: GraphTypeDef[]
  materialTypes: GraphTypeDef[]
  materials: GraphMaterial[]
  hasChildren: boolean
  expanded: boolean
  applyUpdate?: (patch: Record<string, unknown>) => Promise<boolean> | boolean | void
}>()
const emit = defineEmits<{
  (e: 'delete'): void
  (e: 'material-add', kind: string): void
  (e: 'component-ref-add', kind: string): void
  (e: 'material-update', payload: { id: string; patch: Record<string, unknown> }): void
  (e: 'material-remove', id: string): void
  (e: 'drill'): void
  (e: 'toggle-expand'): void
  (e: 'collapse'): void
  (e: 'close'): void
}>()

const editing = ref<'name' | 'description' | null>(null)
const editVal = ref('')
const tagDraft = ref('')
const showAddMat = ref(false)
const styleOpen = ref(false)
const openMats = ref<Set<string>>(new Set())

function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canonicalJson(v)}`).join(',')}}`
  }
  return JSON.stringify(value)
}

// Local optimistic mirrors per mutable field so rapid back-to-back edits build
// on the latest local intent while earlier /apply mutations are still in flight.
const localName = ref(props.node.name)
const localDescription = ref(props.node.description || '')
const localType = ref(props.node.type)
const localTags = ref<string[]>([...(props.node.tags || [])])
const localProps = ref<Record<string, unknown>>({ ...(props.node.properties || {}) })

interface PendingEntry<T> {
  id: number
  key: string
  value: T
}

let nextCommitId = 0
let nodeGeneration = 0

const pendingNames: Array<PendingEntry<string>> = []
const pendingDescriptions: Array<PendingEntry<string>> = []
const pendingTypes: Array<PendingEntry<string>> = []
const pendingTags: Array<PendingEntry<string[]>> = []
const pendingProps: Array<PendingEntry<Record<string, unknown>>> = []

function acknowledgePending<T>(queue: Array<PendingEntry<T>>, key: string): boolean {
  const idx = queue.findIndex(entry => entry.key === key)
  if (idx >= 0) queue.splice(0, idx + 1)
  return queue.length === 0
}

function commitField<T>(
  queue: Array<PendingEntry<T>>,
  key: string,
  value: T,
  patch: Record<string, unknown>,
  syncLocal: (next: T) => void,
  serverValue: () => T,
) {
  const commitId = ++nextCommitId
  const commitGen = nodeGeneration
  queue.push({ id: commitId, key, value })
  syncLocal(value)
  const settle = (ok: boolean) => {
    if (nodeGeneration !== commitGen) return
    const idx = queue.findIndex(entry => entry.id === commitId)
    if (idx >= 0) queue.splice(idx, 1)
    if (!ok) {
      syncLocal(queue.length ? queue[queue.length - 1].value : serverValue())
    }
  }
  if (!props.applyUpdate) {
    settle(false)
    return
  }
  try {
    const result = props.applyUpdate(patch)
    if (result === false) {
      settle(false)
    } else if (result === true) {
      settle(true)
    } else if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
      Promise.resolve(result).then(
        ok => { settle(ok !== false) },
        () => { settle(false) },
      )
    }
  } catch {
    settle(false)
  }
}

// A freshly attached material opens for editing; everything else stays folded.
watch(() => props.materials.length, (len, prev) => {
  if (len > (prev ?? 0)) {
    const last = props.materials[props.materials.length - 1]
    if (last) openMats.value = new Set([...openMats.value, last.id])
  }
})
watch(() => props.node.id, () => {
  nodeGeneration += 1
  openMats.value = new Set()
  styleOpen.value = false
  editing.value = null
  tagDraft.value = ''
  pendingNames.length = 0
  pendingDescriptions.length = 0
  pendingTypes.length = 0
  pendingTags.length = 0
  pendingProps.length = 0
  localName.value = props.node.name
  localDescription.value = props.node.description || ''
  localType.value = props.node.type
  localTags.value = [...(props.node.tags || [])]
  localProps.value = { ...(props.node.properties || {}) }
})
watch(
  () => props.node.name,
  (next) => { if (acknowledgePending(pendingNames, next)) localName.value = next },
)
watch(
  () => props.node.description || '',
  (next) => { if (acknowledgePending(pendingDescriptions, next)) localDescription.value = next },
)
watch(
  () => props.node.type,
  (next) => { if (acknowledgePending(pendingTypes, next)) localType.value = next },
)
watch(
  () => canonicalJson(props.node.tags || []),
  (key) => { if (acknowledgePending(pendingTags, key)) localTags.value = [...(props.node.tags || [])] },
)
watch(
  () => canonicalJson(props.node.properties || {}),
  (key) => { if (acknowledgePending(pendingProps, key)) localProps.value = { ...(props.node.properties || {}) } },
)

const props_ = computed(() => localProps.value)
const accent = computed(() => String(props_.value.accent || props_.value.color || nodeTypeColor(localType.value)))
const borderStyle = computed(() => String(props_.value.style || 'solid'))
const animation = computed(() => String(props_.value.animation || ''))
const width = computed(() => Number(props_.value.width || 210))
const radius = computed(() => Number(props_.value.radius ?? 6))

const sortedNodeTypes = computed(() => [...props.nodeTypes].sort((a, b) => (a.title || a.id).localeCompare(b.title || b.id)))
const matTypesForNode = computed(() => props.materialTypes.filter(d => !d.targets || d.targets.includes('node')))

function nodeTypeColor(type: string): string {
  // Decorative domain fallback for a node category, not a success state.
  return String(props.nodeTypes.find(d => d.id === type)?.color || 'var(--p-primary-color)')
}

function startEdit(field: 'name' | 'description', value: string) { editing.value = field; editVal.value = value }
function saveEdit(field: 'name' | 'description') {
  if (editing.value !== field) return
  editing.value = null
  if (field === 'name') {
    if (editVal.value === localName.value) return
    const next = editVal.value
    commitField(pendingNames, next, next, { name: next }, v => { localName.value = v }, () => props.node.name)
    return
  }
  if (editVal.value === localDescription.value) return
  const next = editVal.value
  commitField(pendingDescriptions, next, next, { description: next }, v => { localDescription.value = v }, () => props.node.description || '')
}
function setType(type: string) {
  if (type === localType.value) return
  commitField(pendingTypes, type, type, { type }, v => { localType.value = v }, () => props.node.type)
}
function commitProperties(next: Record<string, unknown>) {
  const snapshot = { ...next }
  commitField(
    pendingProps,
    canonicalJson(snapshot),
    snapshot,
    { properties: snapshot },
    v => { localProps.value = { ...v } },
    () => ({ ...(props.node.properties || {}) }),
  )
}
function setProp(key: string, value: unknown) { commitProperties({ ...props_.value, [key]: value }) }

function addTag() {
  const t = tagDraft.value.trim()
  if (!t) return
  if (!localTags.value.includes(t)) {
    const next = [...localTags.value, t]
    commitField(
      pendingTags,
      canonicalJson(next),
      next,
      { tags: next },
      v => { localTags.value = [...v] },
      () => [...(props.node.tags || [])],
    )
  }
  tagDraft.value = ''
}
function removeTag(t: string) {
  const next = localTags.value.filter(x => x !== t)
  if (next.length === localTags.value.length) return
  commitField(
    pendingTags,
    canonicalJson(next),
    next,
    { tags: next },
    v => { localTags.value = [...v] },
    () => [...(props.node.tags || [])],
  )
}

// ── Ports ──
function getHandles(): HandleDef[] { return parseHandles(props_.value.handles) }
function portCount(side: string): number { return getHandles().filter(h => h.side === side).length }
function counter(side: string): number {
  const c = props_.value[`_port_${side}`]
  return typeof c === 'number' ? c : portCount(side)
}
function addPort(side: HandleDef['side']) {
  const list = [...getHandles()]
  const n = counter(side)
  const type: HandleDef['type'] = side === 'top' || side === 'left' ? 'target' : 'source'
  list.push({ id: `${side}-${n}`, type, side })
  commitProperties({ ...props_.value, handles: JSON.stringify(list), [`_port_${side}`]: n + 1 })
}
function removePort(side: HandleDef['side']) {
  const list = [...getHandles()]
  const sideHandles = list.filter(h => h.side === side)
  if (!sideHandles.length) return
  const last = sideHandles[sideHandles.length - 1]
  const idx = list.findIndex(h => h.id === last.id)
  if (idx >= 0) list.splice(idx, 1)
  commitProperties({ ...props_.value, handles: JSON.stringify(list), [`_port_${side}`]: counter(side) })
}

// ── Materials ──
function addMaterial(kind: string) { showAddMat.value = false; emit('material-add', kind) }
function componentRefKind(): string {
  return matTypesForNode.value.find(d => d.id === 'reference')?.id
    || matTypesForNode.value.find(d => d.id === 'component')?.id
    || matTypesForNode.value[0]?.id
    || 'reference'
}
function toggleMat(id: string) {
  const next = new Set(openMats.value)
  if (next.has(id)) next.delete(id); else next.add(id)
  openMats.value = next
}

const ANIMS = ['', 'pulse', 'glow', 'blink', 'breathe', 'shake']
const SIDES: Array<{ k: HandleDef['side']; l: string }> = [
  { k: 'top', l: 'T' }, { k: 'left', l: 'L' }, { k: 'right', l: 'R' }, { k: 'bottom', l: 'B' },
]
</script>

<template>
  <div class="kg-panel-inner">
    <div v-if="readOnly" class="kg-hdr">
      <div class="kg-hdr-top"><span class="kg-kicker">Node</span><button class="kg-x" aria-label="Close node inspector" @click="emit('close')">×</button></div>
      <h3 class="kg-editable-title">{{ node.name }}</h3>
      <div class="kg-desc-preview" v-html="renderMarkdown(node.description || node.name)" />
      <p class="kg-muted">Read only</p>
    </div>
    <template v-else>
    <div class="kg-hdr" :style="{ borderLeftColor: accent }">
      <div class="kg-hdr-top">
        <span class="kg-hdr-dot" :style="{ background: accent }"></span>
        <select class="kg-type-sel" :value="localType" @change="setType(($event.target as HTMLSelectElement).value)">
          <option v-for="d in sortedNodeTypes" :key="d.id" :value="d.id">{{ d.title || d.id }}</option>
          <option v-if="!sortedNodeTypes.length" value="note">note</option>
        </select>
        <button class="kg-x kg-x--chev" title="Hide inspector" aria-label="Hide inspector" @click="emit('collapse')">»</button>
        <button class="kg-x" title="Close" aria-label="Close node inspector" @click="emit('close')">×</button>
      </div>
      <div v-if="editing === 'name'" class="kg-editrow">
        <input class="kg-input kg-title-input" v-model="editVal" @keyup.enter="saveEdit('name')" @blur="saveEdit('name')" autofocus />
      </div>
      <div v-else class="kg-editable-title" role="button" tabindex="0" @click="startEdit('name', localName)" @keydown.enter="startEdit('name', localName)" @keydown.space.prevent="startEdit('name', localName)">{{ localName }}</div>
      <div v-if="editing === 'description'" class="kg-editrow">
        <textarea class="kg-textarea" rows="4" v-model="editVal" @blur="saveEdit('description')" autofocus></textarea>
      </div>
      <div v-else class="kg-desc-preview" role="button" tabindex="0" @click="startEdit('description', localDescription)" @keydown.enter="startEdit('description', localDescription)" @keydown.space.prevent="startEdit('description', localDescription)"
        v-html="localDescription ? renderMarkdown(localDescription) : '<em>add description…</em>'"></div>
    </div>

    <div v-if="hasChildren" class="kg-row">
      <button class="kg-btn kg-btn--ghost" @click="emit('toggle-expand')">{{ expanded ? 'Collapse' : 'Expand' }}</button>
      <button class="kg-btn kg-btn--ghost" @click="emit('drill')">Open ›</button>
    </div>

    <button class="kg-disclosure" :class="{ open: styleOpen }" @click="styleOpen = !styleOpen">
      <span>Style</span>
      <span class="kg-disclosure-meta">
        <span class="kg-swatch kg-swatch--peek" :style="{ background: accent }"></span>
      </span>
      <span class="kg-disclosure-chevron">›</span>
    </button>
    <div v-if="styleOpen" class="kg-disclosure-body">
      <div class="kg-colorrow">
        <button v-for="c in COLOR_CHOICES" :key="c.value" class="kg-swatch" :class="{ active: accent === c.value }" :style="{ background: c.value }" :aria-label="`Use node color ${c.label}`" @click="setProp('accent', c.value)"></button>
      </div>
      <div class="kg-inline-field">
        <span class="kg-mini-label">Border</span>
        <button class="kg-chip" :class="{ active: borderStyle === 'solid' }" @click="setProp('style', 'solid')">solid</button>
        <button class="kg-chip" :class="{ active: borderStyle === 'dashed' }" @click="setProp('style', 'dashed')">dashed</button>
      </div>
      <div class="kg-inline-field kg-wrap">
        <span class="kg-mini-label">Animate</span>
        <button v-for="a in ANIMS" :key="a" class="kg-chip" :class="{ active: animation === a }" @click="setProp('animation', a)">{{ a || 'none' }}</button>
      </div>
      <div class="kg-slider-row">
        <span class="kg-mini-label">W</span>
        <input type="range" min="150" max="640" step="10" :value="width" @input="setProp('width', Number(($event.target as HTMLInputElement).value))" />
        <span class="kg-slider-val">{{ width }}</span>
        <span class="kg-mini-label">R</span>
        <input type="range" min="0" max="30" step="2" :value="radius" @input="setProp('radius', Number(($event.target as HTMLInputElement).value))" />
        <span class="kg-slider-val">{{ radius }}</span>
      </div>
    </div>

    <div class="kg-inline-field">
      <span class="kg-mini-label">Ports</span>
      <div class="kg-ports">
        <div v-for="s in SIDES" :key="s.k" class="kg-port-cell">
          <button class="kg-mini" :aria-label="`Remove ${s.k} port`" @click="removePort(s.k)">−</button>
          <span class="kg-port-n">{{ portCount(s.k) }}</span>
          <button class="kg-mini" :aria-label="`Add ${s.k} port`" @click="addPort(s.k)">+</button>
          <span class="kg-port-lbl">{{ s.l }}</span>
        </div>
      </div>
    </div>

    <label class="kg-label">Tags</label>
    <div class="kg-tags-edit">
      <span v-for="t in localTags" :key="t" class="kg-tagchip">{{ t }}<button class="kg-tagx" :aria-label="`Remove tag ${t}`" @click="removeTag(t)">×</button></span>
    </div>
    <input class="kg-input kg-small" v-model="tagDraft" placeholder="add tag + Enter" @keyup.enter="addTag" />

    <div class="kg-section-head">
      <span>Materials</span>
      <button class="kg-mini kg-mini--wide" title="Attach a workspace component reference" @click="emit('component-ref-add', componentRefKind())">+ Component ref</button>
      <div class="kg-add-wrap">
        <button class="kg-mini" :title="matTypesForNode.length ? 'Attach material' : 'No material types — open Types'" aria-label="Attach material" @click="showAddMat = !showAddMat">+</button>
        <div v-if="showAddMat" class="kg-add-menu">
          <button v-for="d in matTypesForNode" :key="d.id" class="kg-add-item" @click="addMaterial(d.id)">{{ d.title || d.id }}</button>
          <div v-if="!matTypesForNode.length" class="kg-add-empty">no material types</div>
        </div>
      </div>
    </div>
    <div class="kg-materials">
      <MaterialCard
        v-for="mat in materials"
        :key="mat.id"
        :material="mat"
        :material-types="materialTypes"
        :expanded="openMats.has(mat.id)"
        @toggle="toggleMat(mat.id)"
        @update="(patch) => emit('material-update', { id: mat.id, patch })"
        @remove="emit('material-remove', mat.id)"
      />
      <EmptyState v-if="!materials.length" icon="tabler:paperclip" title="No materials yet" />
    </div>

    <button class="kg-btn kg-danger kg-block" @click="emit('delete')">Delete node</button>
    </template>
  </div>
</template>
