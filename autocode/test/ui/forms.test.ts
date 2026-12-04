// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mocks, driver, claudeLike, option, render, respond, normal, account, image } from './fixtures.ts'
import { describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { nextTick, reactive } from 'vue'
import DriverOptions from '../../ui/src/app/driver-options.vue'
import TaskForm from '../../ui/src/app/task-form.vue'
import TaskConfig from '../../ui/src/app/task-config.vue'
import DriverAccount from '../../ui/src/app/driver-account.vue'

describe('option drafts', () => {
  it('shows basic controls first with human labels before technical keys and retains every option', () => {
    const w = render(DriverOptions, { options: [
      { ...option, name: 'technical_key', label: 'Technical option', section: 'advanced' },
      { ...option, name: 'effort', label: 'Effort', section: 'basic', order: 2 },
      { ...option, name: 'model', label: 'Model', section: 'basic', order: 1 },
    ], modelValue: {} })
    const heads = w.findAll('.ac-option-head')
    expect(heads.map(h => h.get('span').text())).toEqual(['Model', 'Effort', 'Technical option'])
    expect(heads[2].get('small').text()).toContain('technical_key')
  })
  it.each([
    { type: 'text', schema: undefined, initial: 'read', empty: '' },
    { type: 'string', schema: { type: 'string' }, initial: 'read', empty: '' },
    { type: 'ids', schema: { type: 'array', items: { type: 'string' } }, initial: ['read'], empty: [] },
  ])('preserves an explicitly cleared $type override and resets defaults separately', async ({ type, schema, initial, empty }) => {
    const w = render(DriverOptions, { options: [{ ...option, name: 'tools', label: 'Tools', type, schema, default: 'read,bash,edit,write' }], modelValue: { tools: initial } })
    await w.get('input[aria-label="Tools"]').setValue('')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{ tools: empty }])
    await w.setProps({ modelValue: { tools: empty } })
    expect(w.get('input[aria-label="Tools"]').attributes('placeholder')).toBe('Empty override')
    await w.get('button[aria-label="Use default for Tools"]').trigger('click')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{}])
    expect(w.emitted('invalid')?.at(-1)).toEqual([0])
  })
  it('does not silently restore defaults when the schema refuses an empty string', async () => {
    const w = render(DriverOptions, { options: [{ ...option, type: 'string', schema: { type: 'string', minLength: 1 } }], modelValue: { config: 'keep' } })
    await w.get('input[aria-label="Configuration"]').setValue('')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(w.emitted('invalid')?.at(-1)).toEqual([1])
  })
  it.each([
    { type: 'number', schema: { type: 'number', minimum: 0 }, raw: '1.5', value: 1.5 },
    { type: 'integer', schema: { type: 'integer', minimum: 1 }, raw: '3', value: 3 },
    { type: 'string', schema: { type: 'number' }, raw: '2.5', value: 2.5 },
  ])('parses $type options before schema validation', async ({ type, schema, raw, value }) => {
    const w = render(DriverOptions, { options: [{ ...option, name: 'limit', type, schema }], modelValue: {} })
    await w.get('input[aria-label="Configuration"]').setValue(raw)
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{ limit: value }])
    expect(w.emitted('invalid')?.at(-1)).toEqual([0])
  })
  it('rejects nonfinite numbers and fractional integers without replacing the last valid value', async () => {
    const w = render(DriverOptions, { options: [{ ...option, type: 'integer', schema: { type: 'integer' } }], modelValue: { config: 3 } })
    for (const raw of ['no number', 'Infinity', '1.5']) {
      await w.get('input[aria-label="Configuration"]').setValue(raw)
      expect(w.emitted('update:modelValue')).toBeUndefined()
      expect(w.emitted('invalid')?.at(-1)).toEqual([1])
    }
    await w.get('input[aria-label="Configuration"]').setValue('')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{}])
  })

  it('keeps the valid value when a draft is invalid', async () => {
    const w = render(DriverOptions, { options: [option], modelValue: { config: { keep: true } } })
    await w.get('textarea').setValue('{broken')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(w.emitted('invalid')?.at(-1)).toEqual([1])
  })
  it('reconciles drafts after an authoritative value change', async () => {
    const w = render(DriverOptions, { options: [option], modelValue: { config: {} } })
    await w.get('textarea').setValue('{broken')
    await w.setProps({ modelValue: { config: { replacement: true } } })
    expect(w.get('textarea').element.value).toContain('replacement')
    expect(w.emitted('invalid')?.at(-1)).toEqual([0])
  })
  it('rejects valid JSON that fails the supplied option schema', async () => {
    const w = render(DriverOptions, { options: [option], modelValue: {} })
    await w.get('textarea').setValue('[]')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(w.emitted('invalid')?.at(-1)).toEqual([1])
  })
  it('filters batch profiles and labels controls', () => {
    const w = render(DriverOptions, { options: [option, { ...option, name: 'interactive', profiles: ['interactive'] }], modelValue: {} })
    expect(w.findAll('textarea')).toHaveLength(1)
    expect(w.get('textarea').attributes('aria-label')).toBeTruthy()
    expect(w.get('input').attributes('aria-label')).toBeTruthy()
  })
})
describe('credential selection', () => {
  function card() {
    mocks.props.value.config = { driver, busy: false }
    return render(DriverAccount)
  }
  it('offers only subscription login for Claude', () => {
    mocks.props.value.config = { driver: { ...claudeLike, id: 'claude', title: 'Claude Code' } }
    const w = render(DriverAccount)
    expect(w.findAll('select option').map(choice => choice.attributes('value'))).toEqual(['file:.claude/.credentials.json', 'env:CLAUDE_CODE_OAUTH_TOKEN'])
    expect(w.text()).not.toContain('API key')
    expect(w.text()).not.toContain('Custom endpoint')
  })
  it('switches a saved Claude login file to an empty, masked token field', async () => {
    const claude = { ...claudeLike, id: 'claude', title: 'Claude Code' }
    mocks.props.value.config = { driver: claude, account: {
      id: 'claude-account', label: 'Claude', credential_kind: claude.credentials[0]!.id,
    } }
    const w = render(DriverAccount)
    await w.get('select').setValue(claude.credentials[1]!.id)
    const token = w.get<HTMLInputElement>('input[type=password]')
    expect(token.element.value).toBe('')
    expect(w.get<HTMLButtonElement>('.da-btn').element.disabled).toBe(true)
    await token.setValue('fake-claude-setup-token-for-test')
    await w.get('.da-btn').trigger('click')
    expect(mocks.emit).toHaveBeenCalledWith('submit', expect.objectContaining({ credential_kind: claude.credentials[1]!.id }))
  })
  it('clears secrets and endpoints on a credential-kind change', async () => {
    const w = card()
    await w.get('textarea').setValue('old secret')
    await w.get('select').setValue('login')
    expect(w.get('textarea').element.value).toBe('')
  })
  it('ignores a late file read after the kind changes', async () => {
    const w = card()
    let complete: (value: string) => void = () => {}
    await w.get('.da-drop').trigger('drop', { dataTransfer: { files: [{ name: 'key.txt', size: 5, text: () => new Promise<string>(resolve => { complete = resolve }) }] } })
    await w.get('select').setValue('login')
    complete('late secret')
    await flushPromises()
    expect(w.get('textarea').element.value).toBe('')
    expect(w.text()).not.toContain('key.txt loaded')
  })
  it('catches file read errors and clears them on a successful drop', async () => {
    const w = card()
    await w.get('.da-drop').trigger('drop', { dataTransfer: { files: [{ name: 'bad.txt', size: 5, text: () => Promise.reject(new Error('read failed')) }] } })
    await flushPromises()
    expect(w.text()).toContain('Could not read')
    await w.get('.da-drop').trigger('drop', { dataTransfer: { files: [{ name: 'key.txt', size: 5, text: () => Promise.resolve('valid') }] } })
    await flushPromises()
    expect(w.text()).not.toContain('Could not read')
  })
  it('freezes the credential fields while saving', async () => {
    const w = card()
    reactive(mocks.props).value.config.busy = true
    await nextTick()
    expect(w.get('select').element.disabled).toBe(true)
    expect(w.get('textarea').element.disabled).toBe(true)
  })
})

