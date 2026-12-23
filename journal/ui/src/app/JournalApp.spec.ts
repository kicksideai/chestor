// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { onMounted, ref } from 'vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import JournalApp from './JournalApp.vue'

const stylesCss = readFileSync(resolve(__dirname, '../styles.css'), 'utf8')

const props = ref<{ entryId: string; mode: string; readOnly?: boolean }>({ entryId: 'j1', mode: 'full', readOnly: false })
const get = vi.fn()
const post = vi.fn()
const put = vi.fn()

vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (url: string) => get(url),
    post: (url: string, body: unknown) => post(url, body),
    put: (url: string, body: unknown) => put(url, body),
  },
  on: () => () => {},
}))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => props,
  useHostVisibilityRefresh: (task: () => void) => onMounted(task),
}))

const now = Math.floor(Date.now() / 1000)
const tasks = [
  { id: 'root', title: 'Launch', status: 'in_progress', revision: 1, created_at: now - 9000, updated_at: now - 60, claim: 'Ship cleanly to production.' },
  { id: 'gate', title: 'Legal review', status: 'blocked', parent_task_id: 'root', revision: 1, created_at: now - 9000, updated_at: now - 600 },
  { id: 'next-1', title: 'Publish docs', status: 'open', parent_task_id: 'root', revision: 1, created_at: now - 4000, updated_at: now - 300 },
]
const events = [
  { id: 'e3', seq: 13, event_type: 'blocker', title: 'Waiting on counsel', body: 'Need final **sign-off** before release.', ts: now - 120, actor_id: 'reviewer', task_id: 'gate', tags: ['legal'] },
  { id: 'e2', seq: 12, event_type: 'milestone', title: 'Phase 1 verified', body: 'All 82 tests pass.', ts: now - 600, actor_id: 'planner', task_id: 'root' },
  { id: 'e1', seq: 10, event_type: 'decision', title: 'Ship in two waves', body: 'Wave 1 covers EU, wave 2 covers US.', ts: now - 3600, actor_id: 'planner', task_id: 'root' },
]

interface Extra {
  spans?: unknown[]
  tasks?: typeof tasks
  leases?: unknown[]
  branchFacts?: unknown[]
  digest?: string
}

function respond(lastSeq: number, recentEvents: unknown[] = events, extra: Extra = {}) {
  const tree = extra.tasks || tasks
  get.mockImplementation(async (url: string) => {
    if (url.includes('/tree')) return { data: { success: true, tree: { children: [{ ...tree[0], children: tree.slice(1) }] } } }
    if (url.includes('/health')) return { data: { success: true, health: { status: 'ok' } } }
    if (url.includes('/frontier')) {
      return { data: { success: true, frontier: { actionable: [{ task_id: 'next-1', why_now: 'Ready to pick up' }] } } }
    }
    if (url.includes('/graphs/current-work')) {
      return {
        data: {
          success: true,
          result: {
            graph: { id: 'current-work', title: 'Current Work', kind: 'current-work', node_count: 2, edge_count: 1 },
            nodes: [
              { id: 'event:e1', label: 'Ship in two waves', kind: 'decision', summary: 'Wave 1 EU, Wave 2 US', updated_at: now - 3600 },
              { id: 'task:gate', label: 'Legal review', kind: 'task', status: 'blocked', summary: 'Awaiting counsel', updated_at: now - 600 },
            ],
            edges: [{ id: 'ed1', from: 'event:e1', to: 'task:gate', kind: 'decides' }],
          },
        },
      }
    }
    if (url.includes('/branch')) {
      return {
        data: {
          success: true,
          branch: {
            task: tasks[1],
            ancestors: [tasks[0]],
            children: [],
            facts: extra.branchFacts ?? [events[0]],
            deps: { incoming: [{ from_task_id: 'root', to_task_id: 'gate', kind: 'blocks' }], outgoing: [] },
          },
        },
      }
    }
    if (url.includes('/events/e1')) return { data: { success: true, event: events[2] } }
    if (url.includes('/events?')) return { data: { success: true, page: { events: [], has_more: false } } }
    return {
      data: {
        success: true,
        journal: {
          journal_id: 'j1',
          stats: { total: 42, last_seq: lastSeq, open_task_count: 3, artifact_count: 1 },
          journal_state: {
            digest: extra.digest ?? 'Phase 1 verified; finishing **Legal review** before wave 1 rollout.',
            digest_updated_at: now - 300,
            digest_source_seq: lastSeq,
          },
          artifacts: [{ id: 'a1', title: 'release-checklist.md', kind: 'Report', created_at: now - 200 }],
          graphs: [{ id: 'current-work', title: 'Current Work', kind: 'current-work', node_count: 2, edge_count: 1 }],
          events: recentEvents,
          event_page: { has_more: false },
          cursors: { items: [] },
          spans: { items: extra.spans || [] },
          work_control: {
            now,
            leases: extra.leases || [{
              lease_id: 'l1', agent_id: 'planner', task_id: 'root', task_title: 'Launch',
              capability: 'WRITE', issued_at: now - 60, expires_at: now + 600, remaining_s: 600,
            }],
            resumable: [],
            counts: { active: 1, write: 1, planning: 0, resumable: 0 },
            limit: 100,
            has_more: false,
          },
        },
      },
    }
  })
}

