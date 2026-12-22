// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { agentIdentity, agentTaskId, groupByLiveness, livenessOf, mergeAgents } from './agents'
import type { JournalCursor, WorkSpan } from './types'

const span = (span_id: string, agent_id: string, last_activity_at: number, extra: Partial<WorkSpan> = {}): WorkSpan =>
  ({ span_id, agent_id, state: 'open', started_at: last_activity_at - 60, last_activity_at, ...extra })

it('opens the task an agent most recently worked', () => {
  const spans = [
    span('s1', 'writer', 100, { task_id: 'older' }),
    span('s2', 'writer', 300, { working_on: { kind: 'task', text: 'Readable task title', task_id: 'newer' } }),
    span('s3', 'writer', 400),
    span('s4', 'other', 500, { task_id: 'theirs' }),
  ]
  const [row] = mergeAgents([], spans.filter(item => item.agent_id === 'writer'), 500)
  expect(agentTaskId(row, new Map())).toBe('newer')
})

it('uses the task of the latest fact when a span has no task purpose', () => {
  const spans = [span('s1', 'writer', 100, { last_fact: { seq: 2, event_id: 'f1', task_id: 'ticket' } })]
  const [row] = mergeAgents([], spans, 500)
  expect(agentTaskId(row, new Map())).toBe('ticket')
})

it('uses the cursor’s last fact when there is no task-bearing span', () => {
  const [row] = mergeAgents([{
    cursor_id: 'c1', agent_id: 'writer', origin: 'auto', state: 'active',
    last_seen_seq: 2, created_at: 99, updated_at: 100,
    last_touch: { seq: 2, event_id: 'f1' },
  }], [span('s1', 'writer', 100)], 500)
  expect(agentTaskId(row, new Map([['f1', 'ticket']]))).toBe('ticket')
  expect(agentTaskId(row, new Map())).toBe('')
})

it('names an agent from its id', () => {
  expect(agentIdentity('release-writer')).toEqual({ label: 'Release writer', initials: 'RW' })
  expect(agentIdentity('8f14e45f-ceea-4b6e-9a3c-1f2d3e4c5b6a').label).toMatch(/^Agent [0-9A-F]{6}$/)
})

