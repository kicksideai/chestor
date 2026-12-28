// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { reactive } from 'vue'

export interface DraftCommitToken {
  id: number
  key: string
  value: string
}

interface PendingCommit {
  id: number
  value: string
}

interface DraftMeta {
  focused: boolean
  dirty: boolean
  pending: PendingCommit[]
  lastProp: string
}

export interface DraftStore {
  valueOf: (key: string, serverVal: string) => string
  onFocus: (key: string, serverVal: string) => void
  onInput: (key: string, serverVal: string, raw: string) => void
  commit: (key: string, serverVal: string, raw: string, options?: { allowEmpty?: boolean }) => DraftCommitToken | null
  onBlur: (key: string, serverVal: string) => void
  reconcile: (entries: Map<string, string>) => void
  acknowledge: (token: DraftCommitToken) => void
  reject: (token: DraftCommitToken) => void
}

/**
 * Keyed local draft store for schema editor inputs (tables, columns, relations).
 * Keeps active edits and in-flight commits intact across intermediate /apply
 * responses and background projection refreshes until the server catches up.
 */
export function createDraftStore(): DraftStore {
  const drafts = reactive<Record<string, string>>({})
  const metas = new Map<string, DraftMeta>()
  let nextCommitId = 0

  function ensure(key: string, serverVal: string): DraftMeta {
    let meta = metas.get(key)
    if (!meta) {
      meta = { focused: false, dirty: false, pending: [], lastProp: serverVal }
      metas.set(key, meta)
      if (!(key in drafts)) drafts[key] = serverVal
    }
    return meta
  }

  function cleanupIfSettled(key: string, meta: DraftMeta) {
    if (!meta.focused && !meta.dirty && meta.pending.length === 0) {
      metas.delete(key)
      delete drafts[key]
    }
  }

  function valueOf(key: string, serverVal: string): string {
    return key in drafts ? drafts[key] : serverVal
  }

  function onFocus(key: string, serverVal: string) {
    const meta = ensure(key, serverVal)
    meta.focused = true
  }

  function onInput(key: string, serverVal: string, raw: string) {
    const meta = ensure(key, serverVal)
    drafts[key] = raw
    meta.dirty = true
  }

  function commit(
    key: string,
    serverVal: string,
    raw: string,
    options: { allowEmpty?: boolean } = {},
  ): DraftCommitToken | null {
    const meta = ensure(key, serverVal)
    const baseline = meta.pending.length ? meta.pending[meta.pending.length - 1].value : serverVal
    meta.dirty = false
    if (!options.allowEmpty && !raw) {
      drafts[key] = baseline
      cleanupIfSettled(key, meta)
      return null
    }
    drafts[key] = raw
    if (raw === baseline) {
      cleanupIfSettled(key, meta)
      return null
    }
    const token: DraftCommitToken = { id: ++nextCommitId, key, value: raw }
    meta.pending.push({ id: token.id, value: raw })
    return token
  }

  function onBlur(key: string, serverVal: string) {
    const meta = metas.get(key)
    if (!meta) return
    meta.focused = false
    meta.lastProp = serverVal
    cleanupIfSettled(key, meta)
  }

  function reconcile(entries: Map<string, string>) {
    for (const [key, meta] of [...metas.entries()]) {
      if (!entries.has(key)) {
        metas.delete(key)
        delete drafts[key]
        continue
      }
      const serverVal = entries.get(key)!
      if (serverVal !== meta.lastProp) {
        meta.lastProp = serverVal
        const idx = meta.pending.findIndex(entry => entry.value === serverVal)
        if (idx >= 0) meta.pending.splice(0, idx + 1)
        if (!meta.dirty && meta.pending.length === 0) {
          drafts[key] = serverVal
        }
      }
      cleanupIfSettled(key, meta)
    }
  }

  function acknowledge(token: DraftCommitToken) {
    const meta = metas.get(token.key)
    if (!meta) return
    const idx = meta.pending.findIndex(entry => entry.id === token.id)
    if (idx >= 0) meta.pending.splice(idx, 1)
    if (!meta.dirty && meta.pending.length === 0) {
      drafts[token.key] = meta.lastProp
    }
    cleanupIfSettled(token.key, meta)
  }

  function reject(token: DraftCommitToken) {
    const meta = metas.get(token.key)
    if (!meta) return
    const idx = meta.pending.findIndex(entry => entry.id === token.id)
    if (idx >= 0) meta.pending.splice(idx, 1)
    if (!meta.dirty) {
      drafts[token.key] = meta.pending.length ? meta.pending[meta.pending.length - 1].value : meta.lastProp
    }
    cleanupIfSettled(token.key, meta)
  }

  return { valueOf, onFocus, onInput, commit, onBlur, reconcile, acknowledge, reject }
}