async function open(attachTo?: HTMLElement) {
  const wrapper = mount(JournalApp, { attachTo, global: { plugins: [PrimeVuePlugin] } })
  await flushPromises()
  return wrapper
}

beforeEach(() => {
  localStorage.clear()
  get.mockReset()
  post.mockReset()
  put.mockReset()
  props.value = { entryId: 'j1', mode: 'full', readOnly: false }
})
afterEach(() => { vi.useRealTimers() })

it('opens on Brief showing executive summary, blockers, recent decisions, active work, and artifacts without internal jargon', async () => {
  respond(13)
  const wrapper = await open()
  const text = wrapper.text()
  expect(text).toContain('Executive Summary')
  expect(text).toContain('Legal review')
  expect(text).toContain('Waiting on counsel')
  expect(text).toContain('Ship in two waves')
  expect(text).toContain('release-checklist.md')
  expect(text).not.toMatch(/OrbitPanel|FamilyMark|FocusPath|Record orbit|Hangs from|authority|mutation/i)
  wrapper.unmount()
})

it('renders a dedicated compact recovery card in mode="preview"', async () => {
  props.value = { entryId: 'j1', mode: 'preview', readOnly: false }
  respond(13)
  const wrapper = await open()
  expect(wrapper.find('.jr-preview-card').exists()).toBe(true)
  expect(wrapper.find('.jr-nav-tabs').exists()).toBe(false)
  expect(wrapper.text()).toContain('Blockers')
  expect(wrapper.text()).toContain('Open journal')
  await wrapper.get('.jr-preview-head .jr-btn-primary').trigger('click')
  expect(wrapper.find('.jr-nav-tabs').exists()).toBe(true)
  wrapper.unmount()
})

it('switches to Timeline, renders Markdown prose, folds bookkeeping, and opens the slide-over reader', async () => {
  localStorage.setItem('chestor.journal.seen:j1', '12')
  respond(15, [
    ...events,
    { id: 'u1', seq: 14, event_type: 'task.updated', title: 'Legal review', ts: now - 50, actor_id: 'planner', task_id: 'gate' },
    { id: 'u2', seq: 15, event_type: 'task.updated', title: 'Legal review', ts: now - 40, actor_id: 'planner', task_id: 'gate' },
  ])
  const wrapper = await open()
  await wrapper.findAll('.jr-nav-tab').find(b => b.text().includes('Timeline'))!.trigger('click')
  expect(wrapper.text()).toContain('new since your last visit')
  expect(wrapper.html()).toContain('<strong>sign-off</strong>')
  expect(wrapper.text()).toContain('2 updates')

  await wrapper.find('.jr-entry-title').trigger('click')
  await flushPromises()
  expect(wrapper.find('.jr-drawer').exists()).toBe(true)
  expect(wrapper.get('.jr-drawer').text()).toContain('Provenance & Context')
  wrapper.unmount()
})

it('opens Tasks & Branches and lets humans transition a blocked task', async () => {
  respond(13)
  post.mockResolvedValue({ data: { success: true } })
  const wrapper = await open()
  await wrapper.findAll('.jr-nav-tab').find(b => b.text().includes('Tasks'))!.trigger('click')
  await flushPromises()
  await wrapper.findAll('.jr-tree-node').find(n => n.text().includes('Legal review'))!.trigger('click')
  await flushPromises()
  expect(get).toHaveBeenCalledWith('/api/v1/workspace/journals/j1/branch?task_id=gate&fact_limit=100')
  expect(wrapper.get('.jr-branch-title').text()).toBe('Legal review')

  await wrapper.findAll('.jr-branch-actions button').find(b => b.text().includes('Unblock'))!.trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/workspace/journals/j1/tasks/gate/transition', { action: 'unblock', reason: undefined })
  wrapper.unmount()
})

it('renders the interactive Graph view with readable cards and inspector', async () => {
  respond(13)
  const wrapper = await open()
  await wrapper.findAll('.jr-nav-tab').find(b => b.text().includes('Graph'))!.trigger('click')
  await flushPromises()
  expect(wrapper.findAll('.jr-gnode')).toHaveLength(2)
  expect(wrapper.get('.jr-inspector').text()).toContain('Ship in two waves')
  wrapper.unmount()
})

