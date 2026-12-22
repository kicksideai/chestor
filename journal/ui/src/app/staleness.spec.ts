// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { ageOf, DORMANT_AFTER_S, dormantPrograms, dormantSubtrees, isEnded, type TaskLike } from './staleness'

const now = 10_000_000
const old = now - DORMANT_AFTER_S - 3600

it('groups quiet open work under its program and skips programs with nothing left open', () => {
  const tasks = [
    { id: 'p', title: 'Program', status: 'open', updated_at: now - 60 },
    { id: 'a', title: 'Quiet part', status: 'open', parent_task_id: 'p', updated_at: old },
    { id: 'a1', title: 'Quiet leaf', status: 'blocked', parent_task_id: 'a', updated_at: old },
    { id: 'live', title: 'Live part', status: 'open', parent_task_id: 'p', updated_at: now - 60 },
    { id: 'done', title: 'Finished program', status: 'done', updated_at: old },
  ]
  expect(dormantPrograms(tasks, now)).toEqual([
    { root: tasks[0], tasks: 2, open: 2, lastActivityAt: old },
  ])
})

it('reads cancelled and folded work as ended', () => {
  expect(['done', 'cancelled', 'canceled', 'folded', 'superseded'].every(isEnded)).toBe(true)
  expect(['open', 'blocked', 'in_progress'].some(isEnded)).toBe(false)
})

describe('age and dormancy of a program', () => {
  const task = (id: string, updated_at: number, extra: Partial<TaskLike> = {}): TaskLike => ({
    id, title: id, status: 'in_progress', updated_at, ...extra,
  })

  it('separates the current hour from the working week and from abandonment', () => {
    expect(ageOf(now - 600, now).tier).toBe('live')
    expect(ageOf(now - 7200, now).tier).toBe('recent')
    expect(ageOf(now - DORMANT_AFTER_S, now).tier).toBe('dormant')
    expect(ageOf(now - 4 * 86400, now).label).toBe('4d ago')
    expect(ageOf(now + 60, now).seconds).toBe(0)
  })

  it('reads a program by its newest work, so a live child keeps an old parent awake', () => {
    const tasks = [
      task('program', now - 20 * 86400),
      task('step', now - 1800, { parent_task_id: 'program' }),
    ]
    expect(dormantSubtrees(tasks, now)).toEqual([])
  })

  it('proposes the whole program once instead of every task inside it', () => {
    const tasks = [
      task('program', now - 20 * 86400),
      task('step', now - 19 * 86400, { parent_task_id: 'program' }),
      task('detail', now - 18 * 86400, { parent_task_id: 'step' }),
    ]
    const subtrees = dormantSubtrees(tasks, now)
    expect(subtrees).toHaveLength(1)
    expect(subtrees[0].root.id).toBe('program')
    expect(subtrees[0].members.map(item => item.id)).toEqual(['step', 'detail'])
    expect(subtrees[0].lastActivityAt).toBe(now - 18 * 86400)
    expect(subtrees[0].age.tier).toBe('dormant')
  })

  it('counts an ended task as settled however it ended, and blocked work as its own state', () => {
    const tasks = [
      task('program', now - 10 * 86400),
      task('shipped', now - 10 * 86400, { parent_task_id: 'program', status: 'done' }),
      task('folded', now - 10 * 86400, { parent_task_id: 'program', status: 'folded' }),
      task('waiting', now - 10 * 86400, { parent_task_id: 'program', status: 'blocked' }),
    ]
    const [subtree] = dormantSubtrees(tasks, now)
    expect(subtree.doneCount).toBe(2)
    expect(subtree.blockedCount).toBe(1)
    expect(subtree.openCount).toBe(1)
  })

  it('offers the most dormant program first', () => {
    const tasks = [
      task('newer', now - 5 * 86400),
      task('oldest', now - 40 * 86400),
      task('middle', now - 12 * 86400),
    ]
    expect(dormantSubtrees(tasks, now).map(item => item.root.id)).toEqual(['oldest', 'middle', 'newer'])
  })

  it('walks a parent chain that points back at itself without hanging', () => {
    const tasks = [
      task('left', now - 10 * 86400, { parent_task_id: 'right' }),
      task('right', now - 10 * 86400, { parent_task_id: 'left' }),
      task('own-parent', now - 10 * 86400, { parent_task_id: 'own-parent' }),
    ]
    const subtrees = dormantSubtrees(tasks, now)
    expect(subtrees.map(item => item.root.id)).toEqual(['own-parent'])
  })

  it('carries the newest fact all the way up a deep program', () => {
    const depth = 40
    const tasks = Array.from({ length: depth }, (_, index) => task(
      `t${index}`,
      index === depth - 1 ? now - 600 : now - 30 * 86400,
      index ? { parent_task_id: `t${index - 1}` } : {},
    ))
    expect(dormantSubtrees(tasks, now)).toEqual([])
  })
})
