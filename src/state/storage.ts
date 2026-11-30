import type { Item, ShoppingList, ShoppingState } from '../types.ts'

export const STORAGE_KEY = 'shopping-list:v1'
export const BACKUP_KEY = 'shopping-list:v1:backup'

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

const emptyState = (): ShoppingState => ({ lists: [] })

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isItem = (value: unknown): value is Item =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.quantity === 'string' &&
  typeof value.found === 'boolean' &&
  typeof value.createdAt === 'number'

const isList = (value: unknown): value is ShoppingList =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.createdAt === 'number' &&
  (value.purchasedAt === null || typeof value.purchasedAt === 'number') &&
  Array.isArray(value.items) &&
  value.items.every(isItem)

/** Returns null when the text is not a valid saved state. */
export function parseState(raw: string): ShoppingState | null {
  try {
    const data: unknown = JSON.parse(raw)
    if (isRecord(data) && Array.isArray(data.lists) && data.lists.every(isList))
      return { lists: data.lists }
  } catch {
    // Not JSON.
  }
  return null
}

/** Accessing localStorage throws when the browser blocks site data. */
function browserStorage(): StorageLike | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function loadState(storage = browserStorage()): ShoppingState {
  try {
    const raw = storage?.getItem(STORAGE_KEY)
    if (!storage || !raw) return emptyState()
    const state = parseState(raw)
    if (state) return state
    // Keep unreadable data around instead of silently overwriting it.
    storage.setItem(BACKUP_KEY, raw)
  } catch {
    // Storage unavailable or full: start empty.
  }
  return emptyState()
}

/** Returns false when the data could not be persisted. */
export function saveState(
  state: ShoppingState,
  storage = browserStorage(),
): boolean {
  if (!storage) return false
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
