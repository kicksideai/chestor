<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { kindLabel, relativeAge, semanticKind, statusLabel } from './format'
import type { SemanticKind } from './format'
import { buildGraphScene, neighborhoodOf } from './graphLayout'
import type { EdgeTone } from './graphLayout'
import { renderMarkdown } from './markdown'
import type { GraphWindow, JournalGraph } from './types'

const props = defineProps<{
  graphs: JournalGraph[]
  activeGraphId: string
  graphWindow: GraphWindow | null
  loading: boolean
  error: string
  now: number
}>()

const emit = defineEmits<{
  selectGraph: [id: string]
  openEntry: [id: string]
  openTask: [id: string]
}>()

const stageEl = ref<HTMLElement | null>(null)
const kindFilter = ref<'all' | SemanticKind>('all')
const focusHop = ref(false)
const selectedNodeId = ref('')
const zoom = ref(0.95)
const pan = ref({ x: 20, y: 24 })

let drag: { x: number; y: number; px: number; py: number } | null = null
let resizeObserver: ResizeObserver | undefined

const scene = computed(() => buildGraphScene(props.graphWindow?.nodes || [], props.graphWindow?.edges || [], 24))

watch(scene, (val) => {
  if (!val.cards.length) { selectedNodeId.value = ''; return }
  if (!val.cards.some(c => c.node.id === selectedNodeId.value)) {
    selectedNodeId.value = val.cards[0].node.id
  }
}, { immediate: true })

const visibleCards = computed(() => kindFilter.value === 'all'
  ? scene.value.cards
  : scene.value.cards.filter(c => c.role === kindFilter.value))

const visibleIds = computed(() => new Set(visibleCards.value.map(c => c.node.id)))
const visibleEdges = computed(() => scene.value.edges.filter(e => visibleIds.value.has(e.from) && visibleIds.value.has(e.to)))
const hop = computed(() => neighborhoodOf(selectedNodeId.value, visibleEdges.value))
const selectedCard = computed(() => scene.value.cards.find(c => c.node.id === selectedNodeId.value) || visibleCards.value[0] || null)

const cardMap = computed(() => new Map(scene.value.cards.map(c => [c.node.id, c])))
const incoming = computed(() => selectedCard.value ? scene.value.edges.filter(e => e.to === selectedCard.value!.node.id) : [])
const outgoing = computed(() => selectedCard.value ? scene.value.edges.filter(e => e.from === selectedCard.value!.node.id) : [])

const activeGraph = computed(() => props.graphs.find(g => g.id === props.activeGraphId) || props.graphWindow?.graph || null)

function roleAccent(role: SemanticKind): string {
  switch (role) {
    case 'decision':
    case 'rule': return 'var(--jr-decision)'
    case 'milestone': return 'var(--jr-milestone)'
    case 'blocker': return 'var(--jr-blocker)'
    case 'checkpoint': return 'var(--jr-checkpoint)'
    case 'finding': return 'var(--jr-finding)'
    case 'handoff': return 'var(--jr-handoff)'
    case 'task': return 'var(--p-primary-color)'
    default: return 'var(--p-text-muted-color)'
  }
}

function edgeStroke(tone: EdgeTone): string {
  switch (tone) {
    case 'blocks': return 'var(--jr-blocker)'
    case 'decides': return 'var(--jr-decision)'
    case 'supports': return 'var(--jr-milestone)'
    case 'supersedes': return 'var(--jr-handoff)'
    default: return 'var(--kx-border-strong)'
  }
}

function linkedTaskId(nodeId: string): string | null {
  return /^task:/i.test(nodeId) ? nodeId.replace(/^task:/i, '') : null
}

function linkedEventId(nodeId: string, attrs?: Record<string, unknown>): string | null {
  if (/^event:/i.test(nodeId)) return nodeId.replace(/^event:/i, '')
  const raw = attrs?.event_id
  return typeof raw === 'string' && raw ? raw : null
}

function stepZoom(delta: number) {
  zoom.value = Math.max(0.45, Math.min(1.6, +(zoom.value + delta).toFixed(2)))
}

function fitView() {
  const el = stageEl.value
  if (!el || !scene.value.width) {
    zoom.value = 0.95
    pan.value = { x: 24, y: 24 }
    return
  }
  const padX = el.clientWidth < 520 ? 28 : 64
  const availW = Math.max(240, el.clientWidth - padX)
  const availH = Math.max(240, el.clientHeight - 84)
  const fit = Math.min(0.96, availW / scene.value.width, availH / scene.value.height)
  zoom.value = Math.max(0.32, +fit.toFixed(2))
  pan.value = {
    x: Math.max(16, Math.round((el.clientWidth - scene.value.width * zoom.value) / 2)),
    y: Math.max(44, Math.round((el.clientHeight - scene.value.height * zoom.value) / 2)),
  }
}

