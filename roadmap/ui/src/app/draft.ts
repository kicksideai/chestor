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
  reject: (key: string) => void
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
  let pending: string[] = []

  watch(
    [options.entityKey, options.source],
    ([nextKey, nextSource], [prevKey]) => {
      if (nextKey !== prevKey) {
        focused = false
        dirty = false
        pending = []
        draft.value = nextSource
        return
      }
      const idx = pending.indexOf(nextSource)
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

  function reject(key: string) {
    const idx = pending.indexOf(key)
    if (idx >= 0) pending.splice(idx, 1)
    if (!dirty && pending.length === 0) {
      draft.value = options.source()
    }
  }

  function commit(event: Event) {
    const raw = (event.target as HTMLInputElement | HTMLTextAreaElement).value
    const parsed = options.normalize ? options.normalize(raw) : (raw as unknown as T)
    const key = options.format ? options.format(parsed) : String(parsed)
    const baseline = pending.length ? pending[pending.length - 1] : options.source()
    dirty = false
    if (key === baseline) {
      if (!focused && pending.length === 0) draft.value = options.source()
      return
    }
    const commitEntity = options.entityKey()
    pending.push(key)
    draft.value = key
    const settleFailure = () => {
      if (options.entityKey() !== commitEntity) return
      reject(key)
    }
    try {
      const result = options.onCommit(parsed)
      if (result === false) {
        settleFailure()
      } else if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
        Promise.resolve(result).then(
          ok => { if (ok === false) settleFailure() },
          () => { settleFailure() },
        )
      }
    } catch {
      settleFailure()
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
    reject,
  }) as unknown as DraftField
}
