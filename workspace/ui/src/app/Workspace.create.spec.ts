// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, loadByTagName, on } from '@wippy-fe/proxy'
import Workspace from './Workspace.vue'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() }, on: vi.fn(), loadByTagName: vi.fn() }))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { computed } = await import('vue')
  return { useProps: () => computed(() => ({ route: '' })), useEvents: () => vi.fn() }
})
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

const ENTRIES = '/api/v1/workspace/entries'
const WORKFLOW_TAG = 'test-workflow-setup'
const SELF_CONTAINED_TAG = 'test-self-contained-create'
const TYPES = [
  {
    value: 'flow',
    label: 'Workflow',
    icon: 'tabler:route',
    color: '',
    creatable: true,
    create: { view: WORKFLOW_TAG, surface: 'popup', submit_nonce: true },
  },
  {
    value: 'webhook',
    label: 'Webhook',
    icon: 'tabler:webhook',
    color: '',
    creatable: true,
    create: { view: SELF_CONTAINED_TAG, surface: 'popup' },
  },
]

if (!customElements.get(WORKFLOW_TAG)) {
  customElements.define(WORKFLOW_TAG, class extends HTMLElement {})
}
if (!customElements.get(SELF_CONTAINED_TAG)) {
  customElements.define(SELF_CONTAINED_TAG, class extends HTMLElement {})
}

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

function mockApi() {
  vi.mocked(on).mockReturnValue(vi.fn())
  vi.mocked(loadByTagName).mockResolvedValue(undefined as never)
  vi.mocked(api.get).mockImplementation(async (url: string) => {
    if (url === `${ENTRIES}/types`) return { data: { success: true, types: TYPES } } as never
    if (url === ENTRIES) return { data: { success: true, entries: [] } } as never
    return { data: { success: false } } as never
  })
}

describe('Workspace custom create views', () => {
  it('renders header, Cancel, and Create buttons and bumps submit-nonce for submit-nonce create views', async () => {
    mockApi()
    wrapper = mount(Workspace, { global: { plugins: [PrimeVuePlugin] } })
    await flushPromises()

    await wrapper.get('button[aria-label="New"]').trigger('click').catch(() => wrapper!.findAll('button').find(b => b.text().includes('New'))!.trigger('click'))
    await flushPromises()
    await wrapper.findAll('.ws-type-btn').find(b => b.text().includes('Workflow'))!.trigger('click')
    await flushPromises()

    const panel = wrapper.get('.ws-create-panel')
    expect(panel.text()).toContain('New Workflow')
    const buttons = panel.findAll('button')
    const cancelBtn = buttons.find(b => b.text().trim() === 'Cancel')
    const createBtn = buttons.find(b => b.text().trim() === 'Create')
    expect(cancelBtn).toBeDefined()
    expect(createBtn).toBeDefined()

    const el = panel.get(WORKFLOW_TAG).element as HTMLElement
    expect(el.getAttribute('submit-nonce')).toBeNull()

    await createBtn!.trigger('click')
    await flushPromises()
    expect(el.getAttribute('submit-nonce')).toBe('1')

    await createBtn!.trigger('click')
    await flushPromises()
    expect(el.getAttribute('submit-nonce')).toBe('2')

    el.dispatchEvent(new CustomEvent('submit-state', { detail: { saving: true }, bubbles: true, composed: true }))
    await flushPromises()
    expect(createBtn!.attributes('disabled')).toBeDefined()
    expect(cancelBtn!.attributes('disabled')).toBeDefined()

    el.dispatchEvent(new CustomEvent('submit-state', { detail: { saving: false }, bubbles: true, composed: true }))
    await flushPromises()
    expect(createBtn!.attributes('disabled')).toBeUndefined()

    el.dispatchEvent(new CustomEvent('created', { detail: { id: 'wf-1' }, bubbles: true, composed: true }))
    await flushPromises()
    expect(wrapper.find('.ws-create-panel').exists()).toBe(false)
  })

  it('does not add duplicate host buttons for self-contained custom create views', async () => {
    mockApi()
    wrapper = mount(Workspace, { global: { plugins: [PrimeVuePlugin] } })
    await flushPromises()

    await wrapper.findAll('button').find(b => b.text().includes('New'))!.trigger('click')
    await flushPromises()
    await wrapper.findAll('.ws-type-btn').find(b => b.text().includes('Webhook'))!.trigger('click')
    await flushPromises()

    const panel = wrapper.get('.ws-create-panel')
    expect(panel.findAll('button')).toHaveLength(0)
    expect(panel.find('.ws-dialog-foot').exists()).toBe(false)
  })
})
