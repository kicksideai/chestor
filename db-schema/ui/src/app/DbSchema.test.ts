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

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (url: string) => get(url),
    post: (url: string, body: unknown) => post(url, body),
  },
  on: () => () => {},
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

beforeEach(() => {
  get.mockReset()
  post.mockReset()
  props.value = { entryId: 'a/b?c#d', mode: 'full', readOnly: false }
})

it('percent-encodes entryId in schema read and apply API paths', async () => {
  get.mockResolvedValue({ data: { success: true, schema: { thread_id: 't1', tables: [], relations: [] } } })
  post.mockResolvedValue({ data: { success: true, schema: { thread_id: 't1', tables: [], relations: [] } } })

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
