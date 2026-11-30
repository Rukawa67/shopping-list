import type { ShoppingList, ShoppingState } from '../types.ts'

export const LIST_NAME_MAX = 60
export const ITEM_NAME_MAX = 80
export const QUANTITY_MAX = 20

// Ids and timestamps travel inside the actions so the reducer stays pure.
export type Action =
  | { type: 'state/replace'; state: ShoppingState }
  | { type: 'list/create'; id: string; name: string; now: number }
  | { type: 'list/rename'; listId: string; name: string }
  | { type: 'list/delete'; listId: string }
  | { type: 'list/purchase'; listId: string; now: number }
  | { type: 'list/reopen'; listId: string }
  | { type: 'list/reset'; listId: string }
  | {
      type: 'item/add'
      listId: string
      id: string
      name: string
      quantity: string
      now: number
    }
  | {
      type: 'item/update'
      listId: string
      itemId: string
      name: string
      quantity: string
    }
  | { type: 'item/toggle'; listId: string; itemId: string }
  | { type: 'item/delete'; listId: string; itemId: string }

const clean = (value: string, max: number) => value.trim().slice(0, max)

function updateList(
  state: ShoppingState,
  listId: string,
  update: (list: ShoppingList) => ShoppingList,
): ShoppingState {
  return {
    ...state,
    lists: state.lists.map((list) =>
      list.id === listId ? update(list) : list,
    ),
  }
}

export function reducer(state: ShoppingState, action: Action): ShoppingState {
  switch (action.type) {
    case 'state/replace':
      return action.state

    case 'list/create': {
      const name = clean(action.name, LIST_NAME_MAX)
      if (!name) return state
      const list: ShoppingList = {
        id: action.id,
        name,
        items: [],
        createdAt: action.now,
        purchasedAt: null,
      }
      return { ...state, lists: [list, ...state.lists] }
    }

    case 'list/rename': {
      const name = clean(action.name, LIST_NAME_MAX)
      if (!name) return state
      return updateList(state, action.listId, (list) => ({ ...list, name }))
    }

    case 'list/delete':
      return {
        ...state,
        lists: state.lists.filter((list) => list.id !== action.listId),
      }

    case 'list/purchase':
      return updateList(state, action.listId, (list) =>
        list.items.length === 0
          ? list
          : {
              ...list,
              purchasedAt: action.now,
              items: list.items.map((item) => ({ ...item, found: true })),
            },
      )

    case 'list/reopen':
      return updateList(state, action.listId, (list) => ({
        ...list,
        purchasedAt: null,
      }))

    case 'list/reset':
      return updateList(state, action.listId, (list) => ({
        ...list,
        purchasedAt: null,
        items: list.items.map((item) => ({ ...item, found: false })),
      }))

    case 'item/add': {
      const name = clean(action.name, ITEM_NAME_MAX)
      if (!name) return state
      return updateList(state, action.listId, (list) => ({
        ...list,
        // A new item means there is something left to buy.
        purchasedAt: null,
        items: [
          ...list.items,
          {
            id: action.id,
            name,
            quantity: clean(action.quantity, QUANTITY_MAX),
            found: false,
            createdAt: action.now,
          },
        ],
      }))
    }

    case 'item/update': {
      const name = clean(action.name, ITEM_NAME_MAX)
      if (!name) return state
      const quantity = clean(action.quantity, QUANTITY_MAX)
      return updateList(state, action.listId, (list) => ({
        ...list,
        items: list.items.map((item) =>
          item.id === action.itemId ? { ...item, name, quantity } : item,
        ),
      }))
    }

    case 'item/toggle':
      return updateList(state, action.listId, (list) => {
        const items = list.items.map((item) =>
          item.id === action.itemId ? { ...item, found: !item.found } : item,
        )
        const allFound = items.every((item) => item.found)
        return {
          ...list,
          items,
          purchasedAt: allFound ? list.purchasedAt : null,
        }
      })

    case 'item/delete':
      return updateList(state, action.listId, (list) => {
        const items = list.items.filter((item) => item.id !== action.itemId)
        return {
          ...list,
          items,
          purchasedAt: items.length > 0 ? list.purchasedAt : null,
        }
      })
  }
}
