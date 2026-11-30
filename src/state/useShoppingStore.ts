import { useEffect, useReducer, useRef, useState } from 'react'
import type { ShoppingState } from '../types.ts'
import { reducer } from './reducer.ts'
import { loadState, parseState, saveState, STORAGE_KEY } from './storage.ts'

/** Shopping lists state, persisted in localStorage and synced across tabs. */
export function useShoppingStore() {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadState())
  const [saveFailed, setSaveFailed] = useState(false)
  const fromOtherTab = useRef<ShoppingState | null>(null)

  useEffect(() => {
    // State received from another tab is already stored; writing it back could
    // overwrite a newer change made over there.
    if (state === fromOtherTab.current) return
    setSaveFailed(!saveState(state))
  }, [state])

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY || event.newValue === null) return
      const next = parseState(event.newValue)
      if (!next) return
      fromOtherTab.current = next
      dispatch({ type: 'state/replace', state: next })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return { lists: state.lists, dispatch, saveFailed }
}
