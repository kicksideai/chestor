// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

/** How a task outside the loaded task tree is named. */
export const UNLOADED_TASK = 'Task not loaded'

/** Whole units only: an age is context, not a measurement. */
export function relativeAge(then: number | undefined, nowS: number): string {
  if (!then) return ''
  const seconds = Math.max(0, Math.floor(nowS - then))
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}

export function remainingDuration(seconds: number | undefined): string {
  if (!seconds || seconds <= 0) return ''
  if (seconds < 60) return `${Math.ceil(seconds)}s left`
  if (seconds < 3600) return `${Math.ceil(seconds / 60)}m left`
  return `${Math.ceil(seconds / 3600)}h left`
}

export function absoluteTime(then: number | undefined): string {
  return then ? new Date(then * 1000).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : ''
}

export function shortTime(then: number | undefined): string {
  return then ? new Date(then * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
}

/** The day heading a fact is listed under. */
export function dayLabel(then: number, nowS: number): string {
  const day = new Date(then * 1000)
  const today = new Date(nowS * 1000)
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime() / 1000
  if (then >= midnight) return 'Today'
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1).getTime() / 1000
  if (then >= yesterday) return 'Yesterday'
  return day.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })
}

function words(value: string): string {
  const text = value.replace(/^.*:/, '').replace(/[._-]+/g, ' ').trim()
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : ''
}

export function kindLabel(eventType: string): string { return words(eventType) || 'Note' }

export function statusLabel(status: string): string { return words(status) || 'Open' }

export type SemanticKind = 'decision' | 'milestone' | 'blocker' | 'checkpoint' | 'finding' | 'handoff' | 'rule' | 'task' | 'note'

/** Normalizes any backend event_type or graph node kind into one of our clear visual roles. */
export function semanticKind(raw: string | undefined): SemanticKind {
  const value = String(raw || '').replace(/^.*:/, '').toLowerCase()
  if (value === 'decision' || value === 'ruling' || value === 'acceptance') return 'decision'
  if (value === 'rule' || value === 'invariant' || value === 'policy' || value === 'constraint') return 'rule'
  if (value === 'milestone') return 'milestone'
  if (value === 'blocker' || value === 'risk' || value === 'contradiction') return 'blocker'
  if (value === 'checkpoint') return 'checkpoint'
  if (value === 'finding' || value === 'evidence' || value === 'observation' || value === 'verification') return 'finding'
  if (value === 'handoff' || value === 'question' || value === 'open') return 'handoff'
  if (value === 'task' || value === 'goal' || value === 'work' || value === 'branch' || value === 'anchor') return 'task'
  return 'note'
}

export type Severity = 'danger' | 'warn' | 'info' | 'success' | 'secondary'

/** The theme severity a task status reads as. */
export function statusSeverity(status: string): Severity {
  const value = String(status || '').toLowerCase()
  if (value === 'blocked') return 'danger'
  if (value === 'in_progress') return 'info'
  if (['done', 'closed', 'completed', 'resolved'].includes(value)) return 'success'
  return 'secondary'
}

/** The theme severity a fact kind reads as: what asks for a decision stands out. */
export function kindSeverity(eventType: string): Severity {
  const value = eventType.replace(/^.*:/, '').toLowerCase()
  if (value === 'blocker' || value === 'risk') return 'danger'
  if (value === 'question' || value === 'handoff') return 'warn'
  if (value === 'decision' || value === 'milestone') return 'success'
  return 'secondary'
}

export function compactCount(value: number | undefined): string {
  const n = value || 0
  if (n >= 10000) return `${(n / 1000).toFixed(1)}k`
  return n.toLocaleString()
}
