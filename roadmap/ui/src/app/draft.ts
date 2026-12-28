// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { reactive, ref, watch } from 'vue'

export interface DraftFieldOptions<T = string> {
  source: () => string
  entityKey: () => string
  normalize?: (raw: string) => T
  format?: (value: T) => string
  onCommit: (value: T) => void | boolean | Promise<boolean | void>
}

export interface DraftField {
  value: string
  onFocus: () => void
  onInput: (event: Event) => void
  commit: (event: Event) => void
  onBlur: () => void
}

interface PendingCommit {
  id: number
  value: string
}

/**
 * Local draft controller for an editable inspector field. Keeps the user's
 * active input safe from in-flight mutation responses and background refreshes,
 * while deduplicating Enter followed by blur/change against the latest local
 * committed baseline rather than stale server props.
 */
export function useDraftField<T = string>(options: DraftFieldOptions<T>): DraftField {
  const draft = ref(options.source())
  let focused = false
  let dirty = false
  let pending: PendingCommit[] = []
  let nextCommitId = 0
  let entityGeneration = 0

  watch(
    [options.entityKey, options.source],
    ([nextKey, nextSource], [prevKey]) => {
      if (nextKey !== prevKey) {
        entityGeneration += 1
        focused = false
        dirty = false
        pending = []
        draft.value = nextSource
        return
      }
      const idx = pending.findIndex(entry => entry.value === nextSource)
      if (idx >= 0) pending.splice(0, idx + 1)
      if (!focused && !dirty && pending.length === 0) {
        draft.value = nextSource
      }
    },
  )

  function onFocus() {
    focused = true
  }

  function onInput(event: Event) {
    draft.value = (event.target as HTMLInputElement | HTMLTextAreaElement).value
    dirty = true
  }

  function settle(commitId: number, commitGen: number, ok: boolean) {
    if (entityGeneration !== commitGen) return
    const idx = pending.findIndex(entry => entry.id === commitId)
    if (idx >= 0) pending.splice(idx, 1)
    if (!ok && !dirty) {
      draft.value = pending.length ? pending[pending.length - 1].value : options.source()
    }
  }

  function commit(event: Event) {
    const raw = (event.target as HTMLInputElement | HTMLTextAreaElement).value
    const parsed = options.normalize ? options.normalize(raw) : (raw as unknown as T)
    const key = options.format ? options.format(parsed) : String(parsed)
    const baseline = pending.length ? pending[pending.length - 1].value : options.source()
    dirty = false
    if (key === baseline) {
      if (!focused && pending.length === 0) draft.value = options.source()
      return
    }
    const commitId = ++nextCommitId
    const commitGen = entityGeneration
    pending.push({ id: commitId, value: key })
    draft.value = key
    try {
      const result = options.onCommit(parsed)
      if (result === false) {
        settle(commitId, commitGen, false)
      } else if (result === true) {
        settle(commitId, commitGen, true)
      } else if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
        Promise.resolve(result).then(
          ok => { settle(commitId, commitGen, ok !== false) },
          () => { settle(commitId, commitGen, false) },
        )
      }
    } catch {
      settle(commitId, commitGen, false)
    }
  }

  function onBlur() {
    focused = false
    if (!dirty && pending.length === 0) {
      draft.value = options.source()
    }
  }

  return reactive({
    value: draft,
    onFocus,
    onInput,
    commit,
    onBlur,
  }) as unknown as DraftField
}
