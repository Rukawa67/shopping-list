import { useSyncExternalStore } from 'react'

// Hash routing keeps the browser back button working on mobile without needing
// any server rewrite rules.

export const HOME_HREF = '#/'
export const listHref = (id: string) => `#/list/${id}`

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const readListId = () =>
  /^#\/list\/(.+)$/.exec(window.location.hash)?.[1] ?? null

export const useSelectedListId = () =>
  useSyncExternalStore(subscribe, readListId)

export function openList(id: string) {
  window.location.hash = listHref(id)
}

/** Goes home replacing the current entry, so "back" skips a deleted list. */
export function replaceWithHome() {
  window.location.replace(HOME_HREF)
}