it('publishes a human entry via the Log entry composer and updates summary via PUT /digest', async () => {
  respond(13)
  post.mockResolvedValue({ data: { success: true, journal: { event_id: 'ev-new' } } })
  put.mockResolvedValue({ data: { success: true } })
  const wrapper = await open()

  await wrapper.get('.jr-actions .jr-btn-primary').trigger('click')
  await wrapper.get('#jr-comp-title').setValue('Adopt theme tokens everywhere')
  await wrapper.get('#jr-comp-body').setValue('Zero hardcoded hex colors.')
  await wrapper.get('.jr-modal-foot .jr-btn-primary').trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/workspace/journals/j1/events', expect.objectContaining({
    event_type: 'note',
    title: 'Adopt theme tokens everywhere',
    body: 'Zero hardcoded hex colors.',
  }))

  await wrapper.findAll('.jr-digest-actions button').find(b => b.text().includes('Edit summary'))!.trigger('click')
  await wrapper.get('#jr-digest-text').setValue('Updated executive digest.')
  await wrapper.get('.jr-modal-foot .jr-btn-primary').trigger('click')
  await flushPromises()
  expect(put).toHaveBeenCalledWith('/api/v1/workspace/journals/j1/digest', { digest: 'Updated executive digest.', source_seq: 13 })
  wrapper.unmount()
})

it('strictly hides all write actions when read-only is true', async () => {
  props.value = { entryId: 'j1', mode: 'full', readOnly: true }
  respond(13)
  const wrapper = await open()
  expect(wrapper.text()).not.toContain('Log entry')
  expect(wrapper.text()).not.toContain('Edit summary')
  expect(wrapper.text()).not.toContain('Unblock')
  wrapper.unmount()
})

it('searches via Smart and Exact modes in the global search modal', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  respond(13)
  post.mockResolvedValue({ data: { success: true, events: [{ id: 'e9', seq: 9, event_type: 'finding', title: 'Counsel letter', ts: now - 50 }] } })
  const wrapper = await open()
  await wrapper.get('.jr-search-trigger').trigger('click')
  await wrapper.get('input[type="search"]').setValue('legal')
  await vi.advanceTimersByTimeAsync(400)
  await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/workspace/journals/j1/search', { query: 'legal', limit: 30 })

  await wrapper.findAll('.jr-modal .jr-subtab').find(b => b.text().includes('Exact'))!.trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/workspace/journals/j1/search_text', { query: 'legal', limit: 30 })
  wrapper.unmount()
})

it('states a missing journal id without issuing requests', async () => {
  props.value = { entryId: '', mode: 'full' }
  const wrapper = await open()
  expect(wrapper.text()).toContain('Journal entry id is required.')
  expect(get).not.toHaveBeenCalled()
  wrapper.unmount()
})

it('ignores a delayed read from the previous journal after switching entries', async () => {
  respond(25)
  const current = get.getMockImplementation()!
  let resolveOld!: (response: unknown) => void
  get.mockImplementation((url: string) => (url.includes('/j1?') ? new Promise(r => { resolveOld = r }) : current(url)))
  const wrapper = await open()
  props.value = { entryId: 'j2', mode: 'full' }
  await flushPromises()
  resolveOld({ data: { success: true, journal: { events: [], stats: { last_seq: 7 } } } })
  await flushPromises()
  expect(localStorage.getItem('chestor.journal.seen:j2')).toBe('25')
  wrapper.unmount()
})

it('stops polling once a journal returns 404 gone', async () => {
  vi.useFakeTimers()
  respond(13)
  const wrapper = await open()
  get.mockImplementation(async () => { throw { response: { status: 404, data: { error: 'not found' } } } })
  await vi.advanceTimersByTimeAsync(15000)
  await flushPromises()
  expect(wrapper.text()).toContain('deleted or is no longer shared')
  const count = get.mock.calls.length
  await vi.advanceTimersByTimeAsync(60000)
  await flushPromises()
  expect(get.mock.calls.length).toBe(count)
  wrapper.unmount()
})

it('inherits 100% platform theme tokens with zero hardcoded hex/rgb colors and zero faint text tokens', () => {
  expect(stylesCss).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
  expect(stylesCss).not.toMatch(/\brgba?\s*\(/)
  expect(stylesCss).not.toMatch(/--kx-text-faint/)
  expect(stylesCss).not.toMatch(/--kx-text-fainter/)
  expect(stylesCss).toContain('@import "@wippy-fe/theme/theme-config.css"')
  expect(stylesCss).toContain('@import "@kickside/ui-kit/kx-tokens.css"')
})