describe('workflow option validity', () => {
  it('does not publish another configuration while an option draft is invalid', async () => {
    normal()
    mocks.props.value.config = { agent: 'agent', image_id: 'i', prompt: 'Task', options: { config: {} } }
    mocks.get.mockImplementation(async path => ({ data: { success: true, ...respond(path), ...(path.endsWith('/catalog') ? { agents: [{ ...driver, options: [option] }] } : {}) } }))
    const w = render(TaskConfig)
    await flushPromises()
    mocks.emit.mockClear()
    await w.get('textarea[rows="2"]').setValue('{broken')
    await w.get('textarea[rows="4"]').setValue('Changed task')
    expect(mocks.emit.mock.calls.filter(([name]) => name === 'config-changed')).toHaveLength(0)
    expect(w.text()).toContain('invalid')
    await w.get('textarea[rows="2"]').setValue('{"fixed":true}')
    const changes = mocks.emit.mock.calls.filter(([name]) => name === 'config-changed')
    expect(changes).toHaveLength(1)
    expect(changes[0]?.[1]).toMatchObject({ prompt: 'Changed task', options: { config: { fixed: true } } })
  })
})

describe('workflow run timeout', () => {
  it('emits the run timeout and preserves explicit clearing', async () => {
    normal()
    mocks.props.value.config = { agent: 'agent', image_id: 'i', prompt: 'Task', run_timeout: '5m' }
    const w = render(TaskConfig)
    await flushPromises()
    mocks.emit.mockClear()
    const input = w.findAll('input').find(i => i.attributes('placeholder') === 'Use configured timeout')!
    expect((input.element as HTMLInputElement).value).toBe('5m')
    await input.setValue('10m')
    await input.trigger('change')
    let changes = mocks.emit.mock.calls.filter(([name]) => name === 'config-changed')
    expect(changes.at(-1)?.[1]).toMatchObject({ run_timeout: '10m' })
    expect(changes.at(-1)?.[1]).not.toHaveProperty('timeout')
    await input.setValue('')
    await input.trigger('change')
    changes = mocks.emit.mock.calls.filter(([name]) => name === 'config-changed')
    expect(changes.at(-1)?.[1]?.run_timeout).toBe('')
  })
})

