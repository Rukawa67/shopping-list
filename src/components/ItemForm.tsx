import { type SubmitEvent, useRef, useState } from 'react'
import { t } from '../i18n.ts'
import { ITEM_NAME_MAX, QUANTITY_MAX } from '../state/reducer.ts'
import { PlusIcon } from './icons.tsx'
import { input, primaryButton, secondaryButton } from './styles.ts'

interface Props {
  initialName?: string
  initialQuantity?: string
  onSubmit: (name: string, quantity: string) => void
  /** Providing it turns the form into an editor with save and cancel buttons. */
  onCancel?: () => void
}

/** Form to add or edit an item. */
export function ItemForm({
  initialName = '',
  initialQuantity = '',
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState(initialName)
  const [quantity, setQuantity] = useState(initialQuantity)
  const nameRef = useRef<HTMLInputElement>(null)
  const editing = Boolean(onCancel)

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    if (!name.trim()) return
    onSubmit(name, quantity)
    if (!editing) {
      setName('')
      setQuantity('')
      // Ready to type the next item.
      nameRef.current?.focus()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel?.()
      }}
      className="flex w-full flex-wrap gap-2"
    >
      <input
        ref={nameRef}
        className={`${input} w-full sm:w-auto sm:flex-1`}
        aria-label={t.itemName}
        placeholder={editing ? t.itemName : t.addItemPlaceholder}
        value={name}
        maxLength={ITEM_NAME_MAX}
        autoFocus={editing}
        onChange={(event) => setName(event.target.value)}
      />
      <input
        className={`${input} flex-1 sm:w-24 sm:flex-none`}
        aria-label={t.quantityLabel}
        placeholder={t.quantityPlaceholder}
        value={quantity}
        maxLength={QUANTITY_MAX}
        onChange={(event) => setQuantity(event.target.value)}
      />
      <button type="submit" className={primaryButton} disabled={!name.trim()}>
        {editing ? (
          t.save
        ) : (
          <>
            <PlusIcon />
            {t.add}
          </>
        )}
      </button>
      {onCancel && (
        <button type="button" className={secondaryButton} onClick={onCancel}>
          {t.cancel}
        </button>
      )}
    </form>
  )
}
