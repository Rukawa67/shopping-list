import { type Dispatch, useState } from 'react'
import { createId } from '../lib/id.ts'
import { HOME_HREF, replaceWithHome } from '../lib/route.ts'
import type { Action } from '../state/reducer.ts'
import type { Item, ShoppingList } from '../types.ts'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { BackIcon, CheckIcon, PencilIcon, TrashIcon } from './icons.tsx'
import { ItemForm } from './ItemForm.tsx'
import { ItemRow } from './ItemRow.tsx'
import { NameForm } from './NameForm.tsx'
import { iconButton, primaryButton, secondaryButton } from './styles.ts'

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

  const renderItems = (title: string, items: Item[]) =>
    items.length > 0 && (
      <section aria-label={title}>
        <h3 className="mb-2 text-sm font-bold tracking-wide text-stone-500 uppercase">
          {title} ({items.length})
        </h3>
        <ul className="divide-y divide-stone-100 rounded-2xl border border-stone-200 bg-white">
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
        className="inline-flex min-h-11 items-center gap-2 font-bold text-emerald-700 md:hidden"
      >
        <BackIcon />
        All lists
      </a>

      <header>
        {renaming ? (
          <NameForm
            label="List name"
            submitLabel="Save"
            initialName={list.name}
            onSubmit={(name) => {
              dispatch({ type: 'list/rename', listId, name })
              setRenaming(false)
            }}
            onCancel={() => setRenaming(false)}
          />
        ) : (
          <div className="flex items-start gap-1">
            <h2 className="min-w-0 flex-1 font-display text-3xl font-bold break-words">
              {list.name}
            </h2>
            <button
              type="button"
              className={iconButton}
              aria-label="Rename list"
              onClick={() => setRenaming(true)}
            >
              <PencilIcon />
            </button>
            <button
              type="button"
              className={iconButton}
              aria-label="Delete list"
              onClick={() => setConfirming('delete')}
            >
              <TrashIcon />
            </button>
          </div>
        )}

        {list.items.length > 0 && (
          <div className="mt-3 flex items-center gap-3">
            <progress
              className="progress h-2 flex-1"
              aria-label="Items found"
              value={found.length}
              max={list.items.length}
            />
            <span className="text-sm text-stone-500">
              {found.length} of {list.items.length} found
            </span>
          </div>
        )}
      </header>

      {list.purchasedAt !== null && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4"
        >
          <p className="flex items-center gap-2 font-bold text-emerald-800">
            <CheckIcon />
            Purchased on{' '}
            {new Date(list.purchasedAt).toLocaleDateString('en', {
              dateStyle: 'medium',
            })}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className={primaryButton}
              onClick={() => dispatch({ type: 'list/reset', listId })}
            >
              Shop again
            </button>
            <button
              type="button"
              className={secondaryButton}
              onClick={() => dispatch({ type: 'list/reopen', listId })}
            >
              Reopen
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
        <p className="text-stone-500">
          This list is empty. Add the things you need to buy.
        </p>
      )}
      {renderItems('To buy', pending)}
      {renderItems('Found', found)}

      {!purchased && list.items.length > 0 && (
        <button
          type="button"
          className={`${primaryButton} w-full`}
          onClick={() =>
            pending.length > 0 ? setConfirming('purchase') : purchase()
          }
        >
          <CheckIcon />
          Mark list as purchased
        </button>
      )}

      {confirming === 'purchase' && (
        <ConfirmDialog
          title="Mark list as purchased?"
          message={`${pending.length} ${
            pending.length === 1 ? 'item has' : 'items have'
          } not been found yet. Everything will be marked as found.`}
          confirmLabel="Mark as purchased"
          onCancel={() => setConfirming(null)}
          onConfirm={() => {
            purchase()
            setConfirming(null)
          }}
        />
      )}

      {confirming === 'delete' && (
        <ConfirmDialog
          title={`Delete “${list.name}”?`}
          message="The list and all its items will be removed. This cannot be undone."
          confirmLabel="Delete"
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
