// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { projectionTopic, subscribeLiveUpdates, threadTopic } from './live-sync'

afterEach(() => {
  vi.useRealTimers()
})

describe('roadmap live-sync', () => {
  it('subscribes to both projection and thread topics', () => {
    const topics: string[] = []
    const off = subscribeLiveUpdates('rm-1', 'chestor.roadmap:state', {
      subscribe: (topic) => { topics.push(topic); return vi.fn() },
      refresh: async () => {},
      fingerprint: () => 'v1',
    })
    expect(topics).toEqual([
      projectionTopic('rm-1', 'chestor.roadmap:state'),
      threadTopic('rm-1'),
    ])
    expect(topics[1]).toBe('kickside.thread.rm-1')
    off()
  })

  it('refreshes on thread events with bounded retries until state changes', async () => {
    vi.useFakeTimers()
    const handlers = new Map<string, () => void>()
    let snapshot = '90%'
    const refresh = vi.fn(async () => {
      if (refresh.mock.calls.length === 2) snapshot = '60%'
    })
    const off = subscribeLiveUpdates('rm-1', 'chestor.roadmap:state', {
      subscribe: (topic, handler) => { handlers.set(topic, handler); return vi.fn() },
      refresh,
      fingerprint: () => snapshot,
      delays: [100, 200, 300],
    })

    handlers.get('kickside.thread.rm-1')!()
    await Promise.resolve()
    expect(refresh).toHaveBeenCalledTimes(1)

    await vi.advanceTimersByTimeAsync(100)
    await Promise.resolve()
    expect(refresh).toHaveBeenCalledTimes(2)
    expect(snapshot).toBe('60%')

    // Stops retrying once the materialized snapshot changes.
    await vi.advanceTimersByTimeAsync(2000)
    expect(refresh).toHaveBeenCalledTimes(2)
    off()
  })

  it('cancels pending thread retries when a projection update arrives', async () => {
    vi.useFakeTimers()
    const handlers = new Map<string, () => void>()
    const refresh = vi.fn(async () => {})
    const off = subscribeLiveUpdates('rm-1', 'chestor.roadmap:state', {
      subscribe: (topic, handler) => { handlers.set(topic, handler); return vi.fn() },
      refresh,
      fingerprint: () => 'unchanged',
      delays: [100, 200],
    })

    handlers.get('kickside.thread.rm-1')!()
    await Promise.resolve()
    expect(refresh).toHaveBeenCalledTimes(1)

    handlers.get('kickside.thread.rm-1.projection.chestor.roadmap:state')!()
    await Promise.resolve()
    expect(refresh).toHaveBeenCalledTimes(2)

    await vi.advanceTimersByTimeAsync(1000)
    expect(refresh).toHaveBeenCalledTimes(2)
    off()
  })

  it('stops timers and unsubscribes both topics on cleanup', async () => {
    vi.useFakeTimers()
    const handlers = new Map<string, () => void>()
    const unsubs = [vi.fn(), vi.fn()]
    const refresh = vi.fn(async () => {})
    let index = 0
    const off = subscribeLiveUpdates('rm-1', 'chestor.roadmap:state', {
      subscribe: (topic, handler) => { handlers.set(topic, handler); return unsubs[index++] },
      refresh,
      fingerprint: () => 'unchanged',
      delays: [100, 200],
    })

    handlers.get('kickside.thread.rm-1')!()
    await Promise.resolve()
    off()
    await vi.advanceTimersByTimeAsync(1000)
    expect(refresh).toHaveBeenCalledTimes(1)
    expect(unsubs[0]).toHaveBeenCalledTimes(1)
    expect(unsubs[1]).toHaveBeenCalledTimes(1)
  })
})
