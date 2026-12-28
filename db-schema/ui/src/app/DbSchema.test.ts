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

it('clears pending drafts when /apply returns success=false or rejects so inputs recover and accept server updates', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'email', col_type: 'TEXT' }] }],
    1,
  )
  const refreshAfterFalse = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'email', col_type: 'TEXT' }] }],
    2,
  )
  const refreshAfterReject = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'contact_email', col_type: 'TEXT' }] }],
    3,
  )
  get
    .mockResolvedValueOnce({ data: { success: true, schema: initial } })
    .mockResolvedValueOnce({ data: { success: true, schema: refreshAfterFalse } })
    .mockResolvedValueOnce({ data: { success: true, schema: refreshAfterReject } })

  post
    .mockResolvedValueOnce({ data: { success: false, error: 'duplicate table name' } })
    .mockRejectedValueOnce(new Error('network timeout'))

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  // Case 1: !data.success clears pending draft and unblocks subsequent server updates.
  const tableInput = wrapper.get('.de-panel-name')
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'bad_table'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await flushPromises()
  await tableInput.trigger('change')
  await tableInput.trigger('blur')
  await flushPromises()

  expect(post).toHaveBeenCalledTimes(1)
  expect(wrapper.text()).toContain('duplicate table name')
  expect((tableInput.element as HTMLInputElement).value).toBe('users')

  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  // Case 2: rejected /apply (catch path) clears pending draft and unblocks subsequent server updates.
  const colInput = wrapper.get('.de-col-name')
  await colInput.trigger('focus')
  ;(colInput.element as HTMLInputElement).value = 'broken_col'
  await colInput.trigger('input')
  await colInput.trigger('keydown', { key: 'Enter' })
  await flushPromises()
  await colInput.trigger('change')
  await colInput.trigger('blur')
  await flushPromises()

  expect(post).toHaveBeenCalledTimes(2)
  expect(wrapper.text()).toContain('network timeout')
  expect((colInput.element as HTMLInputElement).value).toBe('email')

  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()
  expect((colInput.element as HTMLInputElement).value).toBe('contact_email')

  wrapper.unmount()
})

it('preserves undo and redo stacks intact when /apply fails during undo or redo', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const seq1 = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  const seq2 = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    2,
  )
  const seq3 = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    3,
  )
  const seq4 = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    4,
  )
  get.mockResolvedValue({ data: { success: true, schema: seq1 } })
  post
    .mockResolvedValueOnce({ data: { success: true, schema: seq2 } }) // rename users -> accounts
    .mockResolvedValueOnce({ data: { success: false, error: 'undo rejected' } }) // failed undo
    .mockResolvedValueOnce({ data: { success: true, schema: seq3 } }) // retried undo succeeds
    .mockRejectedValueOnce(new Error('redo offline')) // failed redo
    .mockResolvedValueOnce({ data: { success: true, schema: seq4 } }) // retried redo succeeds

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  const root = wrapper.get('.de')
  const tableInput = wrapper.get('.de-panel-name')

  // Apply one rename so undoStack has 1 entry and redoStack is empty.
  await tableInput.trigger('focus')
  await tableInput.setValue('accounts')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('blur')
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(1)
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  // First undo fails (!data.success): entry must stay on undoStack and NOT move to redoStack.
  await root.trigger('keydown', { key: 'z', ctrlKey: true })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(2)
  expect(post.mock.calls[1][1]).toEqual({
    commands: [{ type: 'chestor.db_schema.events:table.updated', body: { id: 'tbl1', name: 'users' } }],
  })
  expect(wrapper.text()).toContain('undo rejected')

  // Redo must be a no-op because redoStack is still empty.
  await root.trigger('keydown', { key: 'z', ctrlKey: true, shiftKey: true })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(2)

  // Retrying undo succeeds and moves the entry to redoStack.
  await root.trigger('keydown', { key: 'z', ctrlKey: true })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(3)
  expect(post.mock.calls[2][1]).toEqual({
    commands: [{ type: 'chestor.db_schema.events:table.updated', body: { id: 'tbl1', name: 'users' } }],
  })
  expect((tableInput.element as HTMLInputElement).value).toBe('users')

  // First redo fails (rejected): entry must stay on redoStack and NOT move to undoStack.
  await root.trigger('keydown', { key: 'z', ctrlKey: true, shiftKey: true })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(4)
  expect(post.mock.calls[3][1]).toEqual({
    commands: [{ type: 'chestor.db_schema.events:table.updated', body: { id: 'tbl1', name: 'accounts' } }],
  })
  expect(wrapper.text()).toContain('redo offline')

  // Undo must be a no-op because undoStack is still empty.
  await root.trigger('keydown', { key: 'z', ctrlKey: true })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(4)

  // Retrying redo succeeds and restores "accounts".
  await root.trigger('keydown', { key: 'z', ctrlKey: true, shiftKey: true })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(5)
  expect(post.mock.calls[4][1]).toEqual({
    commands: [{ type: 'chestor.db_schema.events:table.updated', body: { id: 'tbl1', name: 'accounts' } }],
  })
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  wrapper.unmount()
})