describe('credential metadata validation', () => {
  it('validates the declared credential format before submission', async () => {
    mocks.props.value.config = { driver: { ...driver, credentials: [{ ...driver.credentials[0], format: 'single_line' }] }, limits: { label_bytes: 10, secret_bytes: 20, endpoint_url_bytes: 50, endpoint_model_bytes: 10 } }
    const w = render(DriverAccount)
    await w.get('textarea').setValue('line one\nline two')
    expect(w.text()).toContain('single line')
    expect(w.get<HTMLButtonElement>('button.da-btn').element.disabled).toBe(true)
  })
  it('rejects arrays for a credential declared as a JSON object', async () => {
    mocks.props.value.config = { driver: { ...driver, credentials: [{ ...driver.credentials[1], format: 'json_object' }] } }
    const w = render(DriverAccount)
    await w.get('textarea').setValue('[]')
    expect(w.text()).toContain('JSON object')
    expect(w.get<HTMLButtonElement>('button.da-btn').element.disabled).toBe(true)
  })
})

describe('web component props', () => {
  it('reports malformed credential-card configuration before rendering fields', () => {
    mocks.props.value.config = { driver: { ...driver, credentials: 4 } }
    const w = render(DriverAccount)
    expect(w.text()).toContain('configuration is invalid')
    expect(w.find('textarea').exists()).toBe(false)
  })
  it('reports malformed workflow configuration instead of normalizing it', async () => {
    normal()
    mocks.props.value.config = { agent: 'agent', options: [] }
    const w = render(TaskConfig)
    await flushPromises()
    expect(w.text()).toContain('configuration is invalid')
    expect(w.find('textarea').exists()).toBe(false)
  })
})

describe('batch defaults', () => {
  it('does not seed task options from an interactive-only default', () => {
    const w = render(DriverOptions, { options: [{ ...option, label: 'Batch only', name: 'batch', profiles: ['batch'], default: {} }, { ...option, label: 'Interactive only', name: 'interactive', profiles: ['interactive'], default: {} }], modelValue: {} })
    expect(w.text()).toContain('Batch only')
    expect(w.text()).not.toContain('Interactive only')
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })
})


