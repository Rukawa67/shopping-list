export interface Item {
  id: string
  name: string
  /** Free text, e.g. "2", "500 g", "1 pack". Empty when not specified. */
  quantity: string
  found: boolean
  createdAt: number
}

export interface ShoppingList {
  id: string
  name: string
  items: Item[]
  createdAt: number
  /** Timestamp of when the whole list was marked as purchased, or null. */
  purchasedAt: number | null
}

export interface ShoppingState {
  lists: ShoppingList[]
}
