import { describe, expect, it } from 'vitest'
import type { ShoppingState } from '../types.ts'
import { type Action, reducer } from './reducer.ts'

const run = (...actions: Action[]): ShoppingState =>
  actions.reduce(reducer, { lists: [] })

const create: Action = {
  type: 'list/create',
  id: 'l1',
  name: ' Groceries ',
  now: 1,
}
const add = (id: string, name: string): Action => ({
  type: 'item/add',
  listId: 'l1',
  id,
  name,
  quantity: '',
  now: 2,
})
const purchase: Action = { type: 'list/purchase', listId: 'l1', now: 3 }
const toggle = (itemId: string): Action => ({
  type: 'item/toggle',
  listId: 'l1',
  itemId,
})

const first = (state: ShoppingState) => state.lists[0]

describe('lists', () => {
  it('creates a list with a trimmed name', () => {
    expect(first(run(create)).name).toBe('Groceries')
  })

  it('ignores blank names', () => {
    expect(run({ ...create, name: '   ' }).lists).toEqual([])
    const renamed = run(create, {
      type: 'list/rename',
      listId: 'l1',
      name: ' ',
    })
    expect(first(renamed).name).toBe('Groceries')
  })

  it('renames and deletes a list', () => {
    const rename: Action = { type: 'list/rename', listId: 'l1', name: 'Party' }
    expect(first(run(create, rename)).name).toBe('Party')
    expect(run(create, { type: 'list/delete', listId: 'l1' }).lists).toEqual([])
  })

  it('marks every item as found when purchased', () => {
    const list = first(run(create, add('a', 'Milk'), add('b', 'Eggs'), purchase))
    expect(list.purchasedAt).toBe(3)
    expect(list.items.every((item) => item.found)).toBe(true)
  })

  it('does not purchase an empty list', () => {
    expect(first(run(create, purchase)).purchasedAt).toBeNull()
  })

  it('reopens keeping found items, or resets them', () => {
    const base = [create, add('a', 'Milk'), purchase]
    const reopened = first(run(...base, { type: 'list/reopen', listId: 'l1' }))
    expect(reopened.purchasedAt).toBeNull()
    expect(reopened.items[0].found).toBe(true)

    const reset = first(run(...base, { type: 'list/reset', listId: 'l1' }))
    expect(reset.purchasedAt).toBeNull()
    expect(reset.items[0].found).toBe(false)
  })
})

describe('items', () => {
  it('adds, updates and deletes an item', () => {
    const update: Action = {
      type: 'item/update',
      listId: 'l1',
      itemId: 'a',
      name: 'Oat milk',
      quantity: ' 2 L ',
    }
    const updated = run(create, add('a', 'Milk'), update)
    expect(first(updated).items[0]).toMatchObject({
      name: 'Oat milk',
      quantity: '2 L',
      found: false,
    })
    const deleted = reducer(updated, {
      type: 'item/delete',
      listId: 'l1',
      itemId: 'a',
    })
    expect(first(deleted).items).toEqual([])
  })

  it('toggles found back and forth', () => {
    const once = run(create, add('a', 'Milk'), toggle('a'))
    expect(first(once).items[0].found).toBe(true)
    expect(first(reducer(once, toggle('a'))).items[0].found).toBe(false)
  })

  it('reopens a purchased list when an item is added or unchecked', () => {
    const base = [create, add('a', 'Milk'), purchase]
    expect(first(run(...base, add('b', 'Eggs'))).purchasedAt).toBeNull()
    expect(first(run(...base, toggle('a'))).purchasedAt).toBeNull()
  })

  it('clears the purchased mark when the last item is deleted', () => {
    const state = run(create, add('a', 'Milk'), purchase, {
      type: 'item/delete',
      listId: 'l1',
      itemId: 'a',
    })
    expect(first(state).purchasedAt).toBeNull()
  })
})
