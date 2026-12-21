// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, on } from '@wippy-fe/proxy'
import Workspace from './Workspace.vue'

const state = vi.hoisted(() => ({ route: undefined as { value: string } | undefined }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() }, on: vi.fn() }))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { ref, computed } = await import('vue')
  const route = ref('')
  state.route = route
  const props = computed(() => ({ route: route.value }))
  return { useProps: () => props, useEvents: () => vi.fn() }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const ENTRIES = '/api/v1/workspace/entries'
const TYPES = [{ value: 'note', label: 'Note', icon: 'tabler:note', color: '', creatable: false }]
const NOTE = { id: 'note-1', type: 'note', name: 'Large thread', status: 'active' }

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  state.route!.value = ''
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

it('holds one view of the open entry: the full view replaces the side preview', async () => {
  vi.mocked(on).mockReturnValue(vi.fn())
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === `${ENTRIES}/types`) return { data: { success: true, types: TYPES } } as never
    if (url === ENTRIES) return { data: { success: true, entries: [NOTE] } } as never
    return { data: { success: false } } as never
  })

  wrapper = mount(Workspace, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  await wrapper.get('.ws-row').trigger('click')
  expect(wrapper.find('.ws-preview').exists()).toBe(true)
  expect(wrapper.find('.ws-manage').exists()).toBe(false)

  state.route!.value = NOTE.id
  await flushPromises()
  expect(wrapper.find('.ws-manage').exists()).toBe(true)
  expect(wrapper.find('.ws-preview').exists()).toBe(false)

  state.route!.value = ''
  await flushPromises()
  expect(wrapper.find('.ws-manage').exists()).toBe(false)
})

it('gives a cut entry name its full text as a tooltip', async () => {
  // happy-dom lays nothing out: every element reports more text than it has room for.
  vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(400)
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(200)
  vi.mocked(on).mockReturnValue(vi.fn())
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === `${ENTRIES}/types`) return { data: { success: true, types: TYPES } } as never
    if (url === ENTRIES) return { data: { success: true, entries: [NOTE] } } as never
    return { data: { success: false } } as never
  })

  wrapper = mount(Workspace, { global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  expect(wrapper.get('.ws-row-name').attributes('title')).toBe(NOTE.name)
  await wrapper.get('.ws-row').trigger('click')
  expect(wrapper.get('.ws-preview-title').attributes('title')).toBe(NOTE.name)
})
