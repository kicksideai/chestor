// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'
import Inspector from './Inspector.vue'
import RoadmapApp from './RoadmapApp.vue'
import { EMPTY_TRACE } from './trace'
import type { RoadmapState } from './types'

const props = ref<{ entryId: string; mode: string; readOnly?: boolean }>({ entryId: 'rm1', mode: 'full', readOnly: false })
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

function roadmapState(layers: RoadmapState['layers'], seq = 0): RoadmapState {
  return {
    entry_id: 'rm1',
    thread_id: 't1',
    seq,
    settings: { period_kind: 'quarter', origin: '2026-Q1', columns: 4, default_lens: 'timeline', lens_state: {} },
    current_period: '2026-Q1',
    layers,
    outcomes: [],
    initiatives: [],
    dependencies: [],
    milestones: [],
    counts: { layers: layers.length, outcomes: 0, initiatives: 0, dependencies: 0, milestones: 0 },
    can_undo: seq > 0,
    can_redo: false,
  }
}

beforeEach(() => {
  get.mockReset()
  post.mockReset()
  topicHandlers.clear()
  props.value = { entryId: 'rm1', mode: 'full', readOnly: false }
})

describe('roadmap inspector and stale projection guard', () => {
  it('commits a layer rename on Enter and ignores a duplicate change with the same value', async () => {
    const state = roadmapState([{ id: 'l1', title: 'New layer', description: '', color: '#000', icon: '', sort_order: 0 }], 1)
    const wrapper = mount(Inspector, {
      props: {
        state,
        selection: { kind: 'layer', id: 'l1' },
        trace: EMPTY_TRACE,
        editable: true,
        suggestion: null,
      },
    })

    const titleInput = wrapper.get('aside input[type="text"]')
    ;(titleInput.element as HTMLInputElement).value = 'Warehouse 1234'
    await titleInput.trigger('input')
    expect(wrapper.emitted('patch')).toBeUndefined()
    await titleInput.trigger('keydown', { key: 'Enter' })

    const patches = wrapper.emitted('patch')
    expect(patches).toEqual([['layer', 'l1', { title: 'Warehouse 1234' }]])

    await wrapper.setProps({
      state: roadmapState([{ id: 'l1', title: 'Warehouse 1234', description: '', color: '#000', icon: '', sort_order: 0 }], 2),
    })
    await titleInput.trigger('change')
    expect(wrapper.emitted('patch')).toHaveLength(1)
    wrapper.unmount()
  })

  it('keeps a newly added layer and inspector selection when a stale thread-append refresh returns an older seq', async () => {
    const empty = roadmapState([], 0)
    get.mockResolvedValue({ data: { success: true, roadmap: empty } })
    post.mockImplementation((_url: string, body: { commands?: Array<{ body?: { id?: string; title?: string } }> }) => {
      const cmd = body?.commands?.[0]?.body
      const id = cmd?.id || 'l1'
      const withLayer = roadmapState([{ id, title: cmd?.title || 'New layer', description: '', color: '#000', icon: '', sort_order: 0 }], 1)
      return Promise.resolve({ data: { success: true, roadmap: withLayer } })
    })

    const wrapper = mount(RoadmapApp)
    await flushPromises()

    await wrapper.get('.rm-empty button').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('New layer')
    expect(wrapper.find('aside input[type="text"]').exists()).toBe(true)

    for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
    await flushPromises()

    expect(wrapper.text()).toContain('New layer')
    expect(wrapper.find('aside input[type="text"]').exists()).toBe(true)
    wrapper.unmount()
  })
})
