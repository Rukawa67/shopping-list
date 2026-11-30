import { useState } from 'react'
import { t } from '../i18n.ts'
import type { Item } from '../types.ts'
import { PencilIcon, TrashIcon } from './icons.tsx'
import { ItemForm } from './ItemForm.tsx'
import { iconButton } from './styles.ts'

interface Props {
  item: Item
  onToggle: () => void
  onUpdate: (name: string, quantity: string) => void
  onDelete: () => void
}

export function ItemRow({ item, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li className="p-3">
        <ItemForm
          initialName={item.name}
          initialQuantity={item.quantity}
          onSubmit={(name, quantity) => {
            onUpdate(name, quantity)
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      </li>
    )
  }

  return (
    <li className="flex items-center gap-1 py-1 pr-2 pl-4">
      <label className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          className="size-6 shrink-0 cursor-pointer accent-emerald-700"
          checked={item.found}
          onChange={onToggle}
        />
        {/* The quantity drops below the name when both don't fit on a line. */}
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1">
          <span
            className={`max-w-full font-semibold wrap-anywhere ${
              item.found ? 'text-stone-400 line-through' : ''
            }`}
          >
            {item.name}
          </span>
          {item.quantity && (
            <span className="max-w-full rounded-full bg-stone-100 px-2.5 py-0.5 text-sm wrap-anywhere text-stone-600">
              {item.quantity}
            </span>
          )}
        </span>
      </label>
      <button
        type="button"
        className={iconButton}
        aria-label={t.editItem(item.name)}
        onClick={() => setEditing(true)}
      >
        <PencilIcon />
      </button>
      <button
        type="button"
        className={iconButton}
        aria-label={t.deleteItem(item.name)}
        onClick={onDelete}
      >
        <TrashIcon />
      </button>
    </li>
  )
}
