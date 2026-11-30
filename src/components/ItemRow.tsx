import { useState } from 'react'
import { t } from '../i18n.ts'
import type { Item } from '../types.ts'
import { CheckIcon, PencilIcon, TrashIcon } from './icons.tsx'
import { ItemForm } from './ItemForm.tsx'
import { focusRing, iconButton } from './styles.ts'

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
        <span className="relative grid size-7 shrink-0 place-items-center">
          <input
            type="checkbox"
            className={`peer absolute inset-0 size-full cursor-pointer appearance-none rounded-full border-3 border-control transition-colors checked:animate-pop checked:border-success checked:bg-success hover:border-success ${focusRing}`}
            checked={item.found}
            onChange={onToggle}
          />
          <span className="pointer-events-none relative text-on-success opacity-0 peer-checked:opacity-100">
            <CheckIcon className="size-4" />
          </span>
        </span>
        {/* The quantity drops below the name when both don't fit on a line. */}
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1">
          <span
            className={`max-w-full font-bold wrap-anywhere sm:text-lg ${
              item.found
                ? 'text-muted line-through decoration-success decoration-2'
                : ''
            }`}
          >
            {item.name}
          </span>
          {item.quantity && (
            // Price tag: a notched left side with a punched hole.
            <span className="flex max-w-full items-center gap-1.5 rounded-r-lg bg-tag py-0.5 pr-2.5 pl-3.5 text-sm font-bold wrap-anywhere text-on-tag [clip-path:polygon(0.6rem_0,100%_0,100%_100%,0.6rem_100%,0_50%)]">
              <span
                className="size-1.5 shrink-0 rounded-full bg-surface"
                aria-hidden="true"
              />
              <span className="min-w-0">{item.quantity}</span>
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
