import { describe, expect, it } from 'vitest'
import type { ShoppingState } from '../types.ts'
import { BACKUP_KEY, loadState, saveState, STORAGE_KEY } from './storage.ts'

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  }
}

const state: ShoppingState = {
  lists: [
    {
      id: 'l1',
      name: 'Groceries',
      createdAt: 1,
      purchasedAt: null,
      items: [
        { id: 'a', name: 'Milk', quantity: '1', found: true, createdAt: 2 },
      ],
    },
  ],
}

describe('storage', () => {
  it('restores what was saved', () => {
    const storage = memoryStorage()
    expect(saveState(state, storage)).toBe(true)
    expect(loadState(storage)).toEqual(state)
  })

  it('starts empty when nothing is stored', () => {
    expect(loadState(memoryStorage())).toEqual({ lists: [] })
  })

  it.each(['not json', 'null', '{"lists":[{"id":1}]}'])(
    'backs up unreadable data: %s',
    (raw) => {
      const storage = memoryStorage({ [STORAGE_KEY]: raw })
      expect(loadState(storage)).toEqual({ lists: [] })
      expect(storage.getItem(BACKUP_KEY)).toBe(raw)
    },
  )

  it('reports failed writes', () => {
    const full = {
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    expect(saveState(state, full)).toBe(false)
    expect(saveState(state, null)).toBe(false)
  })
})
