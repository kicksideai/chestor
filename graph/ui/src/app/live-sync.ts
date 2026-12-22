import type { Command } from './commands'
import { EV, type GraphState, type LayoutPosition } from './types'

export interface PendingLayout {
  position: LayoutPosition
  revision: number
}

export type PendingLayouts = Map<string, PendingLayout>

export function projectionTopic(threadId: string, projectionKind: string): string {
  return `kickside.thread.${threadId}.projection.${projectionKind}`
}

export function threadTopic(threadId: string): string {
  return `kickside.thread.${threadId}`
}

/**
 * Bounded follow-up delays after a thread append event. Core notifies
 * `kickside.thread.<id>` at append time, before the projection worker commits
 * the materialized graph tables; reading again stops as soon as the snapshot
 * advances (or a projection notification arrives).
 */
export const THREAD_REFRESH_DELAYS_MS = [250, 750, 1500, 3000] as const

type TimerHandle = ReturnType<typeof setTimeout> | number

export interface LiveSyncOptions {
  subscribe: (topic: string, handler: () => void) => () => void
  refresh: () => Promise<void>
  fingerprint: () => string
  delays?: readonly number[]
  setTimer?: (callback: () => void, ms: number) => TimerHandle
  clearTimer?: (id: TimerHandle) => void
}

export function subscribeLiveUpdates(
  threadId: string,
  projectionKind: string,
  options: LiveSyncOptions,
): () => void {
  const delays = options.delays ?? THREAD_REFRESH_DELAYS_MS
  const schedule = options.setTimer ?? setTimeout
  const cancel = options.clearTimer ?? ((id: TimerHandle) => clearTimeout(id as ReturnType<typeof setTimeout>))
  let active = true
  let generation = 0
  let timer: TimerHandle | null = null

  function clearPending() {
    if (timer !== null) {
      cancel(timer)
      timer = null
    }
  }

  function onProjection() {
    generation += 1
    clearPending()
    void options.refresh()
  }

  function onThreadEvent() {
    const run = ++generation
    const before = options.fingerprint()
    clearPending()

    const attempt = async (index: number) => {
      await options.refresh()
      if (!active || run !== generation) return
      if (options.fingerprint() !== before) return
      if (index >= delays.length) return
      timer = schedule(() => {
        timer = null
        void attempt(index + 1)
      }, delays[index])
    }

    void attempt(0)
  }

  const offs: Array<() => void> = []
  try {
    offs.push(options.subscribe(projectionTopic(threadId, projectionKind), onProjection))
    offs.push(options.subscribe(threadTopic(threadId), onThreadEvent))
  } catch (err) {
    active = false
    clearPending()
    for (const off of offs) { try { off() } catch { /* best-effort rollback */ } }
    throw err
  }

  return () => {
    active = false
    generation += 1
    clearPending()
    const failures: unknown[] = []
    for (const off of offs) { try { off() } catch (err) { failures.push(err) } }
    if (failures.length) throw new AggregateError(failures, 'Couldn’t close live updates.')
  }
}

export function rememberPendingLayouts(pending: PendingLayouts, commands: Command[], revision: number): void {
  for (const command of commands) {
    if (command.type !== EV.LAYOUT_POSITION_SET) continue
    const nodeId = String(command.body.node_id || '')
    const x = Number(command.body.x)
    const y = Number(command.body.y)
    if (!nodeId || !Number.isFinite(x) || !Number.isFinite(y)) continue
    pending.set(nodeId, {
      revision,
      position: {
        x,
        y,
        ...(Number.isFinite(Number(command.body.width)) ? { width: Number(command.body.width) } : {}),
        ...(Number.isFinite(Number(command.body.height)) ? { height: Number(command.body.height) } : {}),
      },
    })
  }
}

export function forgetPendingRevision(pending: PendingLayouts, revision: number): void {
  for (const [nodeId, value] of pending) {
    if (value.revision === revision) pending.delete(nodeId)
  }
}

function collectNodeIds(nodes: GraphState['nodes'], out = new Set<string>()): Set<string> {
  for (const node of nodes || []) {
    out.add(node.id)
    collectNodeIds(node.children || [], out)
  }
  return out
}

function samePosition(actual: LayoutPosition | undefined, expected: LayoutPosition): boolean {
  return actual?.x === expected.x && actual?.y === expected.y
}

// A command response is optimistic; only a committed projection snapshot may
// acknowledge a pending position. Until then, overlay the local position so an
// older projection event can never pull a node backwards on screen.
export function reconcilePendingLayouts(next: GraphState, pending: PendingLayouts, committed: boolean): GraphState {
  if (!pending.size) return next

  const nodeIds = collectNodeIds(next.nodes || [])
  const positions = { ...(next.layout?.positions || {}) }
  for (const [nodeId, value] of pending) {
    if (!nodeIds.has(nodeId)) {
      pending.delete(nodeId)
      delete positions[nodeId]
      continue
    }
    if (committed && samePosition(positions[nodeId], value.position)) {
      pending.delete(nodeId)
      continue
    }
    positions[nodeId] = value.position
  }

  return { ...next, layout: { ...(next.layout || {}), positions } }
}
