import { type Dispatch, type ReactNode, useState } from 'react'
import { formatDate, t } from '../i18n.ts'
import { createId } from '../lib/id.ts'
import { HOME_HREF, replaceWithHome } from '../lib/route.ts'
import type { Action } from '../state/reducer.ts'
import type { Item, ShoppingList } from '../types.ts'
import { BasketArt } from './BasketArt.tsx'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import {
  BackIcon,
  BasketIcon,
  CartIcon,
  CheckIcon,
  PencilIcon,
  TrashIcon,
} from './icons.tsx'
import { ItemForm } from './ItemForm.tsx'
import { ItemRow } from './ItemRow.tsx'
import { ListDate } from './ListDate.tsx'
import { NameForm } from './NameForm.tsx'
import {
  focusRing,
  iconButton,
  primaryButton,
  secondaryButton,
} from './styles.ts'

interface Props {
  list: ShoppingList
  dispatch: Dispatch<Action>
}

export function ListDetail({ list, dispatch }: Props) {
  const [renaming, setRenaming] = useState(false)
  const [confirming, setConfirming] = useState<'delete' | 'purchase' | null>(
    null,
  )

  const listId = list.id
  const pending = list.items.filter((item) => !item.found)
  const found = list.items.filter((item) => item.found)
  const purchased = list.purchasedAt !== null

  const purchase = () =>
    dispatch({ type: 'list/purchase', listId, now: Date.now() })

  const renderItems = (title: string, icon: ReactNode, items: Item[]) =>
    items.length > 0 && (
      <section aria-label={title}>
        <h3 className="mb-2 flex items-center gap-2 font-display text-xl font-bold">
          {icon}
          {title} ({items.length})
        </h3>
        <ul className="receipt divide-y-2 divide-dashed divide-line">
          {items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onToggle={() =>
                dispatch({ type: 'item/toggle', listId, itemId: item.id })
              }
              onUpdate={(name, quantity) =>
                dispatch({
                  type: 'item/update',
                  listId,
                  itemId: item.id,
                  name,
                  quantity,
                })
              }
              onDelete={() =>
                dispatch({ type: 'item/delete', listId, itemId: item.id })
              }
            />
          ))}
        </ul>
      </section>
    )

  return (
    <article className="space-y-5">
      <a
        href={HOME_HREF}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full font-display text-lg font-bold text-primary md:hidden ${focusRing}`}
      >
        <BackIcon />
        {t.allLists}
      </a>

      <header>
        {renaming ? (
          <NameForm
            label={t.listName}
            submitLabel={t.save}
            initialName={list.name}
            onSubmit={(name) => {
              dispatch({ type: 'list/rename', listId, name })
              setRenaming(false)
            }}
            onCancel={() => setRenaming(false)}
          />
        ) : (
          <div className="flex items-start gap-1">
            {/* The date drops below the name when both don't fit on a line. */}
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3">
              <h2 className="max-w-full font-display text-3xl font-extrabold wrap-anywhere sm:text-4xl">
                {list.name}
              </h2>
              <ListDate timestamp={list.createdAt} />
            </div>
            <button
              type="button"
              className={iconButton}
              aria-label={t.renameList}
              onClick={() => setRenaming(true)}
            >
              <PencilIcon />
            </button>
            <button
              type="button"
              className={iconButton}
              aria-label={t.deleteList}
              onClick={() => setConfirming('delete')}
            >
              <TrashIcon />
            </button>
          </div>
        )}

        {list.items.length > 0 && (
          <div className="mt-3 flex items-center gap-3">
            <progress
              className="progress h-5 flex-1"
              aria-label={t.progressLabel}
              value={found.length}
              max={list.items.length}
            />
            <span className="text-sm font-bold text-muted">
              {t.foundCount(found.length, list.items.length)}
            </span>
          </div>
        )}
      </header>

      {list.purchasedAt !== null && (
        <div
          role="status"
          className="animate-pop rounded-3xl border-3 border-dashed border-success bg-success-soft p-5 text-center"
        >
          <BasketArt className="w-28" />
          <p className="mt-2 flex items-center justify-center gap-2 font-display text-xl font-bold text-success">
            <CheckIcon />
            {t.purchasedOn(formatDate(list.purchasedAt))}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className={primaryButton}
              onClick={() => dispatch({ type: 'list/reset', listId })}
            >
              {t.shopAgain}
            </button>
            <button
              type="button"
              className={secondaryButton}
              onClick={() => dispatch({ type: 'list/reopen', listId })}
            >
              {t.reopen}
            </button>
          </div>
        </div>
      )}

      <ItemForm
        onSubmit={(name, quantity) =>
          dispatch({
            type: 'item/add',
            listId,
            id: createId(),
            name,
            quantity,
            now: Date.now(),
          })
        }
      />

      {list.items.length === 0 && (
        <div className="py-4 text-center">
          <BasketArt />
          <p className="mt-4 text-muted">{t.emptyList}</p>
        </div>
      )}
      {renderItems(
        t.toBuy,
        <CartIcon className="size-6 text-primary" />,
        pending,
      )}
      {renderItems(
        t.found,
        <BasketIcon className="size-6 text-success" />,
        found,
      )}

      {!purchased && list.items.length > 0 && (
        <button
          type="button"
          className={`${primaryButton} w-full`}
          onClick={() =>
            pending.length > 0 ? setConfirming('purchase') : purchase()
          }
        >
          <CheckIcon />
          {t.markListPurchased}
        </button>
      )}

      {confirming === 'purchase' && (
        <ConfirmDialog
          title={t.purchaseTitle}
          message={t.purchaseMessage(pending.length)}
          confirmLabel={t.purchaseConfirm}
          onCancel={() => setConfirming(null)}
          onConfirm={() => {
            purchase()
            setConfirming(null)
          }}
        />
      )}

      {confirming === 'delete' && (
        <ConfirmDialog
          title={t.deleteTitle(list.name)}
          message={t.deleteMessage}
          confirmLabel={t.delete}
          destructive
          onCancel={() => setConfirming(null)}
          onConfirm={() => {
            replaceWithHome()
            dispatch({ type: 'list/delete', listId })
          }}
        />
      )}
    </article>
  )
}
