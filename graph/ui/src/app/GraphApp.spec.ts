// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import EdgePanel from './EdgePanel.vue'

const stylesCss = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')
import GraphApp from './GraphApp.vue'
import GraphNode from './GraphNode.vue'
import GraphSearch from './GraphSearch.vue'
import MaterialCard from './MaterialCard.vue'
import NodePanel from './NodePanel.vue'
import PortalNode from './PortalNode.vue'
import type { GraphNode as StateNode, GraphState, GraphTypeDef } from './types'

const props = ref<{ entryId: string; mode: string; readOnly?: boolean }>({ entryId: 'g1', mode: 'full', readOnly: false })
const get = vi.fn()
const post = vi.fn()
const topicHandlers = new Map<string, Set<() => void>>()

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: (url: string) => get(url), post: (url: string, body: unknown) => post(url, body) },
  on: (topic: string, handler: () => void) => {
    let set = topicHandlers.get(topic)
    if (!set) { set = new Set(); topicHandlers.set(topic, set) }
    set.add(handler)
    return () => { set?.delete(handler) }
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => props,
}))
vi.mock('@vue-flow/core', () => ({
  VueFlow: {
    name: 'VueFlow',
    props: ['nodes', 'edges'],
    template: '<div class="vue-flow"><slot /></div>',
  },
  Handle: { template: '<div class="g-port" />' },
  Position: { Top: 'top', Bottom: 'bottom', Left: 'left', Right: 'right' },
  MarkerType: { ArrowClosed: 'arrowclosed' },
  useVueFlow: () => ({
    fitView: vi.fn().mockResolvedValue(true),
    getSelectedNodes: ref([]),
    setCenter: vi.fn().mockResolvedValue(true),
    viewport: ref({ x: 0, y: 0, zoom: 1 }),
    screenToFlowCoordinate: (pt: { x: number; y: number }) => pt,
    getNodes: ref([]),
    onNodesInitialized: vi.fn(),
  }),
}))
vi.mock('@vue-flow/background', () => ({ Background: { template: '<div />' } }))
vi.mock('@vue-flow/controls', () => ({ Controls: { template: '<div />' } }))
vi.mock('@vue-flow/minimap', () => ({ MiniMap: { template: '<div />' } }))

function graphState(nodes: StateNode[], seq = 0): GraphState {
  return {
    thread_id: 't1',
    seq,
    nodes,
    edges: [],
    materials: [],
    schema: {
      node_types: [
        { id: 'service', title: 'Service' },
        { id: 'carrier', title: 'Carrier' },
      ],
      edge_types: [{ id: 'relates-to', title: 'Relates To' }],
      material_types: [{ id: 'note', title: 'Note', display: 'panel', targets: ['graph', 'node', 'edge'] }],
    },
    layout: { positions: {} },
    settings: {},
    can_undo: false,
    can_redo: false,
  }
}

beforeEach(() => {
  get.mockReset()
  post.mockReset()
  topicHandlers.clear()
  props.value = { entryId: 'g1', mode: 'full', readOnly: false }
})

afterEach(() => {
  vi.restoreAllMocks()
})

