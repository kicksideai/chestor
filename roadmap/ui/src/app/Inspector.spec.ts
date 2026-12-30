// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { nextTick, ref } from 'vue'
import { useDraftField } from './draft'
import Inspector from './Inspector.vue'
import RoadmapApp from './RoadmapApp.vue'
import { EMPTY_TRACE } from './trace'
import type { Initiative, RoadmapState } from './types'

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

function roadmapState(
  layers: RoadmapState['layers'],
  seq = 0,
  initiatives: RoadmapState['initiatives'] = [],
): RoadmapState {
  return {
    entry_id: 'rm1',
    thread_id: 't1',
    seq,
    settings: { period_kind: 'quarter', origin: '2026-Q1', columns: 4, default_lens: 'timeline', lens_state: {} },
    current_period: '2026-Q1',
    layers,
    outcomes: [],
    initiatives,
    dependencies: [],
    milestones: [],
    counts: { layers: layers.length, outcomes: 0, initiatives: initiatives.length, dependencies: 0, milestones: 0 },
    can_undo: seq > 0,
    can_redo: false,
  }
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>(r => { resolve = r })
  return { promise, resolve }
}

function sampleInitiative(title: string): Initiative {
  return {
    id: 'i1',
    title,
    description: '',
    layer_id: 'l1',
    outcome_id: '',
    start_period: '2026-Q1',
    span: 1,
    status: 'planned',
    size: 'M',
    confidence: 'med',
    progress: 0,
    owner: '',
    tags: [],
    properties: {},
    sort_order: 0,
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
    const applyPatch = vi.fn().mockResolvedValue(true)
    const wrapper = mount(Inspector, {
      props: {
        state,
        selection: { kind: 'layer', id: 'l1' },
        trace: EMPTY_TRACE,
        editable: true,
        suggestion: null,
        applyPatch,
      },
    })

    const titleInput = wrapper.get('aside input[type="text"]')
    ;(titleInput.element as HTMLInputElement).value = 'Warehouse 1234'
    await titleInput.trigger('input')
    expect(applyPatch).not.toHaveBeenCalled()
    await titleInput.trigger('keydown', { key: 'Enter' })

    expect(applyPatch.mock.calls).toEqual([['layer', 'l1', { title: 'Warehouse 1234' }]])

    await wrapper.setProps({
      state: roadmapState([{ id: 'l1', title: 'Warehouse 1234', description: '', color: '#000', icon: '', sort_order: 0 }], 2),
    })
    await titleInput.trigger('change')
    expect(applyPatch).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('preserves a second initiative title edit when edit #1 resolves while edit #2 is being typed or in flight', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    const initial = roadmapState(layers, 1, [sampleInitiative('Billing v2')])
    const commits: Array<ReturnType<typeof deferred<boolean>>> = []
    const applyPatch = vi.fn(() => {
      const d = deferred<boolean>()
      commits.push(d)
      return d.promise
    })
    const wrapper = mount(Inspector, {
      props: {
        state: initial,
        selection: { kind: 'initiative', id: 'i1' },
        trace: EMPTY_TRACE,
        editable: true,
        suggestion: null,
        applyPatch,
      },
    })

    const titleInput = wrapper.get('aside input[type="text"]')
    await titleInput.trigger('focus')
    await titleInput.setValue('Billing v2 staging')
    await titleInput.trigger('keydown', { key: 'Enter' })
    expect(applyPatch.mock.calls).toEqual([['initiative', 'i1', { title: 'Billing v2 staging' }]])

    // User immediately edits title to edit #2 while /apply #1 is still in flight.
    await titleInput.setValue('Billing v2 GA')

    // /apply #1 resolves with "Billing v2 staging" — must NOT clobber the active draft!
    commits[0].resolve(true)
    await wrapper.setProps({
      state: roadmapState(layers, 2, [sampleInitiative('Billing v2 staging')]),
    })
    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2 GA')

    // Committing edit #2 on Enter sends the second patch, and subsequent blur/change deduplicates cleanly.
    await titleInput.trigger('keydown', { key: 'Enter' })
    expect(applyPatch.mock.calls).toEqual([
      ['initiative', 'i1', { title: 'Billing v2 staging' }],
      ['initiative', 'i1', { title: 'Billing v2 GA' }],
    ])

    await titleInput.trigger('change')
    await titleInput.trigger('blur')
    expect(applyPatch).toHaveBeenCalledTimes(2)

    commits[1].resolve(true)
    await wrapper.setProps({
      state: roadmapState(layers, 3, [sampleInitiative('Billing v2 GA')]),
    })
    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2 GA')
    wrapper.unmount()
  })

  it('converges rapid consecutive initiative title commits in RoadmapApp while /apply #1 is in flight', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    const initial = roadmapState(layers, 1, [sampleInitiative('Billing v2')])
    get.mockResolvedValue({ data: { success: true, roadmap: initial } })

    const apply1 = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    const apply2 = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    post
      .mockReturnValueOnce(apply1.promise)
      .mockReturnValueOnce(apply2.promise)

    const wrapper = mount(RoadmapApp)
    await flushPromises()

    // Select the initiative bar to open InitiativeForm in the inspector.
    await wrapper.get('.rm-bar').trigger('click')
    await flushPromises()

    const titleInput = wrapper.get('aside input[type="text"]')
    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2')

    // Commit edit #1 ("Billing v2 staging") while /apply #1 stays pending.
    await titleInput.trigger('focus')
    await titleInput.setValue('Billing v2 staging')
    await titleInput.trigger('keydown', { key: 'Enter' })
    expect(post).toHaveBeenCalledTimes(1)

    // Immediately commit edit #2 ("Billing v2 GA") and blur before /apply #1 resolves.
    await titleInput.setValue('Billing v2 GA')
    await titleInput.trigger('keydown', { key: 'Enter' })
    await titleInput.trigger('change')
    await titleInput.trigger('blur')

    // /apply #2 must wait behind /apply #1 in the serialized mutation queue.
    expect(post).toHaveBeenCalledTimes(1)

    // /apply #1 resolves — input must keep "Billing v2 GA", and /apply #2 fires next.
    apply1.resolve({ data: { success: true, roadmap: roadmapState(layers, 2, [sampleInitiative('Billing v2 staging')]) } })
    await flushPromises()

    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2 GA')
    expect(post).toHaveBeenCalledTimes(2)
    expect(post.mock.calls[0][1]).toEqual({
      commands: [expect.objectContaining({ body: expect.objectContaining({ id: 'i1', title: 'Billing v2 staging' }) })],
    })
    expect(post.mock.calls[1][1]).toEqual({
      commands: [expect.objectContaining({ body: expect.objectContaining({ id: 'i1', title: 'Billing v2 GA' }) })],
    })

    // /apply #2 resolves — state and input converge to "Billing v2 GA".
    apply2.resolve({ data: { success: true, roadmap: roadmapState(layers, 3, [sampleInitiative('Billing v2 GA')]) } })
    await flushPromises()

    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2 GA')
    expect(wrapper.get('.rm-bar').text()).toContain('Billing v2 GA')
    wrapper.unmount()
  })

  it('opens a new milestone in the inspector when an earlier edit is still being saved', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    get.mockResolvedValue({ data: { success: true, roadmap: roadmapState(layers, 1, [sampleInitiative('Billing v2')]) } })
    const rename = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    const addition = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    post.mockReturnValueOnce(rename.promise).mockReturnValueOnce(addition.promise)

    const wrapper = mount(RoadmapApp)
    await flushPromises()
    await wrapper.get('.rm-bar').trigger('click')
    const titleInput = wrapper.get('aside input[type="text"]')
    await titleInput.setValue('Billing v2 GA')
    await titleInput.trigger('keydown', { key: 'Enter' })

    await wrapper.get('button[aria-label="Add"]').trigger('click')
    await wrapper.findAll('.rm-ctx-item').find(item => item.text().includes('Milestone'))!.trigger('click')

    const renamed = roadmapState(layers, 2, [sampleInitiative('Billing v2 GA')])
    rename.resolve({ data: { success: true, roadmap: renamed } })
    await flushPromises()
    expect(post).toHaveBeenCalledTimes(2)
    const { id } = post.mock.calls[1][1].commands[0].body
    addition.resolve({ data: { success: true, roadmap: {
      ...renamed,
      seq: 3,
      milestones: [{ id, title: 'New milestone', description: '', period: '2026-Q1', layer_id: '', initiative_ids: [] }],
    } } })
    await flushPromises()

    expect((wrapper.get('aside input[type="text"]').element as HTMLInputElement).value).toBe('New milestone')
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

  it('clears pending state in useDraftField when onCommit returns false or rejects so server updates flow cleanly', async () => {
    const serverTitle = ref('Initial')
    const entity = ref('e1')
    const results: Array<Promise<boolean>> = []
    const field = useDraftField({
      entityKey: () => entity.value,
      source: () => serverTitle.value,
      onCommit: () => results.shift() ?? Promise.resolve(true),
    })

    // Case 1: onCommit resolves false -> pending is cleared and draft recovers to server value.
    const failFalse = deferred<boolean>()
    results.push(failFalse.promise)
    field.onFocus()
    field.onInput({ target: { value: 'Rejected false' } } as unknown as Event)
    field.commit({ target: { value: 'Rejected false' } } as unknown as Event)
    field.onBlur()
    expect(field.value).toBe('Rejected false')

    failFalse.resolve(false)
    await flushPromises()
    expect(field.value).toBe('Initial')

    serverTitle.value = 'Server update 1'
    await nextTick()
    expect(field.value).toBe('Server update 1')

    // Case 2: onCommit rejects -> pending is cleared and subsequent server updates flow cleanly.
    let rejectCommit!: (err: Error) => void
    results.push(new Promise<boolean>((_resolve, reject) => { rejectCommit = reject }))
    field.onFocus()
    field.onInput({ target: { value: 'Rejected error' } } as unknown as Event)
    field.commit({ target: { value: 'Rejected error' } } as unknown as Event)
    field.onBlur()
    expect(field.value).toBe('Rejected error')

    rejectCommit(new Error('network down'))
    await flushPromises()
    expect(field.value).toBe('Server update 1')

    serverTitle.value = 'Server update 2'
    await nextTick()
    expect(field.value).toBe('Server update 2')
  })

  it('recovers initiative draft in RoadmapApp when /apply fails and accepts later server refreshes', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    const initial = roadmapState(layers, 1, [sampleInitiative('Billing v2')])
    const refreshed = roadmapState(layers, 2, [sampleInitiative('Billing v2 refreshed')])
    get
      .mockResolvedValueOnce({ data: { success: true, roadmap: initial } })
      .mockResolvedValueOnce({ data: { success: true, roadmap: refreshed } })
    post.mockRejectedValueOnce(new Error('Save rejected by server'))

    const wrapper = mount(RoadmapApp)
    await flushPromises()

    await wrapper.get('.rm-bar').trigger('click')
    await flushPromises()

    const titleInput = wrapper.get('aside input[type="text"]')
    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2')

    await titleInput.trigger('focus')
    await titleInput.setValue('Billing v2 failed edit')
    await titleInput.trigger('keydown', { key: 'Enter' })
    await titleInput.trigger('blur')
    await flushPromises()

    // Error is surfaced and the input is NOT permanently wedged at the failed draft.
    expect(wrapper.text()).toContain('Save rejected by server')
    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2')

    // A subsequent server refresh flows cleanly into the unblocked field.
    for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
    await flushPromises()

    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2 refreshed')
    wrapper.unmount()
  })

  it('matches pending commits by token id across duplicate values, A->B->A switches, and focused failures', async () => {
    const serverTitle = ref('A')
    const entity = ref('e1')
    const commits: Array<ReturnType<typeof deferred<boolean>>> = []
    const field = useDraftField({
      entityKey: () => entity.value,
      source: () => serverTitle.value,
      onCommit: () => {
        const d = deferred<boolean>()
        commits.push(d)
        return d.promise
      },
    })

    // Duplicate-value sequence: A -> B (#1) -> C (#2) -> B (#3).
    field.onFocus()
    field.onInput({ target: { value: 'B' } } as unknown as Event)
    field.commit({ target: { value: 'B' } } as unknown as Event)
    field.onInput({ target: { value: 'C' } } as unknown as Event)
    field.commit({ target: { value: 'C' } } as unknown as Event)
    field.onInput({ target: { value: 'B' } } as unknown as Event)
    field.commit({ target: { value: 'B' } } as unknown as Event)
    field.onBlur()
    expect(commits).toHaveLength(3)

    // #1 ("B") fails — MUST NOT delete #3 ("B"), and draft stays "B".
    commits[0].resolve(false)
    await flushPromises()
    expect(field.value).toBe('B')

    // Unrelated background refresh must still be held back while #2/#3 are pending.
    serverTitle.value = 'Stale'
    await nextTick()
    expect(field.value).toBe('B')

    // #2 resolves ("C"), then #3 resolves ("B") — converges cleanly.
    commits[1].resolve(true)
    serverTitle.value = 'C'
    await flushPromises()
    expect(field.value).toBe('B')

    commits[2].resolve(true)
    serverTitle.value = 'B'
    await flushPromises()
    expect(field.value).toBe('B')

    // A -> B -> A entity-switch race: stale rejection on A must NOT cancel new commit on A.
    field.onFocus()
    field.onInput({ target: { value: 'Draft' } } as unknown as Event)
    field.commit({ target: { value: 'Draft' } } as unknown as Event)
    const staleA = commits[3]

    entity.value = 'e2'
    serverTitle.value = 'Entity 2'
    await nextTick()

    entity.value = 'e1'
    serverTitle.value = 'B'
    await nextTick()

    field.onFocus()
    field.onInput({ target: { value: 'Draft' } } as unknown as Event)
    field.commit({ target: { value: 'Draft' } } as unknown as Event)
    field.onBlur()
    const freshA = commits[4]

    // Stale commit from before switch fails — fresh commit must stay intact!
    staleA.resolve(false)
    await flushPromises()
    expect(field.value).toBe('Draft')

    freshA.resolve(true)
    serverTitle.value = 'Draft'
    await flushPromises()
    expect(field.value).toBe('Draft')

    // Failure while focused: reverts when !dirty, preserves active typing when dirty.
    field.onFocus()
    field.onInput({ target: { value: 'Focused fail' } } as unknown as Event)
    field.commit({ target: { value: 'Focused fail' } } as unknown as Event)
    commits[5].resolve(false)
    await flushPromises()
    expect(field.value).toBe('Draft')

    field.onInput({ target: { value: 'Focused fail 2' } } as unknown as Event)
    field.commit({ target: { value: 'Focused fail 2' } } as unknown as Event)
    field.onInput({ target: { value: 'Typing newer' } } as unknown as Event)
    commits[6].resolve(false)
    await flushPromises()
    expect(field.value).toBe('Typing newer')
  })

  it('settles commit tokens on ok=true so A -> B (fail) -> A (succeed) never wedges subsequent A -> C refreshes', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    const initial = roadmapState(layers, 1, [sampleInitiative('A')])
    const refreshC = roadmapState(layers, 3, [sampleInitiative('C')])
    get
      .mockResolvedValueOnce({ data: { success: true, roadmap: initial } })
      .mockResolvedValueOnce({ data: { success: true, roadmap: refreshC } })

    const call2 = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    let failFirst!: (err: Error) => void
    post
      .mockReturnValueOnce(new Promise((_r, rej) => { failFirst = rej }))
      .mockReturnValueOnce(call2.promise)

    const wrapper = mount(RoadmapApp)
    await flushPromises()

    await wrapper.get('.rm-bar').trigger('click')
    await flushPromises()

    const titleInput = wrapper.get('aside input[type="text"]')
    await titleInput.trigger('focus')
    ;(titleInput.element as HTMLInputElement).value = 'B'
    await titleInput.trigger('input')
    await titleInput.trigger('keydown', { key: 'Enter' })

    ;(titleInput.element as HTMLInputElement).value = 'A'
    await titleInput.trigger('input')
    await titleInput.trigger('keydown', { key: 'Enter' })
    await titleInput.trigger('blur')

    // #1 ("B") rejects, then #2 ("A") succeeds with unchanged server title "A".
    failFirst(new Error('B rejected'))
    await flushPromises()
    expect(post).toHaveBeenCalledTimes(2)

    call2.resolve({ data: { success: true, roadmap: roadmapState(layers, 2, [sampleInitiative('A')]) } })
    await flushPromises()
    expect((titleInput.element as HTMLInputElement).value).toBe('A')

    // Background refresh A -> C MUST flow cleanly into the field (not wedged on pending "A").
    for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
    await flushPromises()
    expect((titleInput.element as HTMLInputElement).value).toBe('C')
    wrapper.unmount()
  })

  it('recovers focused failure in RoadmapApp without re-submitting on blur and keeps pendingMoves intact on failed undo', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    const q1 = roadmapState(layers, 1, [sampleInitiative('Billing v2')])
    const q2 = roadmapState(layers, 2, [{ ...sampleInitiative('Billing v2'), start_period: '2026-Q2' }])
    const staleProjectionQ1 = roadmapState(layers, 2, [sampleInitiative('Billing v2')])
    get
      .mockResolvedValueOnce({ data: { success: true, roadmap: q1 } })
      .mockResolvedValueOnce({ data: { success: true, roadmap: staleProjectionQ1 } })
    post
      .mockRejectedValueOnce(new Error('Focused save failed'))
      .mockResolvedValueOnce({ data: { success: true, roadmap: q2 } })
      .mockRejectedValueOnce(new Error('Undo failed'))

    const wrapper = mount(RoadmapApp)
    await flushPromises()

    await wrapper.get('.rm-bar').trigger('click')
    await flushPromises()

    // Focused failure end-to-end in RoadmapApp: reverts immediately, blur does not re-submit.
    const titleInput = wrapper.get('aside input[type="text"]')
    await titleInput.trigger('focus')
    ;(titleInput.element as HTMLInputElement).value = 'Broken focused'
    await titleInput.trigger('input')
    await titleInput.trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(wrapper.text()).toContain('Focused save failed')
    expect((titleInput.element as HTMLInputElement).value).toBe('Billing v2')

    await titleInput.trigger('change')
    await titleInput.trigger('blur')
    await flushPromises()
    expect(post).toHaveBeenCalledTimes(1)

    // Place initiative to 2026-Q2 (registers pendingMoves), then fail Undo.
    wrapper.findComponent({ name: 'TimelineLens' }).vm.$emit('place', 'i1', { startPeriod: '2026-Q2' })
    await flushPromises()
    expect(post).toHaveBeenCalledTimes(2)

    await wrapper.get('button[aria-label="Undo"]').trigger('click')
    await flushPromises()
    expect(post).toHaveBeenCalledTimes(3)
    expect(wrapper.text()).toContain('Undo failed')

    // Stale projection refresh returning 2026-Q1 must still overlay pendingMoves ("2026-Q2").
    for (const handler of topicHandlers.get('kickside.thread.t1.projection.chestor.roadmap:state') || []) handler()
    await flushPromises()
    const startSelect = wrapper.findAll('aside select')[5]
    expect((startSelect.element as HTMLSelectElement).value).toBe('2026-Q2')
    wrapper.unmount()
  })

  it('preserves a timeline drag started during an in-flight successful undo in pendingMoves', async () => {
    const layers = [{ id: 'l1', title: 'Platform', description: '', color: '#000', icon: '', sort_order: 0 }]
    const initial = roadmapState(layers, 2, [{ ...sampleInitiative('Billing v2'), start_period: '2026-Q2' }])
    const undoResult = roadmapState(layers, 3, [{ ...sampleInitiative('Billing v2'), start_period: '2026-Q1' }])
    const dragResult = roadmapState(layers, 4, [{ ...sampleInitiative('Billing v2'), start_period: '2026-Q3' }])
    get.mockResolvedValue({ data: { success: true, roadmap: initial } })

    const undoDeferred = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    const dragDeferred = deferred<{ data: { success: boolean; roadmap: RoadmapState } }>()
    post
      .mockReturnValueOnce(undoDeferred.promise)
      .mockReturnValueOnce(dragDeferred.promise)

    const wrapper = mount(RoadmapApp)
    await flushPromises()

    await wrapper.get('.rm-bar').trigger('click')
    await flushPromises()

    // Start undo (in-flight).
    await wrapper.get('button[aria-label="Undo"]').trigger('click')
    expect(post).toHaveBeenCalledTimes(1)
    expect(post.mock.calls[0][0]).toContain('/undo')

    // While undo is in-flight, user drags initiative i1 to 2026-Q3 — queued behind undo with higher moveRevision.
    wrapper.findComponent({ name: 'TimelineLens' }).vm.$emit('place', 'i1', { startPeriod: '2026-Q3' })
    expect(post).toHaveBeenCalledTimes(1)

    // Undo resolves with 2026-Q1 — MUST NOT wipe the newer 2026-Q3 move from pendingMoves!
    undoDeferred.resolve({ data: { success: true, roadmap: undoResult } })
    await flushPromises()

    const startSelect = wrapper.findAll('aside select')[5]
    expect((startSelect.element as HTMLSelectElement).value).toBe('2026-Q3')
    expect(post).toHaveBeenCalledTimes(2)
    expect(post.mock.calls[1][0]).toContain('/apply')

    dragDeferred.resolve({ data: { success: true, roadmap: dragResult } })
    await flushPromises()
    expect((startSelect.element as HTMLSelectElement).value).toBe('2026-Q3')
    wrapper.unmount()
  })
})