watch(stageEl, (el) => {
  resizeObserver?.disconnect()
  if (el && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => fitView())
    resizeObserver.observe(el)
  }
  if (el) fitView()
}, { immediate: true })
watch(() => scene.value.width, () => fitView())

function onPointerDown(event: PointerEvent) {
  const target = event.target as HTMLElement | null
  if (target?.closest('.jr-gnode, .jr-graph-hud')) return
  drag = { x: event.clientX, y: event.clientY, px: pan.value.x, py: pan.value.y }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp, { once: true })
}
function onPointerMove(event: PointerEvent) {
  if (!drag) return
  pan.value = { x: drag.px + (event.clientX - drag.x), y: drag.py + (event.clientY - drag.y) }
}
function onPointerUp() {
  drag = null
  window.removeEventListener('pointermove', onPointerMove)
}
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  resizeObserver?.disconnect()
})

const KINDS: Array<{ id: 'all' | SemanticKind; label: string }> = [
  { id: 'all', label: 'All types' },
  { id: 'decision', label: 'Decisions' },
  { id: 'task', label: 'Tasks' },
  { id: 'blocker', label: 'Blockers' },
  { id: 'milestone', label: 'Milestones' },
  { id: 'finding', label: 'Findings' },
  { id: 'rule', label: 'Rules' },
]
</script>