describe('task account cooldown', () => {
  it('shows reconnect reasons and excludes the affected account from task starts', async () => {
    const reconnect = { ...account, agent: 'agent', label: 'Expired login', usable: false, reconnect_required: true,
      last_error: 'authentication_failed: OAuth session expired' }
    const w = render(TaskForm, { accounts: [reconnect], images: [image], workspaces: [] })
    await w.get('textarea').setValue('Task')
    expect(w.text()).toContain('Reconnect required')
    expect(w.text()).toContain('OAuth session expired')
    expect(w.get<HTMLButtonElement>('button.primary').element.disabled).toBe(true)
    await w.setProps({ accounts: [reconnect, { ...account, id: 'ready', agent: 'agent', label: 'Ready', usable: true }] })
    expect(w.text()).toContain('Auto (1 ready)')
    expect(w.get<HTMLButtonElement>('button.primary').element.disabled).toBe(false)
  })
  it('enables Start when cooldown expires without another account response', async () => {
    vi.useFakeTimers()
    try {
      const cooling = { ...account, agent: 'agent', label: 'Cooling', usable: true, unavailable_reason: undefined, cooldown_until: new Date(Date.now() + 2000).toISOString() }
      const w = render(TaskForm, { accounts: [cooling, { ...cooling, id: 'unavailable', label: 'Unavailable', usable: false }], images: [image], workspaces: [] })
      await w.get('textarea').setValue('Task')
      expect(w.get<HTMLButtonElement>('button.primary').element.disabled).toBe(true)
      expect(w.text()).toContain('cooling down until')
      expect(w.text()).not.toContain('Unavailable')
      await vi.advanceTimersByTimeAsync(3000)
      await nextTick()
      expect(w.get<HTMLButtonElement>('button.primary').element.disabled).toBe(false)
      expect(w.text()).toContain('Auto (1 ready)')
    } finally {
      vi.useRealTimers()
    }
  })
})


describe('task submission retries', () => {
  it('reuses the committed request key after its response is lost', async () => {
    const committed = new Map<string, string>()
    const requests: Record<string, unknown>[] = []
    mocks.post.mockImplementation(async (_path: string, body: Record<string, unknown>) => {
      requests.push(JSON.parse(JSON.stringify(body)) as Record<string, unknown>)
      const key = String(body.idempotency_key)
      const existing = committed.get(key)
      if (existing) return { data: { success: true, run_id: existing } }
      committed.set(key, `run-${committed.size + 1}`)
      throw new Error('Response lost')
    })
    const w = render(TaskForm, { accounts: [{ ...account, agent: 'agent', usable: true }], images: [image], workspaces: [] })
    await w.get('textarea').setValue('Task')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(w.text()).toContain('Response lost')
    expect(requests[0]?.idempotency_key).toEqual(expect.any(String))
    expect(requests[0]?.idempotency_key).toBeTruthy()
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(requests[1]).toEqual(requests[0])
    expect(committed.size).toBe(1)
    expect(w.emitted('started')).toEqual([['run-1']])
    await w.get('textarea').setValue('Task')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(requests[2]?.idempotency_key).not.toBe(requests[0]?.idempotency_key)
    await w.get('textarea').setValue('Changed task')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(requests[3]?.idempotency_key).not.toBe(requests[2]?.idempotency_key)
    expect(committed.size).toBe(3)
  })
})


