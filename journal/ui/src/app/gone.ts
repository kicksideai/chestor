// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

/** The journal no longer exists or is no longer readable by this person. */
export class JournalGoneError extends Error {
  constructor() {
    super('This journal was deleted or is no longer shared with you.')
    this.name = 'JournalGoneError'
  }
}

/** The HTTP status a failed request carries, whatever client raised it. */
export function statusOf(err: unknown): number | undefined {
  const value = err as { response?: { status?: unknown }; status?: unknown }
  const status = value?.response?.status ?? value?.status
  return typeof status === 'number' ? status : undefined
}

/** A 404 or 403 on the journal's own address means it is gone for this reader. */
export function isGone(err: unknown): boolean {
  if (err instanceof JournalGoneError) return true
  const status = statusOf(err)
  return status === 404 || status === 403
}