<template>
  <section class="jr-graph-shell" aria-label="Knowledge and decision graph">
    <div class="jr-graph-bar">
      <div class="jr-graph-bar-group">
        <select
          v-if="graphs.length"
          class="jr-select"
          :value="activeGraphId"
          aria-label="Choose graph"
          @change="emit('selectGraph', ($event.target as HTMLSelectElement).value)"
        >
          <option v-for="g in graphs" :key="g.id" :value="g.id">
            {{ g.title }} ({{ g.node_count.toLocaleString() }})
          </option>
        </select>

        <div class="jr-pills">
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

      <div class="jr-graph-bar-group">
        <button type="button" :class="['jr-pill', { active: focusHop }]" @click="focusHop = !focusHop">
          <Icon icon="tabler:focus-2" aria-hidden="true" />
          Focus 1-hop
        </button>
      </div>
    </div>

    <div v-if="loading && !scene.cards.length" class="kx-loading kx-loading-centered" style="flex:1;">
      <div class="kx-loading-inner"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /> Loading relationship map…</div>
    </div>
    <EmptyState v-else-if="error" icon="tabler:alert-triangle" title="Could not load graph" :hint="error" style="flex:1;justify-content:center;" />
    <EmptyState v-else-if="!scene.cards.length" icon="tabler:topology-star-3" title="No connected records yet" hint="As decisions, tasks, and evidence are linked, their relationships appear here." style="flex:1;justify-content:center;" />

    <div v-else class="jr-graph-work">
      <div ref="stageEl" class="jr-graph-stage" @pointerdown="onPointerDown">
        <div class="jr-graph-note jr-tnum">
          Showing {{ visibleCards.length }} connected records
          <template v-if="activeGraph && activeGraph.node_count > visibleCards.length">
            (of {{ activeGraph.node_count.toLocaleString() }} in {{ activeGraph.title }})
          </template>
        </div>

        <div class="jr-graph-vp" :style="{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }">
          <svg class="jr-graph-svg" :width="scene.width" :height="scene.height" :viewBox="`0 0 ${scene.width} ${scene.height}`">
            <defs>
              <marker
                v-for="tone in (['blocks', 'decides', 'supports', 'supersedes', 'part_of'] as EdgeTone[])"
                :key="tone"
                :id="`jr-arrow-${tone}`"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" :fill="edgeStroke(tone)" />
              </marker>
            </defs>

            <g v-for="edge in visibleEdges" :key="edge.id">
              <path
                :class="['jr-edge-path', { hi: hop.edges.has(edge.id), dimmed: focusHop && !hop.edges.has(edge.id) }]"
                :d="edge.path"
                :stroke="edgeStroke(edge.tone)"
                :stroke-dasharray="edge.tone === 'blocks' ? '5 4' : undefined"
                :marker-end="`url(#jr-arrow-${edge.tone})`"
              />
              <template v-if="!focusHop || hop.edges.has(edge.id)">
                <rect
                  :x="edge.labelX - edge.pillWidth / 2"
                  :y="edge.labelY - 10"
                  :width="edge.pillWidth"
                  height="20"
                  rx="10"
                  fill="var(--p-content-background)"
                  :stroke="hop.edges.has(edge.id) ? edgeStroke(edge.tone) : 'var(--p-content-border-color)'"
                  stroke-width="1"
                />
                <text
                  :x="edge.labelX"
                  :y="edge.labelY + 3.5"
                  text-anchor="middle"
                  :fill="hop.edges.has(edge.id) ? edgeStroke(edge.tone) : 'var(--p-text-muted-color)'"
                  class="jr-edge-text"
                >
                  {{ edge.label }}
                </text>
              </template>
            </g>
          </svg>

          <button
            v-for="card in visibleCards"
            :key="card.node.id"
            type="button"
            :class="['jr-gnode', { selected: selectedCard?.node.id === card.node.id, dimmed: focusHop && !hop.nodes.has(card.node.id) }]"
            :style="{ left: `${card.x}px`, top: `${card.y}px`, '--node-accent': roleAccent(card.role) }"
            @click="selectedNodeId = card.node.id"
          >
            <div class="jr-gnode-head">
              <span class="jr-gnode-kind">{{ kindLabel(card.node.kind) }}</span>
              <span class="jr-mono" style="font-size:10.5px;color:var(--p-text-muted-color);">{{ card.linkCount }} links</span>
            </div>
            <div class="jr-gnode-title">{{ card.node.label }}</div>
            <div class="jr-gnode-foot">
              {{ [card.node.status ? statusLabel(card.node.status) : '', relativeAge(card.node.updated_at, now)].filter(Boolean).join(' · ') || 'Connected record' }}
            </div>
          </button>
        </div>

        <div class="jr-graph-hud">
          <button type="button" class="jr-btn-ghost" aria-label="Zoom out" @click="stepZoom(-0.15)">−</button>
          <span class="jr-mono" style="font-size:11.5px;min-width:40px;text-align:center;">{{ Math.round(zoom * 100) }}%</span>
          <button type="button" class="jr-btn-ghost" aria-label="Zoom in" @click="stepZoom(0.15)">+</button>
          <span style="width:1px;height:16px;background:var(--p-content-border-color);" aria-hidden="true" />
          <button type="button" class="jr-btn-ghost" @click="fitView">Fit view</button>
        </div>
      </div>

      <!-- Readable Right-Side Node Inspector -->
      <aside v-if="selectedCard" class="jr-inspector" aria-label="Selected record details">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <span :class="['jr-kind', `kind-${selectedCard.role}`]">{{ kindLabel(selectedCard.node.kind) }}</span>
            <span v-if="selectedCard.node.status" :class="['jr-status', `st-${selectedCard.node.status}`]">
              {{ statusLabel(selectedCard.node.status) }}
            </span>
          </div>
          <h2 style="margin:0 0 10px;font-family:var(--kx-font-heading);font-size:18px;line-height:1.3;">
            {{ selectedCard.node.label }}
          </h2>
          <div
            v-if="selectedCard.node.summary"
            class="jr-prose"
            style="font-size:13.5px;"
            v-html="renderMarkdown(selectedCard.node.summary)"
          />
          <p v-else style="margin:0;color:var(--p-text-muted-color);font-size:13px;">No detailed summary recorded on this node.</p>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button
            v-if="linkedTaskId(selectedCard.node.id)"
            type="button"
            class="jr-btn-primary jr-btn-sm"
            @click="emit('openTask', linkedTaskId(selectedCard.node.id)!)"
          >
            Open task branch
            <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
          </button>
          <button
            v-else-if="linkedEventId(selectedCard.node.id, selectedCard.node.attrs)"
            type="button"
            class="jr-btn-primary jr-btn-sm"
            @click="emit('openEntry', linkedEventId(selectedCard.node.id, selectedCard.node.attrs)!)"
          >
            Open full entry
            <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
          </button>
          <button type="button" class="jr-btn-secondary jr-btn-sm" @click="focusHop = !focusHop">
            {{ focusHop ? 'Show full map' : 'Isolate connections' }}
          </button>
        </div>

        <div v-if="incoming.length">
          <h3 class="jr-section-title">Incoming <span class="jr-count-pill jr-tnum">{{ incoming.length }}</span></h3>
          <div class="jr-conn-list">
            <button v-for="edge in incoming" :key="edge.id" type="button" class="jr-conn-row" @click="selectedNodeId = edge.from">
              <span :class="['jr-conn-rel', `rel-${edge.tone}`]">{{ edge.label }}</span>
              <span class="jr-conn-label">{{ cardMap.get(edge.from)?.node.label || edge.from }}</span>
              <Icon icon="tabler:chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div v-if="outgoing.length">
          <h3 class="jr-section-title">Outgoing <span class="jr-count-pill jr-tnum">{{ outgoing.length }}</span></h3>
          <div class="jr-conn-list">
            <button v-for="edge in outgoing" :key="edge.id" type="button" class="jr-conn-row" @click="selectedNodeId = edge.to">
              <span :class="['jr-conn-rel', `rel-${edge.tone}`]">{{ edge.label }}</span>
              <span class="jr-conn-label">{{ cardMap.get(edge.to)?.node.label || edge.to }}</span>
              <Icon icon="tabler:chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>
