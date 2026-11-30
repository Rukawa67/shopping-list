import { t } from '../i18n.ts'
import { listHref } from '../lib/route.ts'
import type { ShoppingList } from '../types.ts'
import { NameForm } from './NameForm.tsx'

interface Props {
  lists: ShoppingList[]
  activeId: string | undefined
  onCreate: (name: string) => void
}

function summary({ items, purchasedAt }: ShoppingList) {
  if (purchasedAt !== null) return t.statusPurchased
  if (items.length === 0) return t.statusEmpty
  const found = items.filter((item) => item.found).length
  return t.foundCount(found, items.length)
}

export function ListsPanel({ lists, activeId, onCreate }: Props) {
  return (
    <nav aria-label={t.listsLabel} className="space-y-4">
      <h2 className="font-display text-xl font-bold">{t.myLists}</h2>
      <NameForm
        label={t.newListName}
        submitLabel={t.create}
        onSubmit={onCreate}
      />

      {lists.length === 0 ? (
        <p className="text-stone-500">
          {t.noLists}
        </p>
      ) : (
        <ul className="space-y-2">
          {lists.map((list) => (
            <li key={list.id}>
              <a
                href={listHref(list.id)}
                aria-current={list.id === activeId ? 'page' : undefined}
                className="block rounded-2xl border border-stone-200 bg-white p-4 transition-colors hover:border-emerald-400 focus-visible:outline-2 focus-visible:outline-emerald-600 md:aria-[current=page]:border-emerald-600 md:aria-[current=page]:bg-emerald-50"
              >
                <span className="block font-bold break-words">{list.name}</span>
                <span
                  className={`block text-sm ${
                    list.purchasedAt !== null
                      ? 'font-bold text-emerald-700'
                      : 'text-stone-500'
                  }`}
                >
                  {summary(list)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
