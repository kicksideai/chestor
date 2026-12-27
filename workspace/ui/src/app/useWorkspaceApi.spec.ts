// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, on } from '@wippy-fe/proxy'
import { useWorkspaceApi } from './useWorkspaceApi'
import Workspace from './Workspace.vue'
import EntryRenderer from './EntryRenderer.vue'
import ShareHost from './ShareHost.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
  on: vi.fn(),
  loadByTagName: vi.fn().mockRejectedValue(new Error('not needed')),
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { computed } = await import('vue')
  const props = computed(() => ({ route: '' }))
  return { useProps: () => props, useEvents: () => vi.fn() }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const RAW_ID = 'a/b?c#d'
const ENCODED_ID = 'a%2Fb%3Fc%23d'
const ENTRIES = '/api/v1/workspace/entries'

let wrapper: VueWrapper | undefined

beforeEach(() => {
  vi.resetAllMocks()
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('useWorkspaceApi path encoding', () => {
  it('percent-encodes entry ids across get, breadcrumbs, update, move, and remove', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: { success: true, entry: { id: RAW_ID }, breadcrumbs: [] } } as never)
    vi.mocked(api.put).mockResolvedValue({ data: { success: true, entry: { id: RAW_ID } } } as never)
    vi.mocked(api.post).mockResolvedValue({ data: { success: true } } as never)
    vi.mocked(api.delete).mockResolvedValue({ data: { success: true, in_progress: false } } as never)

    const ws = useWorkspaceApi()
    await ws.get(RAW_ID)
    await ws.breadcrumbs(RAW_ID)
    await ws.update(RAW_ID, { name: 'Renamed' })
    await ws.move(RAW_ID, 'folder-1')
    await ws.remove(RAW_ID)

    expect(api.get).toHaveBeenNthCalledWith(1, `${ENTRIES}/${ENCODED_ID}`)
    expect(api.get).toHaveBeenNthCalledWith(2, `${ENTRIES}/${ENCODED_ID}/breadcrumbs`)
    expect(api.put).toHaveBeenCalledWith(`${ENTRIES}/${ENCODED_ID}`, { name: 'Renamed' })
    expect(api.post).toHaveBeenCalledWith(`${ENTRIES}/${ENCODED_ID}/move`, { parent_id: 'folder-1' })
    expect(api.delete).toHaveBeenCalledWith(`${ENTRIES}/${ENCODED_ID}`)
  })
})

describe('Workspace URL path encoding', () => {
  it('percent-encodes uploadId in source-url and entry id in share endpoints', async () => {
    const fileEntry = {
      id: RAW_ID,
      type: 'file',
      name: 'Spec.pdf',
      status: 'active',
      access_level: 15,
      renderer: 'wc-resource-view',
      meta: { upload_id: RAW_ID, content_type: 'application/pdf' },
    }
    vi.mocked(on).mockReturnValue(vi.fn())
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === `${ENTRIES}/types`) {
        return { data: { success: true, types: [{ value: 'file', label: 'File', icon: 'tabler:file', color: '', creatable: false }] } } as never
      }
      if (url === ENTRIES) {
        return { data: { success: true, entries: [fileEntry] } } as never
      }
      return { data: { success: false } } as never
    })

    wrapper = mount(Workspace, {
      global: {
        plugins: [PrimeVuePlugin],
        stubs: { EntryRenderer: true, ShareHost: true },
      },
    })
    await flushPromises()

    await wrapper.get('.ws-row').trigger('click')
    const renderer = wrapper.findComponent(EntryRenderer)
    expect(renderer.exists()).toBe(true)
    expect(renderer.props('attrs')).toMatchObject({
      'source-url': `/api/v1/uploads/${ENCODED_ID}/raw`,
    })

    await wrapper.get('button[aria-label="Share"]').trigger('click')
    const shareHost = wrapper.findComponent(ShareHost)
    expect(shareHost.exists()).toBe(true)
    const shareConfig = JSON.parse(shareHost.props('config') as string)
    expect(shareConfig.access_url).toBe(`/api/v1/component-access/grants/${ENCODED_ID}`)
    expect(shareConfig.share_url).toBe(`/api/v1/component-access/share/${ENCODED_ID}`)
  })
})