it('does not wipe a queued draft rename when an unrelated non-draft mutation (PK toggle or undo) fails', async () => {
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

  const pkCall = deferred<{ data: { success: boolean; error?: string; schema?: ReturnType<typeof schemaSnap> } }>()
  const renameCall = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  post
    .mockReturnValueOnce(pkCall.promise)
    .mockReturnValueOnce(renameCall.promise)

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  // Start a non-draft mutation (PK toggle) and queue a table rename behind it.
  await wrapper.get('.de-pk').trigger('click')
  expect(post).toHaveBeenCalledTimes(1)

  const tableInput = wrapper.get('.de-panel-name')
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'accounts'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('blur')
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  expect(post).toHaveBeenCalledTimes(1)

  // Unrelated PK toggle fails — queued draft rename MUST NOT be wiped or reverted!
  pkCall.resolve({ data: { success: false, error: 'pk toggle rejected' } })
  await flushPromises()

  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  expect(post).toHaveBeenCalledTimes(2)
  expect(post.mock.calls[1][1]).toEqual({
    commands: [{ type: 'chestor.db_schema.events:table.updated', body: { id: 'tbl1', name: 'accounts' } }],
  })

  renameCall.resolve({ data: { success: true, schema: renamed } })
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  wrapper.unmount()
})