describe('unattended driver options', () => {
  const other = { ...claudeLike, id: 'other', title: 'Other', unattended: { permission_mode: 'bypassPermissions', model: 'managed' } }
  function form() {
    mocks.post.mockClear()
    mocks.post.mockResolvedValue({ data: { success: true, run_id: 'queued' } })
    return render(TaskForm, {
      accounts: [claudeLike, other].map(d => ({ ...account, id: d.id, agent: d.id, usable: true })),
      images: [{ ...image, agents: [claudeLike.id, other.id] }], workspaces: [],
    }, [claudeLike, other])
  }
  it('leaves catalog defaults and unattended presets to submission', async () => {
    const w = form()
    expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({})
    await w.get('textarea').setValue('Task')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(mocks.post.mock.calls.at(-1)?.[1]).toMatchObject({ unattended: true, options: {} })
    expect(mocks.post.mock.calls.at(-1)?.[1].options).not.toHaveProperty('permission_mode')
  })
  it('normalizes a switch between unattended drivers even when the toggle stays on', async () => {
    const w = form()
    w.getComponent({ name: 'agent-picker' }).vm.$emit('update:modelValue', other.id)
    await nextTick()
    expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({})
    await w.get('textarea').setValue('Task')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(mocks.post.mock.calls.at(-1)?.[1]).toMatchObject({ agent: other.id, unattended: true, options: {} })
  })
  it('retains explicit options when unattended mode is enabled again', async () => {
    const w = form()
    const toggle = w.get('input[type="checkbox"]')
    await toggle.setValue(false)
    w.getComponent(DriverOptions).vm.$emit('update:modelValue', { permission_mode: 'manual', model: 'custom' })
    await nextTick()
    await toggle.setValue(true)
    expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({ permission_mode: 'manual', model: 'custom' })
    await w.get('textarea').setValue('Task')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(mocks.post.mock.calls.at(-1)?.[1]).toMatchObject({ unattended: true, options: { permission_mode: 'manual', model: 'custom' } })
  })
  function workflow(config: Record<string, unknown>) {
    normal()
    mocks.emit.mockClear()
    mocks.props.value.config = config
    mocks.get.mockImplementation(async path => ({ data: { success: true, ...respond(path), ...(path.endsWith('/catalog') ? { agents: [claudeLike, other] } : {}) } }))
    return render(TaskConfig)
  }
  it('leaves new workflow options unset so catalog defaults are resolved at submission', async () => {
    const w = workflow({})
    await flushPromises()
    expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({})
    expect(mocks.emit.mock.calls.at(-1)?.[1].options).toEqual({})
  })
  it('preserves explicit workflow options on mount and every unattended toggle', async () => {
    const w = workflow({ agent: claudeLike.id, prompt: 'Task', unattended: true, options: { permission_mode: 'manual', model: 'custom' } })
    await flushPromises()
    expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({ permission_mode: 'manual', model: 'custom' })
    const toggle = w.get('.kx-disclosure input[type="checkbox"]')
    await toggle.setValue(false)
    expect(mocks.emit.mock.calls.at(-1)?.[1].options).toEqual({ permission_mode: 'manual', model: 'custom' })
    await toggle.setValue(true)
    expect(mocks.emit.mock.calls.at(-1)?.[1].options).toEqual({ permission_mode: 'manual', model: 'custom' })
  })
  it('normalizes workflow driver switches before emitting config', async () => {
    const w = workflow({})
    await flushPromises()
    await w.get('select[aria-label="Agent"]').setValue(other.id)
    expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({})
    expect(mocks.emit.mock.calls.at(-1)?.[1]).toMatchObject({ agent: other.id, unattended: true, options: {} })
  })
})


describe('task advanced settings', () => {
  it('submits timeout and repository ref, and changes the retry key when either changes', async () => {
    mocks.post.mockRejectedValue(new Error('Response lost'))
    const w = render(TaskForm, { accounts: [{ ...account, agent: 'agent', usable: true }], images: [image], workspaces: [] })
    await w.get('textarea').setValue('Task')
    const timeout = w.get('.kx-disclosure input[placeholder="Use configured timeout"]')
    const repoRef = w.get<HTMLInputElement>('.kx-disclosure input[aria-label="Repository ref"]')
    await timeout.setValue(' 10m ')
    await repoRef.setValue(' feature/test ')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    const first = mocks.post.mock.calls.at(-1)?.[1]
    expect(first).toMatchObject({ timeout: '10m', repo_ref: 'feature/test' })
    await timeout.setValue('15m')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    const second = mocks.post.mock.calls.at(-1)?.[1]
    expect(second.idempotency_key).not.toBe(first.idempotency_key)
    await repoRef.setValue('main')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(mocks.post.mock.calls.at(-1)?.[1].idempotency_key).not.toBe(second.idempotency_key)
    await timeout.setValue('')
    await repoRef.setValue('')
    await w.get('button.primary').trigger('click')
    await flushPromises()
    expect(mocks.post.mock.calls.at(-1)?.[1].timeout).toBeUndefined()
    expect(mocks.post.mock.calls.at(-1)?.[1].repo_ref).toBeUndefined()
  })
  it('loads, emits and clears a workflow repository ref', async () => {
    normal()
    mocks.props.value.config = { agent: 'agent', image_id: 'i', prompt: 'Task', repo_ref: 'release/v1' }
    const w = render(TaskConfig)
    await flushPromises()
    const input = w.get<HTMLInputElement>('.kx-disclosure input[aria-label="Repository ref"]')
    expect(input.element.value).toBe('release/v1')
    await input.setValue(' feature/test ')
    await input.trigger('change')
    expect(mocks.emit.mock.calls.at(-1)?.[1]).toMatchObject({ repo_ref: 'feature/test' })
    await input.setValue('')
    await input.trigger('change')
    expect(mocks.emit.mock.calls.at(-1)?.[1].repo_ref).toBe('')
  })
})

