// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, defineComponent, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { JournalApi } from './api'
import { useJournal } from './useJournal'

const get = vi.fn()
const post = vi.fn()
const put = vi.fn()

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (url: string) => get(url),
    post: (url: string, body: unknown) => post(url, body),
    put: (url: string, body: unknown) => put(url, body),
  },
  on: () => () => {},
}))

beforeEach(() => {
  localStorage.clear()
  get.mockReset()
  post.mockReset()
  put.mockReset()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('JournalApi path encoding', () => {
  it('percent-encodes journalId across API endpoints', async () => {
    const rawId = 'a/b?c#d'
    const encodedId = 'a%2Fb%3Fc%23d'
    const client = new JournalApi(rawId)

    get.mockResolvedValue({
      data: {
        success: true,
        journal: { journal_id: rawId, events: [] },
        tree: { children: [] },
        page: { events: [], has_more: false },
        frontier: { actionable: [] },
        branch: { task: { id: 't1' }, ancestors: [], children: [], facts: [], deps: { incoming: [], outgoing: [] } },
        event: { id: 'e1' },
        graphs: [],
        result: { nodes: [], edges: [] },
        health: { status: 'ok' },
      },
    })
    post.mockResolvedValue({ data: { success: true, events: [], journal: {}, result: {} } })
    put.mockResolvedValue({ data: { success: true } })

    await client.state()
    await client.tasks()
    await client.events()
    await client.frontier()
    await client.branch('t1')
    await client.event('e/1')
    await client.graphs()
    await client.graphWindow('g/1')
    await client.health()
    await client.recall('q')
    await client.searchText('q')
    await client.appendEntry({ event_type: 'note', title: 'Hi' })
    await client.createCheckpoint({ title: 'CP', body: 'Body' })
    await client.updateDigest({ digest: 'Digest' })
    await client.upsertTask({ title: 'Task' })
    await client.transitionTask('t/1', { action: 'unblock' })
    await client.focusTask('t1')

    for (const [url] of get.mock.calls) {
      expect(url).toContain(`/api/v1/workspace/journals/${encodedId}`)
      expect(url).not.toContain(`/api/v1/workspace/journals/${rawId}`)
    }
    for (const [url] of post.mock.calls) {
      expect(url).toContain(`/api/v1/workspace/journals/${encodedId}`)
      expect(url).not.toContain(`/api/v1/workspace/journals/${rawId}`)
    }
    for (const [url] of put.mock.calls) {
      expect(url).toContain(`/api/v1/workspace/journals/${encodedId}`)
      expect(url).not.toContain(`/api/v1/workspace/journals/${rawId}`)
    }
  })
})

describe('useJournal loadGraphWindow error handling', () => {
  it('surfaces graphError when client.graphs() rejects instead of rendering an empty graph', async () => {
    const entryId = ref('j1')
    const canEdit = ref(false)
    let state!: ReturnType<typeof useJournal>

    const Harness = defineComponent({
      setup() {
        state = useJournal(computed(() => entryId.value), computed(() => canEdit.value))
        return () => null
      },
    })

    const wrapper = mount(Harness)
    vi.spyOn(JournalApi.prototype, 'graphs').mockRejectedValueOnce(new Error('Graph catalog unavailable'))

    await state.loadGraphWindow()
    await flushPromises()

    expect(state.graphError.value).toBe('Graph catalog unavailable')
    expect(state.graphLoading.value).toBe(false)
    expect(state.graphWindow.value).toBeNull()
    wrapper.unmount()
  })

  it('surfaces graphError when GET /graphs fails through JournalApi.graphs()', async () => {
    const entryId = ref('j1')
    const canEdit = ref(false)
    let state!: ReturnType<typeof useJournal>

    const Harness = defineComponent({
      setup() {
        state = useJournal(computed(() => entryId.value), computed(() => canEdit.value))
        return () => null
      },
    })

    const wrapper = mount(Harness)
    get.mockRejectedValueOnce({ response: { status: 500, data: { error: 'Graph backend down' } } })

    await state.loadGraphWindow()
    await flushPromises()

    expect(state.graphError.value).toBe('Graph backend down')
    expect(state.graphLoading.value).toBe(false)
    expect(state.graphWindow.value).toBeNull()
    wrapper.unmount()
  })
})