it('preserves newer duplicate-value commits and handles focused failure cleanly in DbSchema', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  get.mockResolvedValue({ data: { success: true, schema: initial } })

  const c1 = deferred<{ data: { success: boolean; error?: string; schema?: ReturnType<typeof schemaSnap> } }>()
  const c2 = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  const c3 = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  const c4 = deferred<{ data: { success: boolean; error?: string } }>()
  post
    .mockReturnValueOnce(c1.promise)
    .mockReturnValueOnce(c2.promise)
    .mockReturnValueOnce(c3.promise)
    .mockReturnValueOnce(c4.promise)

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  const tableInput = wrapper.get('.de-panel-name')
  // Duplicate-value sequence: users -> accounts (#1) -> customers (#2) -> accounts (#3).
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'accounts'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })

  ;(tableInput.element as HTMLInputElement).value = 'customers'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })

  ;(tableInput.element as HTMLInputElement).value = 'accounts'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('blur')

  // #1 ("accounts") fails — MUST NOT remove #3 ("accounts") from pending!
  c1.resolve({ data: { success: false, error: 'transient conflict' } })
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  expect(post).toHaveBeenCalledTimes(2)

  c2.resolve({
    data: {
      success: true,
      schema: schemaSnap(
        [{ id: 'tbl1', name: 'customers', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
        2,
      ),
    },
  })
  await flushPromises()
  // #3 ("accounts") is still pending so input stays "accounts" (not clobbered by "customers").
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  expect(post).toHaveBeenCalledTimes(3)

  c3.resolve({
    data: {
      success: true,
      schema: schemaSnap(
        [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
        3,
      ),
    },
  })
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  // Failure while still focused reverts cleanly and does NOT re-send on subsequent change/blur.
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'bad_focused'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  expect(post).toHaveBeenCalledTimes(4)

  c4.resolve({ data: { success: false, error: 'invalid name' } })
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  await tableInput.trigger('change')
  await tableInput.trigger('blur')
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(4)
  wrapper.unmount()
})

it('acknowledges commit tokens on success so A -> B (fail) -> A (succeed) never wedges subsequent A -> C refreshes', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'A', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  const refreshC = schemaSnap(
    [{ id: 'tbl1', name: 'C', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    3,
  )
  get
    .mockResolvedValueOnce({ data: { success: true, schema: initial } })
    .mockResolvedValueOnce({ data: { success: true, schema: refreshC } })

  const c1 = deferred<{ data: { success: boolean; error?: string } }>()
  const c2 = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  post
    .mockReturnValueOnce(c1.promise)
    .mockReturnValueOnce(c2.promise)

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  const tableInput = wrapper.get('.de-panel-name')
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'B'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })

  ;(tableInput.element as HTMLInputElement).value = 'A'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('blur')

  // #1 ("B") fails, then #2 ("A") succeeds with unchanged server name "A".
  c1.resolve({ data: { success: false, error: 'B rejected' } })
  await flushPromises()
  expect(post).toHaveBeenCalledTimes(2)

  c2.resolve({
    data: {
      success: true,
      schema: schemaSnap(
        [{ id: 'tbl1', name: 'A', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
        2,
      ),
    },
  })
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('A')

  // Subsequent refresh A -> C MUST flow into the input cleanly.
  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('C')
  wrapper.unmount()
})

it('preserves in-flight draft on Retry load(false) and refreshes focused clean inputs without freezing stale text', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  const retryFresh = schemaSnap(
    [{ id: 'tbl1', name: 'customers', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    2,
  )
  const inFlightApplied = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    3,
  )
  get
    .mockResolvedValueOnce({ data: { success: true, schema: initial } })
    .mockResolvedValueOnce({ data: { success: true, schema: retryFresh } })
    .mockRejectedValueOnce(new Error('background refresh failed'))
    .mockResolvedValueOnce({ data: { success: true, schema: retryFresh } })

  const renameCall = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  post
    .mockResolvedValueOnce({ data: { success: false, error: 'trigger error banner' } })
    .mockReturnValueOnce(renameCall.promise)

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  // Trigger an error banner via a non-draft failure so the Retry button is visible.
  await wrapper.get('.de-pk').trigger('click')
  await flushPromises()
  expect(wrapper.find('button[aria-label="Retry schema loading"]').exists()).toBe(true)

  // Case 1: Focused & clean input updates immediately on Retry load(false) to fresh server value "customers".
  const tableInput = wrapper.get('.de-panel-name')
  await tableInput.trigger('focus')
  await wrapper.get('button[aria-label="Retry schema loading"]').trigger('click')
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('customers')

  // Case 2: Start an in-flight rename "accounts", then surface Retry via a failed refresh and click Retry.
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'accounts'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('blur')
  expect(post).toHaveBeenCalledTimes(2)
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()
  expect(wrapper.find('button[aria-label="Retry schema loading"]').exists()).toBe(true)

  // Clicking Retry while the rename is in-flight must NOT wipe the pending draft "accounts".
  await wrapper.get('button[aria-label="Retry schema loading"]').trigger('click')
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')

  // Completing the rename converges to "accounts".
  renameCall.resolve({ data: { success: true, schema: inFlightApplied } })
  await flushPromises()
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  wrapper.unmount()
})

it('does not wedge loading=true when an in-flight /apply resolves before a Retry load(false) GET finishes', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  const renamed = schemaSnap(
    [{ id: 'tbl1', name: 'accounts', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    2,
  )
  const retryGet = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  get
    .mockResolvedValueOnce({ data: { success: true, schema: initial } })
    .mockRejectedValueOnce(new Error('background refresh failed'))
    .mockReturnValueOnce(retryGet.promise)

  const renameCall = deferred<{ data: { success: boolean; schema: ReturnType<typeof schemaSnap> } }>()
  post.mockReturnValueOnce(renameCall.promise)

  const wrapper = mount(DbSchema)
  await flushPromises()

  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('node-click', { node: { id: 'tbl1' } })
  await flushPromises()

  // Start an in-flight rename, surface Retry via a failed background refresh, then click Retry.
  const tableInput = wrapper.get('.de-panel-name')
  await tableInput.trigger('focus')
  ;(tableInput.element as HTMLInputElement).value = 'accounts'
  await tableInput.trigger('input')
  await tableInput.trigger('keydown', { key: 'Enter' })
  await tableInput.trigger('blur')
  expect(post).toHaveBeenCalledTimes(1)

  for (const handler of topicHandlers.get('kickside.thread.t1') || []) handler()
  await flushPromises()

  await wrapper.get('button[aria-label="Retry schema loading"]').trigger('click')
  expect(wrapper.text()).toContain('Loading schema…')

  // /apply resolves BEFORE the Retry GET finishes (bumps loadRevision).
  renameCall.resolve({ data: { success: true, schema: renamed } })
  await flushPromises()

  // Retry GET now finishes with stale seq=1 — must NOT leave loading=true wedged!
  retryGet.resolve({ data: { success: true, schema: initial } })
  await flushPromises()

  expect(wrapper.text()).not.toContain('Loading schema…')
  expect((tableInput.element as HTMLInputElement).value).toBe('accounts')
  wrapper.unmount()
})

it('does not pass the toolbar + Table click MouseEvent as layout coordinates while preserving canvas context-menu placement', async () => {
  props.value = { entryId: 'db1', mode: 'full', readOnly: false }
  const initial = schemaSnap(
    [{ id: 'tbl1', name: 'users', columns: [{ id: 'col1', table_id: 'tbl1', name: 'id', col_type: 'UUID' }] }],
    1,
  )
  get.mockResolvedValue({ data: { success: true, schema: initial } })
  post.mockResolvedValue({ data: { success: true, schema: initial } })

  const wrapper = mount(DbSchema)
  await flushPromises()

  // Simulate a real browser click event whose x/y alias clientX/clientY (490, 60).
  const addBtn = wrapper.findAll('.de-toolbar button').find(b => b.text().includes('+ Table'))!
  const clickEvent = new MouseEvent('click', { bubbles: true, clientX: 490, clientY: 60 })
  Object.defineProperty(clickEvent, 'x', { value: 490 })
  Object.defineProperty(clickEvent, 'y', { value: 60 })
  addBtn.element.dispatchEvent(clickEvent)
  await flushPromises()

  expect(post).toHaveBeenCalledTimes(1)
  const toolbarPayload = post.mock.calls[0][1] as { commands: Array<{ type: string; body: Record<string, unknown> }> }
  expect(toolbarPayload.commands.map(c => c.type)).toEqual([
    'chestor.db_schema.events:table.added',
    'chestor.db_schema.events:column.added',
  ])
  expect(toolbarPayload.commands.some(c => c.type === 'chestor.db_schema.events:layout.position-set')).toBe(false)

  // Right-click "Add table here" on the canvas MUST still persist LAYOUT_POSITION_SET at the chosen coordinates.
  wrapper.findComponent({ name: 'VueFlow' }).vm.$emit('pane-context-menu', {
    event: new MouseEvent('contextmenu', { clientX: 320, clientY: 240 }),
  })
  await flushPromises()
  await wrapper.findAll('button').find(b => b.text().includes('Add table here'))!.trigger('click')
  await flushPromises()

  expect(post).toHaveBeenCalledTimes(2)
  const canvasPayload = post.mock.calls[1][1] as { commands: Array<{ type: string; body: Record<string, unknown> }> }
  expect(canvasPayload.commands.map(c => c.type)).toEqual([
    'chestor.db_schema.events:table.added',
    'chestor.db_schema.events:column.added',
    'chestor.db_schema.events:layout.position-set',
  ])
  expect(canvasPayload.commands[2].body).toMatchObject({ x: 320, y: 240 })
  wrapper.unmount()
})