describe('credential rotation card', () => {
  it('keeps the credential kind fixed while editing and rejects a different login file', async () => {
    mocks.props.value.config = { driver, account: { id: 'a', label: 'Existing', credential_kind: 'key' } }
    const w = render(DriverAccount)
    expect(w.get('select').attributes('disabled')).toBeDefined()
    const file = new File(['{}'], 'login.json')
    await w.get('.da-drop').trigger('drop', { dataTransfer: { files: [file] } })
    await flushPromises()
    expect(w.get('select').element.value).toBe('key')
    expect(w.text()).toContain('new account')
    expect(mocks.emit).not.toHaveBeenCalledWith('submit', expect.anything())
  })

  it('prefills editable public fields and permits endpoint-only updates without a secret', async () => {
    mocks.props.value.config = { driver, account: { id: 'a', label: 'Existing', credential_kind: 'key', endpoint: { protocol: 'openai', base_url: 'https://old.example/v1', model: 'old' } } }
    const w = render(DriverAccount)
    expect(w.text()).toContain('Edit')
    expect(w.get('textarea').element.value).toBe('')
    const url = w.get<HTMLInputElement>('input[placeholder^="http://api.example"]')
    expect(url.element.value).toBe('https://old.example/v1')
    await url.setValue('https://new.example/v1')
    expect(w.get<HTMLButtonElement>('button.da-btn').element.disabled).toBe(false)
    await w.get('button.da-btn').trigger('click')
    expect(mocks.emit).toHaveBeenLastCalledWith('submit', expect.objectContaining({ label: 'Existing', secret: '', endpoint: { protocol: 'openai', base_url: 'https://new.example/v1', model: 'old' } }))
    await url.setValue('')
    await w.get('button.da-btn').trigger('click')
    expect(mocks.emit.mock.calls.at(-1)?.[1].endpoint).toBeUndefined()
    expect(w.get('select').attributes('disabled')).toBeDefined()
    expect(w.get('select').element.value).toBe('key')
  })
  it.each(['single_line', 'json_object'])('validates replacement credentials with the same $0 format as Add', async format => {
    mocks.props.value.config = { driver: { ...driver, credentials: [{ ...driver.credentials[0], format }] }, account: { id: 'a', label: 'Existing', credential_kind: 'key' } }
    const w = render(DriverAccount)
    await w.get('textarea').setValue(format === 'single_line' ? 'first\nsecond' : '[]')
    expect(w.get<HTMLButtonElement>('button.da-btn').element.disabled).toBe(true)
    await w.get('textarea').setValue(format === 'single_line' ? 'new-key' : '{"token":"new"}')
    expect(w.get<HTMLButtonElement>('button.da-btn').element.disabled).toBe(false)
  })
})


it('keeps task choices and option edits when the active agent chip is clicked again', async () => {
  const w = render(TaskForm, { accounts: [{ ...account, agent: claudeLike.id, usable: true }], images: [{ ...image, agents: [claudeLike.id] }], workspaces: [] }, [claudeLike])
  await w.findAll('select')[1]!.setValue('a')
  w.getComponent(DriverOptions).vm.$emit('update:modelValue', { model: 'edited' })
  await nextTick()
  await w.get('button.ac-chip').trigger('click')
  expect(w.findAll('select')[1]!.element.value).toBe('a')
  expect(w.getComponent(DriverOptions).props('modelValue')).toEqual({ model: 'edited' })
})

it('discards pending credential file reads when the card changes from Edit to Add', async () => {
  mocks.props.value.config = { driver, account: { id: 'a', label: 'Existing', credential_kind: 'key', endpoint: { protocol: 'openai', base_url: 'https://old.example' } } }
  const w = render(DriverAccount)
  let finish: (value: string) => void = () => {}
  await w.get('.da-drop').trigger('drop', { dataTransfer: { files: [{ name: 'key.txt', size: 5, text: () => new Promise<string>(resolve => { finish = resolve }) }] } })
  reactive(mocks.props).value.config = { driver }
  await nextTick()
  finish('old secret')
  await flushPromises()
  expect(w.text()).not.toContain('key.txt loaded')
  expect(w.get('textarea').element.value).toBe('')
  expect(w.get<HTMLInputElement>('input[placeholder^="http://api.example"]').element.value).toBe('')
  expect(w.get<HTMLButtonElement>('button.da-btn').element.disabled).toBe(true)
})
