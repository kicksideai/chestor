// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'
import DbSchema from './DbSchema.vue'

const props = ref<{ entryId?: string; mode?: string; readOnly?: boolean }>({
  entryId: 'a/b?c#d',
  mode: 'full',
  readOnly: false,
})
const get = vi.fn()
const post = vi.fn()
const topicHandlers = new Map<string, Set<() => void>>()

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (url: string) => get(url),
    post: (url: string, body: unknown) => post(url, body),
  },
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
  Handle: { template: '<div />' },
  Position: { Left: 'left', Right: 'right' },
  MarkerType: { ArrowClosed: 'arrowclosed' },
  useVueFlow: () => ({
    fitView: vi.fn().mockResolvedValue(true),
    screenToFlowCoordinate: (pt: { x: number; y: number }) => pt,
    onNodesInitialized: vi.fn(),
  }),
}))
vi.mock('@vue-flow/background', () => ({ Background: { template: '<div />' } }))
vi.mock('@vue-flow/controls', () => ({ Controls: { template: '<div />' } }))
vi.mock('@vue-flow/minimap', () => ({ MiniMap: { template: '<div />' } }))

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>(r => { resolve = r })
  return { promise, resolve }
}

function schemaSnap(
  tables: Array<{ id: string; name: string; description?: string; columns: Array<{ id: string; table_id: string; name: string; col_type: string }> }>,
  seq: number,
) {
  return { thread_id: 't1', seq, tables, relations: [] }
}

beforeEach(() => {
  get.mockReset()
  post.mockReset()
  topicHandlers.clear()
  props.value = { entryId: 'a/b?c#d', mode: 'full', readOnly: false }
})

it('percent-encodes entryId in schema read and apply API paths', async () => {
  get.mockResolvedValue({ data: { success: true, schema: { thread_id: 't1', seq: 0, tables: [], relations: [] } } })
  post.mockResolvedValue({ data: { success: true, schema: { thread_id: 't1', seq: 1, tables: [], relations: [] } } })

  const wrapper = mount(DbSchema)
  await flushPromises()

  expect(get).toHaveBeenCalledWith('/api/v1/workspace/db-schema/a%2Fb%3Fc%23d')

  await wrapper.findAll('.de-toolbar button').find(b => b.text().includes('+ Table'))!.trigger('click')
  await flushPromises()

  expect(post).toHaveBeenCalledWith(
    '/api/v1/workspace/db-schema/a%2Fb%3Fc%23d/apply',
    expect.objectContaining({ commands: expect.any(Array) }),
  )
  wrapper.unmount()
})

it('serializes rapid column rename -> rename -> type change and preserves active drafts', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'column', col_type: 'TEXT' }] }],
    1,
  )
  get.mockResolvedValue({ data: { success: true, schema: initial } })

  let inFlight = 0
  let maxInFlight = 0
  const pending = [
    deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>(),
    deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>(),
    deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>(),
  ]
  let callIndex = 0
  post.mockImplementation(() => {
    inFlight += 1
    maxInFlight = Math.max(maxInFlight, inFlight)
    const d = pending[callIndex++]
    return d.promise.finally(() => { inFlight -= 1 })
  })

  const wrapper = mount(DbSchema)
  await flushPromises()

  // Select the table in the inspector.
  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  const colInput = wrapper.get('.de-col-name')
  const typeSelect = wrapper.get('.de-col-type')
  expect((colInput.element as HTMLInputElement).value).toBe('column')
  expect((typeSelect.element as HTMLSelectElement).value).toBe('TEXT')

  // Edit #1: rename to "email_raw" + Enter (starts /apply #1).
  await colInput.trigger('focus')
  await colInput.setValue('email_raw')
  await colInput.trigger('keydown', { key: 'Enter' })
  expect(post).toHaveBeenCalledTimes(1)

  // While /apply #1 is in flight, user starts typing edit #2 ("email").
  await colInput.setValue('email')

  // /apply #1 resolves with "email_raw" (seq 2) — active draft must stay "email".
  pending[0].resolve({
    data: {
      success: true,
      schema: schemaSnap(
        [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'email_raw', col_type: 'TEXT' }] }],
        2,
      ),
    },
  })
  await flushPromises()
  expect((colInput.element as HTMLInputElement).value).toBe('email')

  // Edit #2: commit "email" on Enter, then blur (deduplicated) and change type to BIGINT.
  await colInput.trigger('keydown', { key: 'Enter' })
  await colInput.trigger('change')
  await colInput.trigger('blur')
  expect(post).toHaveBeenCalledTimes(2)

  await typeSelect.setValue('BIGINT')
  // Edit #3 must queue behind /apply #2 rather than firing concurrently.
  expect(post).toHaveBeenCalledTimes(2)
  expect(maxInFlight).toBe(1)

  // /apply #2 resolves with name "email", type still "TEXT" — select must keep "BIGINT" and dispatch /apply #3.
  pending[1].resolve({
    data: {
      success: true,
      schema: schemaSnap(
        [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'email', col_type: 'TEXT' }] }],
        3,
      ),
    },
  })
  await flushPromises()
  expect((colInput.element as HTMLInputElement).value).toBe('email')
  expect((typeSelect.element as HTMLSelectElement).value).toBe('BIGINT')
  expect(post).toHaveBeenCalledTimes(3)
  expect(maxInFlight).toBe(1)

  // /apply #3 resolves — final state converges to name="email", col_type="BIGINT".
  pending[2].resolve({
    data: {
      success: true,
      schema: schemaSnap(
        [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'email', col_type: 'BIGINT' }] }],
        4,
      ),
    },
  })
  await flushPromises()

  expect(post.mock.calls.map(c => c[1])).toEqual([
    { commands: [{ type: 'chestor.db_schema.events:column.updated', body: { id: 'col1', name: 'email_raw' } }] },
    { commands: [{ type: 'chestor.db_schema.events:column.updated', body: { id: 'col1', name: 'email' } }] },
    { commands: [{ type: 'chestor.db_schema.events:column.updated', body: { id: 'col1', col_type: 'BIGINT' } }] },
  ])
  expect((colInput.element as HTMLInputElement).value).toBe('email')
  expect((typeSelect.element as HTMLSelectElement).value).toBe('BIGINT')
  wrapper.unmount()
})

it('rejects stale projection refreshes with an older seq and commits table renames on Enter without duplicating on blur', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  const renamed = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    2,
  )
  get.mockResolvedValue({ data: { success: true, schema: initial } })
  post.mockResolvedValue({ data: { success: true, schema: renamed } })

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  const tableInput = wrapper.get('.de-panel-name')
  await tableInput.trigger('focus')
  await tableInput.setValue('accounts')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('change')
  await tableInput.trigger('blur')
  await flushPromises()

  expect(post).toHaveBeenCalledTimes(1)
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  // Simulate a stale WS refresh returning seq=1 ("users") after seq=2 ("accounts") already landed.
  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()

  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  wrapper.unmount()
})