it('gives every structure tree name and drilled breadcrumb its full text as a title', async () => {
  const parent: StateNode = { id: 'svc-1', type: 'service', name: 'Dispatch routing f10d01c3', sort_order: 1 }
  const child: StateNode = { id: 'svc-2', type: 'service', name: 'Substep verification f10d01c3', parent_id: 'svc-1', sort_order: 2 }
  const carrier: StateNode = { id: 'car-1', type: 'carrier', name: 'Nordic freight f10d01c3', sort_order: 3 }
  get.mockResolvedValue({ data: { success: true, graph: graphState([parent, child, carrier]) } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  const names = wrapper.findAll('.kg-tree-name')
  expect(names.map(node => [node.text(), node.attributes('title')])).toEqual([
    ['Dispatch routing f10d01c3', 'Dispatch routing f10d01c3'],
    ['Nordic freight f10d01c3', 'Nordic freight f10d01c3'],
  ])

  await wrapper.findAll('.kg-tree-row')[0].trigger('dblclick')
  await flushPromises()
  const crumbs = wrapper.findAll('.kg-crumb')
  expect(crumbs[1].attributes('title')).toBe('Dispatch routing f10d01c3')
  wrapper.unmount()
})

it('uses the shared EmptyState for an empty graph and adds a node from its CTA', async () => {
  const empty = graphState([])
  const withNode = graphState([{ id: 'n1', type: 'service', name: 'New node', sort_order: 1 }])
  get.mockResolvedValue({ data: { success: true, graph: empty } })
  post.mockResolvedValue({ data: { success: true, graph: withNode } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  const emptyState = wrapper.get('.kg-empty .kx-empty')
  expect(emptyState.find('.kx-empty-ico').exists()).toBe(true)
  expect(emptyState.get('.kx-empty-title').text()).toBe('Empty graph')
  const cta = emptyState.get('button')
  expect(cta.text()).toContain('Add a node')
  await cta.trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/workspace/graphs/g1/apply', expect.objectContaining({ commands: expect.any(Array) }))
  wrapper.unmount()
})

it('keeps a newly added node when a stale thread-append refresh returns the pre-projection snapshot', async () => {
  const empty = graphState([], 0)
  const withNode = graphState([{ id: 'n1', type: 'service', name: 'New node', sort_order: 1 }], 1)
  get.mockResolvedValue({ data: { success: true, graph: empty } })
  post.mockResolvedValue({ data: { success: true, graph: withNode } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  expect(wrapper.get('.kg-count').text()).toBe('0 nodes · 0 edges')
  await wrapper.get('.kg-empty .kx-empty button').trigger('click')
  await flushPromises()
  expect(wrapper.get('.kg-count').text()).toBe('1 nodes · 0 edges')

  // Simulate kickside.thread.t1 arriving right after POST /apply while the
  // projection read still returns the stale seq=0 empty graph.
  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()

  expect(wrapper.get('.kg-count').text()).toBe('1 nodes · 0 edges')
  expect(wrapper.find('.kg-empty').exists()).toBe(false)
  wrapper.unmount()
})

it('uses the shared EmptyState when a node has no materials', () => {
  const node: StateNode = { id: 'svc-1', type: 'service', name: 'Dispatch routing f10d01c3' }
  const wrapper = mount(NodePanel, {
    global: { plugins: [PrimeVuePlugin] },
    props: {
      node,
      nodeTypes: [{ id: 'service', title: 'Service' }],
      materialTypes: [{ id: 'note', title: 'Note', targets: ['node'] }],
      materials: [],
      hasChildren: false,
      expanded: false,
      applyUpdate: vi.fn().mockResolvedValue(true),
    },
  })
  const emptyState = wrapper.get('.kg-materials .kx-empty')
  expect(emptyState.find('.kx-empty-ico').exists()).toBe(true)
  expect(emptyState.get('.kx-empty-title').text()).toBe('No materials yet')
  wrapper.unmount()
})

it('gives every ellipsized and clamped graph text element its full text as a title', async () => {
  const nodeWrapper = mount(GraphNode, {
    props: {
      id: 'svc-1',
      data: {
        label: 'Dispatch routing f10d01c3',
        description: 'Handles outbound routing and carrier assignment across zones.',
        nodeType: 'service',
        typeLabel: 'Distribution service',
        color: 'var(--p-primary-color)',
        bg: '',
        border: '',
        tags: [],
        status: 'active',
        hasChildren: false,
        childCount: 0,
        materialCount: 0,
        badges: [{ kind: 'reference', text: 'Regional SLA commitment', color: 'var(--p-primary-color)' }],
        width: 210,
        radius: 6,
        borderStyle: 'solid',
        animation: '',
        handles: [],
      },
    },
  })
  expect(nodeWrapper.get('.g-type').attributes('title')).toBe('Distribution service')
  expect(nodeWrapper.get('.g-name').attributes('title')).toBe('Dispatch routing f10d01c3')
  expect(nodeWrapper.get('.g-desc').attributes('title')).toBe('Handles outbound routing and carrier assignment across zones.')
  expect(nodeWrapper.get('.g-badge').attributes('title')).toBe('Regional SLA commitment')
  nodeWrapper.unmount()

  const rootNode: StateNode = { id: 'root', type: 'service', name: 'Fulfillment pipeline' }
  const leafNode: StateNode = { id: 'leaf', type: 'service', name: 'Dispatch routing f10d01c3', parent_id: 'root' }
  const typeDefs = new Map<string, GraphTypeDef>([['service', { id: 'service', title: 'Service' }]])
  const searchWrapper = mount(GraphSearch, {
    props: {
      nodes: [rootNode, leafNode],
      nodeById: new Map([[rootNode.id, rootNode], [leafNode.id, leafNode]]),
      typeDefs,
    },
  })
  await searchWrapper.get('.kg-search-input').trigger('focus')
  await searchWrapper.get('.kg-search-input').setValue('Dispatch')
  expect(searchWrapper.get('.kg-search-name').attributes('title')).toBe('Dispatch routing f10d01c3')
  expect(searchWrapper.get('.kg-search-crumb').attributes('title')).toBe('Fulfillment pipeline')
  searchWrapper.unmount()

  const edgeWrapper = mount(EdgePanel, {
    props: {
      edge: { id: 'e1', type: 'relates-to', source_id: 'root', target_id: 'leaf' },
      edgeTypes: [{ id: 'relates-to', title: 'Relates To' }],
      materialTypes: [],
      materials: [],
      sourceName: 'Fulfillment pipeline',
      targetName: 'Dispatch routing f10d01c3',
    },
  })
  const endpoints = edgeWrapper.findAll('.kg-edge-node')
  expect(endpoints[0].attributes('title')).toBe('Fulfillment pipeline')
  expect(endpoints[1].attributes('title')).toBe('Dispatch routing f10d01c3')
  edgeWrapper.unmount()

  const matWrapper = mount(MaterialCard, {
    props: {
      material: { id: 'm1', target_type: 'node', kind: 'note', title: 'Carrier handover checklist' },
      materialTypes: [{ id: 'note', title: 'Note' }],
      expanded: false,
    },
  })
  expect(matWrapper.get('.kg-mat-title').attributes('title')).toBe('Carrier handover checklist')
  matWrapper.unmount()

  const portalWrapper = mount(PortalNode, {
    props: {
      id: 'portal:leaf',
      data: {
        label: 'Dispatch routing f10d01c3',
        color: 'var(--p-primary-color)',
        portalTarget: 'leaf',
        contextLabel: 'Fulfillment pipeline',
        handles: [],
      },
    },
  })
  expect(portalWrapper.get('.g-portal-chip-name').attributes('title')).toBe('Dispatch routing f10d01c3')
  expect(portalWrapper.get('.g-portal-chip-ctx').attributes('title')).toBe('in Fulfillment pipeline')
  portalWrapper.unmount()
})

it('uses the inherited muted text token for canvas hints and keeps keyboard focus rings on graph nodes', () => {
  const hintRule = /\.kg-hint\s*\{[^}]*\}/.exec(stylesCss)?.[0] || ''
  expect(hintRule).toContain('color: var(--kg-muted)')
  expect(hintRule).not.toMatch(/color-mix|opacity/)

  const sepRule = /\.kg-sep\s*\{[^}]*\}/.exec(stylesCss)?.[0] || ''
  expect(sepRule).toContain('color: var(--kg-muted)')
  expect(sepRule).not.toContain('opacity')

  const countRule = /\.g-count\s*\{[^}]*\}/.exec(stylesCss)?.[0] || ''
  expect(countRule).toContain('color: var(--kg-text)')

  const clipRule = /\.g-clip\s*\{[^}]*\}/.exec(stylesCss)?.[0] || ''
  expect(clipRule).toContain('color: var(--kg-text)')

  expect(stylesCss).toMatch(/\.vue-flow__node\.selectable:focus-visible[^{]*\{[^}]*outline:\s*var\(--p-focus-ring-width\)\s+var\(--p-focus-ring-style\)\s+var\(--p-focus-ring-color\)/)
})

it('percent-encodes entryId in graph read and apply API paths', async () => {
  props.value = { entryId: 'a/b?c#d', mode: 'full', readOnly: false }
  const empty = graphState([])
  const withNode = graphState([{ id: 'n1', type: 'service', name: 'New node', sort_order: 1 }])
  get.mockResolvedValue({ data: { success: true, graph: empty } })
  post.mockResolvedValue({ data: { success: true, graph: withNode } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  expect(get).toHaveBeenCalledWith('/api/v1/workspace/graphs/a%2Fb%3Fc%23d')

  await wrapper.get('.kg-empty .kx-empty button').trigger('click')
  await flushPromises()

  expect(post).toHaveBeenCalledWith(
    '/api/v1/workspace/graphs/a%2Fb%3Fc%23d/apply',
    expect.objectContaining({ commands: expect.any(Array) }),
  )
  wrapper.unmount()
})

it('renders a non-interactive fallback chip in EdgePanel when edgeTypes is empty', () => {
  const wrapper = mount(EdgePanel, {
    props: {
      edge: { id: 'e1', type: 'relates-to', source_id: 'n1', target_id: 'n2' },
      edgeTypes: [],
      materialTypes: [],
      materials: [],
      sourceName: 'Source',
      targetName: 'Target',
    },
  })

  const typeChipRow = wrapper.findAll('.kg-chiprow')[0]
  expect(typeChipRow.findAll('button:not([disabled])')).toHaveLength(0)
  const fallbackChip = typeChipRow.get('span.kg-chip.active')
  expect(fallbackChip.text()).toBe('relates-to')
  wrapper.unmount()
})

it('accumulates rapid back-to-back tag additions and removals in NodePanel before /apply resolves', async () => {
  const node: StateNode = { id: 'n1', type: 'service', name: 'Gateway', tags: [] }
  const resolvers: Array<(ok: boolean) => void> = []
  const applyUpdate = vi.fn(() => new Promise<boolean>(r => { resolvers.push(r) }))
  const wrapper = mount(NodePanel, {
    global: { plugins: [PrimeVuePlugin] },
    props: {
      node,
      nodeTypes: [{ id: 'service', title: 'Service' }],
      materialTypes: [{ id: 'note', title: 'Note', targets: ['node'] }],
      materials: [],
      hasChildren: false,
      expanded: false,
      applyUpdate,
    },
  })

  const tagInput = wrapper.get('input[placeholder="add tag + Enter"]')
  await tagInput.setValue('alpha')
  await tagInput.trigger('keyup', { key: 'Enter' })
  await tagInput.setValue('beta')
  await tagInput.trigger('keyup', { key: 'Enter' })

  expect(applyUpdate.mock.calls).toEqual([
    [{ tags: ['alpha'] }],
    [{ tags: ['alpha', 'beta'] }],
  ])

  // /apply #1 resolves with only ['alpha'] — local tag chips must still show ['alpha', 'beta'].
  await wrapper.setProps({ node: { ...node, tags: ['alpha'] } })
  resolvers[0](true)
  await flushPromises()
  expect(wrapper.findAll('.kg-tagchip').map(el => el.text().replace('×', ''))).toEqual(['alpha', 'beta'])

  // /apply #2 settles with ['alpha', 'beta'].
  await wrapper.setProps({ node: { ...node, tags: ['alpha', 'beta'] } })
  resolvers[1](true)
  await flushPromises()
  expect(wrapper.findAll('.kg-tagchip').map(el => el.text().replace('×', ''))).toEqual(['alpha', 'beta'])

  // Rapid back-to-back removals before /apply #3 resolves must also accumulate.
  await wrapper.get('button[aria-label="Remove tag alpha"]').trigger('click')
  await wrapper.get('button[aria-label="Remove tag beta"]').trigger('click')
  expect(applyUpdate.mock.calls.slice(2)).toEqual([
    [{ tags: ['beta'] }],
    [{ tags: [] }],
  ])
  wrapper.unmount()
})

it('preserves rapid consecutive NodePanel name and port edits without clobbering or double-emitting', async () => {
  const node: StateNode = { id: 'n1', type: 'service', name: 'Gateway', properties: {} }
  const applyUpdate = vi.fn((_patch: Record<string, unknown>) => new Promise<boolean>(() => {}))
  const wrapper = mount(NodePanel, {
    global: { plugins: [PrimeVuePlugin] },
    props: {
      node,
      nodeTypes: [{ id: 'service', title: 'Service' }],
      materialTypes: [{ id: 'note', title: 'Note', targets: ['node'] }],
      materials: [],
      hasChildren: false,
      expanded: false,
      applyUpdate,
    },
  })

  // Edit name -> Enter + blur must emit once, and re-opening before /apply resolves seeds from latest local name.
  await wrapper.get('.kg-editable-title').trigger('click')
  const nameInput = wrapper.get('.kg-title-input')
  await nameInput.setValue('Gateway staging')
  await nameInput.trigger('keyup', { key: 'Enter' })
  await nameInput.trigger('blur')
  expect(applyUpdate.mock.calls).toEqual([[{ name: 'Gateway staging' }]])

  await wrapper.get('.kg-editable-title').trigger('click')
  const nameInput2 = wrapper.get('.kg-title-input')
  expect((nameInput2.element as HTMLInputElement).value).toBe('Gateway staging')
  await nameInput2.setValue('Gateway GA')
  await nameInput2.trigger('keyup', { key: 'Enter' })
  expect(applyUpdate.mock.calls).toEqual([
    [{ name: 'Gateway staging' }],
    [{ name: 'Gateway GA' }],
  ])

  // Rapid back-to-back port additions accumulate both ports before /apply resolves.
  const addRight = wrapper.get('button[aria-label="Add right port"]')
  await addRight.trigger('click')
  await addRight.trigger('click')
  const portUpdates = applyUpdate.mock.calls.slice(2)
  expect(portUpdates).toHaveLength(2)
  const secondHandles = JSON.parse(String((portUpdates[1][0] as { properties: { handles: string } }).properties.handles))
  expect(secondHandles.filter((h: { side: string }) => h.side === 'right').map((h: { id: string }) => h.id)).toEqual(['right', 'right-1', 'right-2'])
  wrapper.unmount()
})

it('serializes rapid back-to-back tag additions in GraphApp so both tags persist', async () => {
  const baseNode: StateNode = { id: 'n1', type: 'service', name: 'Gateway', tags: [], sort_order: 1 }
  get.mockResolvedValue({ data: { success: true, graph: graphState([baseNode], 1) } })

  let resolveFirst!: (value: unknown) => void
  let resolveSecond!: (value: unknown) => void
  post
    .mockReturnValueOnce(new Promise(r => { resolveFirst = r }))
    .mockReturnValueOnce(new Promise(r => { resolveSecond = r }))

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  await wrapper.get('.kg-tree-row').trigger('click')
  await flushPromises()

  const tagInput = wrapper.get('input[placeholder="add tag + Enter"]')
  await tagInput.setValue('alpha')
  await tagInput.trigger('keyup', { key: 'Enter' })
  await tagInput.setValue('beta')
  await tagInput.trigger('keyup', { key: 'Enter' })

  expect(post).toHaveBeenCalledTimes(1)
  expect(post.mock.calls[0][1]).toEqual({
    commands: [expect.objectContaining({ body: expect.objectContaining({ id: 'n1', tags: ['alpha'] }) })],
  })

  resolveFirst({ data: { success: true, graph: graphState([{ ...baseNode, tags: ['alpha'] }], 2) } })
  await flushPromises()

  expect(post).toHaveBeenCalledTimes(2)
  expect(post.mock.calls[1][1]).toEqual({
    commands: [expect.objectContaining({ body: expect.objectContaining({ id: 'n1', tags: ['alpha', 'beta'] }) })],
  })

  resolveSecond({ data: { success: true, graph: graphState([{ ...baseNode, tags: ['alpha', 'beta'] }], 3) } })
  await flushPromises()

  expect(wrapper.findAll('.kg-tagchip').map(el => el.text().replace('×', ''))).toEqual(['alpha', 'beta'])
  wrapper.unmount()
})

it('rolls back NodePanel optimistic drafts in GraphApp when /apply fails and accepts subsequent server updates', async () => {
  const baseNode: StateNode = { id: 'n1', type: 'service', name: 'Gateway', tags: ['core'], properties: {}, sort_order: 1 }
  const refreshedNode: StateNode = { id: 'n1', type: 'carrier', name: 'Gateway v2', tags: ['core', 'synced'], properties: {}, sort_order: 1 }
  get
    .mockResolvedValueOnce({ data: { success: true, graph: graphState([baseNode], 1) } })
    .mockResolvedValueOnce({ data: { success: true, graph: graphState([refreshedNode], 2) } })
  post
    .mockResolvedValueOnce({ data: { success: false, error: 'name rejected' } })
    .mockRejectedValueOnce(new Error('tag save failed'))
    .mockResolvedValueOnce({ data: { success: false, error: 'type rejected' } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  await wrapper.get('.kg-tree-row').trigger('click')
  await flushPromises()

  // Failed name edit reverts to "Gateway".
  await wrapper.get('.kg-editable-title').trigger('click')
  const nameInput = wrapper.get('.kg-title-input')
  await nameInput.setValue('Broken Gateway')
  await nameInput.trigger('keyup', { key: 'Enter' })
  await flushPromises()
  expect(wrapper.text()).toContain('name rejected')
  expect(wrapper.get('.kg-editable-title').text()).toBe('Gateway')

  // Failed tag add reverts tags back to ['core'].
  const tagInput = wrapper.get('input[placeholder="add tag + Enter"]')
  await tagInput.setValue('bad-tag')
  await tagInput.trigger('keyup', { key: 'Enter' })
  await flushPromises()
  expect(wrapper.text()).toContain('tag save failed')
  expect(wrapper.findAll('.kg-tagchip').map(el => el.text().replace('×', ''))).toEqual(['core'])

  // Failed type change reverts type select back to 'service'.
  await wrapper.get('.kg-type-sel').setValue('carrier')
  await flushPromises()
  expect(wrapper.text()).toContain('type rejected')
  expect((wrapper.get('.kg-type-sel').element as HTMLSelectElement).value).toBe('service')

  // Subsequent server refresh flows cleanly into all unblocked fields.
  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('Gateway v2')
  expect(wrapper.findAll('.kg-tagchip').map(el => el.text().replace('×', ''))).toEqual(['core', 'synced'])
  expect((wrapper.get('.kg-type-sel').element as HTMLSelectElement).value).toBe('carrier')
  wrapper.unmount()
})

it('isolates NodePanel commits by token id across duplicate values and A->B->A node switches', async () => {
  const nodeA: StateNode = { id: 'n1', type: 'service', name: 'A', tags: [] }
  const nodeB: StateNode = { id: 'n2', type: 'service', name: 'Other', tags: [] }
  const resolvers: Array<(ok: boolean) => void> = []
  const applyUpdate = vi.fn(() => new Promise<boolean>(r => { resolvers.push(r) }))

  const wrapper = mount(NodePanel, {
    global: { plugins: [PrimeVuePlugin] },
    props: {
      node: nodeA,
      nodeTypes: [{ id: 'service', title: 'Service' }],
      materialTypes: [{ id: 'note', title: 'Note', targets: ['node'] }],
      materials: [],
      hasChildren: false,
      expanded: false,
      applyUpdate,
    },
  })

  // Duplicate-value sequence: A -> B (#1) -> C (#2) -> B (#3).
  for (const nextName of ['B', 'C', 'B']) {
    await wrapper.get('.kg-editable-title').trigger('click')
    const input = wrapper.get('.kg-title-input')
    await input.setValue(nextName)
    await input.trigger('keyup', { key: 'Enter' })
  }
  expect(resolvers).toHaveLength(3)

  // #1 ("B") rejects — MUST NOT drop #3 ("B"), so title remains "B".
  resolvers[0](false)
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('B')

  // Settle #2 ("C") and #3 ("B").
  await wrapper.setProps({ node: { ...nodeA, name: 'C' } })
  resolvers[1](true)
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('B')
  await wrapper.setProps({ node: { ...nodeA, name: 'B' } })
  resolvers[2](true)
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('B')

  // A -> B -> A node-switch race: stale rejection from before switch must NOT clobber new commit on A.
  await wrapper.get('.kg-editable-title').trigger('click')
  await wrapper.get('.kg-title-input').setValue('Renamed')
  await wrapper.get('.kg-title-input').trigger('keyup', { key: 'Enter' })
  const staleResolver = resolvers[3]

  await wrapper.setProps({ node: nodeB })
  await wrapper.setProps({ node: { ...nodeA, name: 'B' } })

  await wrapper.get('.kg-editable-title').trigger('click')
  await wrapper.get('.kg-title-input').setValue('Renamed')
  await wrapper.get('.kg-title-input').trigger('keyup', { key: 'Enter' })
  const freshResolver = resolvers[4]

  staleResolver(false)
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('Renamed')

  await wrapper.setProps({ node: { ...nodeA, name: 'Renamed' } })
  freshResolver(true)
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('Renamed')
  wrapper.unmount()
})

it('converges NodePanel localTags to server-merged tags when ok=true drains the pending queue', async () => {
  const baseNode: StateNode = { id: 'n1', type: 'service', name: 'Gateway', tags: ['core'], sort_order: 1 }
  // Server concurrently merged another collaborator's tag "peer" alongside our "local".
  const mergedNode: StateNode = { id: 'n1', type: 'service', name: 'Gateway', tags: ['core', 'peer', 'local'], sort_order: 1 }
  get.mockResolvedValue({ data: { success: true, graph: graphState([baseNode], 1) } })
  post.mockResolvedValueOnce({ data: { success: true, graph: graphState([mergedNode], 2) } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  await wrapper.get('.kg-tree-row').trigger('click')
  await flushPromises()

  const tagInput = wrapper.get('input[placeholder="add tag + Enter"]')
  await tagInput.setValue('local')
  await tagInput.trigger('keyup', { key: 'Enter' })
  await flushPromises()

  // Even though ['core', 'peer', 'local'] did not match optimistic ['core', 'local'],
  // settling ok=true drains the queue and syncs localTags to the authoritative server value!
  expect(wrapper.findAll('.kg-tagchip').map(el => el.text().replace('×', ''))).toEqual(['core', 'peer', 'local'])
  wrapper.unmount()
})

it('settles NodePanel commit tokens on ok=true so A -> B (fail) -> A (succeed) accepts later A -> C refreshes', async () => {
  const nodeA: StateNode = { id: 'n1', type: 'service', name: 'A', tags: [], sort_order: 1 }
  const nodeC: StateNode = { id: 'n1', type: 'service', name: 'C', tags: [], sort_order: 1 }
  get
    .mockResolvedValueOnce({ data: { success: true, graph: graphState([nodeA], 1) } })
    .mockResolvedValueOnce({ data: { success: true, graph: graphState([nodeC], 3) } })

  let resolveFirst!: (value: unknown) => void
  let resolveSecond!: (value: unknown) => void
  post
    .mockReturnValueOnce(new Promise(r => { resolveFirst = r }))
    .mockReturnValueOnce(new Promise(r => { resolveSecond = r }))

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  await wrapper.get('.kg-tree-row').trigger('click')
  await flushPromises()

  // Commit #1 ("B"), then #2 ("A") before #1 settles.
  await wrapper.get('.kg-editable-title').trigger('click')
  await wrapper.get('.kg-title-input').setValue('B')
  await wrapper.get('.kg-title-input').trigger('keyup', { key: 'Enter' })

  await wrapper.get('.kg-editable-title').trigger('click')
  await wrapper.get('.kg-title-input').setValue('A')
  await wrapper.get('.kg-title-input').trigger('keyup', { key: 'Enter' })

  // #1 ("B") fails, then #2 ("A") succeeds with unchanged server name "A".
  resolveFirst({ data: { success: false, error: 'B rejected' } })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(2)

  resolveSecond({ data: { success: true, graph: graphState([nodeA], 2) } })
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('A')

  // Background refresh A -> C MUST flow cleanly into NodePanel.
  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()
  expect(wrapper.get('.kg-editable-title').text()).toBe('C')
  wrapper.unmount()
})

it('preserves pendingLayouts in GraphApp when undo fails so stale refreshes do not snap dragged nodes back', async () => {
  const baseNode: StateNode = { id: 'n1', type: 'service', name: 'Gateway', sort_order: 1 }
  const initial: GraphState = { ...graphState([baseNode], 1), layout: { positions: { n1: { x: 10, y: 20 } } }, can_undo: true }
  const afterDrag: GraphState = { ...graphState([baseNode], 2), layout: { positions: { n1: { x: 250, y: 300 } } }, can_undo: true }
  const staleProjection: GraphState = { ...graphState([baseNode], 2), layout: { positions: { n1: { x: 10, y: 20 } } }, can_undo: true }
  get
    .mockResolvedValueOnce({ data: { success: true, graph: initial } })
    .mockResolvedValueOnce({ data: { success: true, graph: staleProjection } })
  post
    .mockResolvedValueOnce({ data: { success: true, graph: afterDrag } })
    .mockResolvedValueOnce({ data: { success: false, error: 'undo rejected' } })

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  // Drag node to (250, 300) — records pendingLayouts until committed projection catches up.
  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-drag-stop', {
    node: { id: 'n1', position: { x: 250, y: 300 }, dimensions: { width: 210, height: 100 } },
    nodes: [{ id: 'n1', position: { x: 250, y: 300 }, dimensions: { width: 210, height: 100 } }],
  })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(1)

  // Undo fails — pendingLayouts MUST stay intact.
  await wrapper.get('button[aria-label="Undo"]').trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(2)
  expect(wrapper.text()).toContain('undo rejected')

  // Stale projection refresh returning (10, 20) must keep overlaid position (250, 300).
  for (const handler of topicHandlers.get('kickside.thread.t1.projection.chestor.graph:state') || []) handler()
  await flushPromises()
  const flowNodes = wrapper.findComponent({ name: 'VueFlow' }).props('nodes') as Array<{ id: string; position: { x: number; y: number } }>
  expect(flowNodes.find(n => n.id === 'n1')?.position).toEqual({ x: 250, y: 300 })
  wrapper.unmount()
})

it('preserves a node drag started during an in-flight successful undo in pendingLayouts', async () => {
  const baseNode: StateNode = { id: 'n1', type: 'service', name: 'Gateway', sort_order: 1 }
  const initial: GraphState = { ...graphState([baseNode], 2), layout: { positions: { n1: { x: 100, y: 100 } } }, can_undo: true }
  const undoResult: GraphState = { ...graphState([baseNode], 3), layout: { positions: { n1: { x: 10, y: 20 } } }, can_undo: false, can_redo: true }
  const afterDragResult: GraphState = { ...graphState([baseNode], 4), layout: { positions: { n1: { x: 420, y: 510 } } }, can_undo: true }
  get.mockResolvedValue({ data: { success: true, graph: initial } })

  let resolveUndo!: (value: unknown) => void
  let resolveDrag!: (value: unknown) => void
  post
    .mockReturnValueOnce(new Promise(r => { resolveUndo = r }))
    .mockReturnValueOnce(new Promise(r => { resolveDrag = r }))

  const wrapper = mount(GraphApp, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()

  // Start undo (in-flight).
  await wrapper.get('button[aria-label="Undo"]').trigger('click')
  expect(post).toHaveBeenCalledTimes(1)
  expect(post.mock.calls[0][0]).toContain('/undo')

  // While undo is in-flight, user drags node n1 to (420, 510) — queues behind undo with a higher layoutRevision.
  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-drag-stop', {
    node: { id: 'n1', position: { x: 420, y: 510 }, dimensions: { width: 210, height: 100 } },
    nodes: [{ id: 'n1', position: { x: 420, y: 510 }, dimensions: { width: 210, height: 100 } }],
  })
  expect(post).toHaveBeenCalledTimes(1)

  // Undo resolves with (10, 20) — MUST NOT clear the newer drag (420, 510) from pendingLayouts!
  resolveUndo({ data: { success: true, graph: undoResult } })
  await flushPromises()

  const midNodes = wrapper.findComponent({ name: 'VueFlow' }).props('nodes') as Array<{ id: string; position: { x: number; y: number } }>
  expect(midNodes.find(n => n.id === 'n1')?.position).toEqual({ x: 420, y: 510 })
  expect(post).toHaveBeenCalledTimes(2)
  expect(post.mock.calls[1][0]).toContain('/apply')

  resolveDrag({ data: { success: true, graph: afterDragResult } })
  await flushPromises()
  const finalNodes = wrapper.findComponent({ name: 'VueFlow' }).props('nodes') as Array<{ id: string; position: { x: number; y: number } }>
  expect(finalNodes.find(n => n.id === 'n1')?.position).toEqual({ x: 420, y: 510 })
  wrapper.unmount()
})