describe('journal-wide agent rows', () => {
  const NOW = 1_700_000_000

  const cursor = (id: string, extra: Partial<JournalCursor> = {}): JournalCursor => ({
    cursor_id: id,
    agent_id: id,
    origin: 'auto',
    state: 'active',
    last_seen_seq: 4,
    created_at: NOW - 1000,
    updated_at: NOW - 1000,
    ...extra,
  })

  const span = (id: string, extra: Partial<WorkSpan> = {}): WorkSpan => ({
    span_id: id,
    agent_id: 'schema',
    cursor_id: 'jc_schema',
    origin: 'auto',
    state: 'sealed',
    started_at: NOW - 900,
    last_activity_at: NOW - 300,
    last_seq: 9,
    fact_count: 3,
    ...extra,
  })

  it('reads an hour as the working session and a day as the working day', () => {
    expect(livenessOf(NOW - 60, NOW)).toBe('now')
    expect(livenessOf(NOW - 3600, NOW)).toBe('now')
    expect(livenessOf(NOW - 3601, NOW)).toBe('today')
    expect(livenessOf(NOW - 86400, NOW)).toBe('today')
    expect(livenessOf(NOW - 86401, NOW)).toBe('older')
  })

  it('keeps one row when a cursor and a span name the same agent', () => {
    const rows = mergeAgents(
      [cursor('schema', { cursor_id: 'jc_schema', updated_at: NOW - 800 })],
      [span('sp_1'), span('sp_2', { fact_count: 4, last_activity_at: NOW - 120, last_seq: 21 })],
      NOW,
    )
    expect(rows).toHaveLength(1)
    const [agent] = rows
    expect(agent.id).toBe('schema')
    expect(agent.cursorId).toBe('jc_schema')
    expect(agent.factCount).toBe(7)
    expect(agent.lastActivityAt).toBe(NOW - 120)
    expect(agent.lastSeenSeq).toBe(21)
  })

  it('keeps a cursor that never named an agent, under its cursor id', () => {
    const rows = mergeAgents([cursor('jc_bare', { agent_id: '' })], [], NOW)
    expect(rows.map(row => row.id)).toEqual(['cursor:jc_bare'])
    expect(rows[0].agentId).toBe('')
    expect(rows[0].cursorId).toBe('jc_bare')
  })

  it('folds a span onto the nameless cursor it was opened for', () => {
    const rows = mergeAgents(
      [cursor('jc_bare', { agent_id: '' })],
      [span('sp_1', { agent_id: 'writer', cursor_id: 'jc_bare' })],
      NOW,
    )
    expect(rows).toHaveLength(1)
    expect(rows[0].id).toBe('writer')
    expect(rows[0].label).toBe('Writer')
  })

  it('folds two rows into one when a later record bridges an agent to a cursor', () => {
    // The stores can show one writer under two names before anything states
    // that they are the same: a cursor read that never named an agent, and a
    // span read that never named the cursor. The record that names both is the
    // bridge, and what each name accumulated is one writer's work.
    const rows = mergeAgents(
      [cursor('jc_bare', { agent_id: '', cursor_id: 'jc_bare', updated_at: NOW - 400 })],
      [
        span('sp_named', { agent_id: 'writer', cursor_id: '', fact_count: 2, last_activity_at: NOW - 500, last_seq: 5 }),
        span('sp_bridge', { agent_id: 'writer', cursor_id: 'jc_bare', fact_count: 3, state: 'open', last_activity_at: NOW - 100, last_seq: 12 }),
      ],
      NOW,
    )
    expect(rows).toHaveLength(1)
    const [writer] = rows
    expect(writer.id).toBe('writer')
    expect(writer.agentId).toBe('writer')
    expect(writer.cursorId).toBe('jc_bare')
    expect(writer.factCount).toBe(5)
    expect(writer.openSpans).toBe(1)
    expect(writer.lastActivityAt).toBe(NOW - 100)
    expect(writer.lastSeenSeq).toBe(12)
  })

  it('calls an agent working only while one of its spans is open', () => {
    const [open, sealed] = mergeAgents([], [
      span('sp_open', { agent_id: 'ana', cursor_id: 'jc_ana', state: 'open', last_activity_at: NOW - 30 }),
      span('sp_done', { agent_id: 'bo', cursor_id: 'jc_bo', state: 'sealed', last_activity_at: NOW - 60 }),
    ], NOW)
    expect(open.working).toBe(true)
    expect(open.openSpans).toBe(1)
    expect(sealed.working).toBe(false)
    expect(sealed.openSpans).toBe(0)
  })

  it('says what an agent is working on, falling back to the checkpoint and then to a stated line', () => {
    const [stated, checkpointed, bare] = mergeAgents(
      [
        cursor('checkpointed', { updated_at: NOW - 200, checkpoint: { headline: 'Held the migration plan' } }),
        cursor('bare', { updated_at: NOW - 300 }),
      ],
      [span('sp_1', { agent_id: 'stated', cursor_id: 'jc_stated', last_activity_at: NOW - 100, working_on: { text: 'Auditing typed slots', kind: 'task' }, last_fact: { seq: 9, event_id: 'evt-9', title: 'Slot audit begun', ts: NOW - 100 } })],
      NOW,
    )
    expect(stated.purpose).toBe('Auditing typed slots')
    expect(stated.headline).toBe('Slot audit begun')
    expect(checkpointed.purpose).toBe('Held the migration plan')
    expect(bare.purpose).toBe('Position tracked while working')
  })

  it('orders by last activity and settles ties on the name', () => {
    const rows = mergeAgents([
      cursor('bo', { updated_at: NOW - 500 }),
      cursor('ana', { updated_at: NOW - 500 }),
      cursor('cy', { updated_at: NOW - 10 }),
    ], [], NOW)
    expect(rows.map(row => row.id)).toEqual(['cy', 'ana', 'bo'])
  })

  it('tiers agents by liveness without dropping the older ones', () => {
    const rows = mergeAgents([
      cursor('live', { updated_at: NOW - 60 }),
      cursor('earlier', { updated_at: NOW - 7200 }),
      cursor('ancient', { updated_at: NOW - 30 * 86400 }),
    ], [], NOW)
    const groups = groupByLiveness(rows)
    expect(groups.now.map(row => row.id)).toEqual(['live'])
    expect(groups.today.map(row => row.id)).toEqual(['earlier'])
    expect(groups.older.map(row => row.id)).toEqual(['ancient'])
    expect(groups.now.length + groups.today.length + groups.older.length).toBe(rows.length)
  })
})
