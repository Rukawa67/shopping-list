import { t } from '../i18n.ts'
import { listHref } from '../lib/route.ts'
import type { ShoppingList } from '../types.ts'
import { BasketArt } from './BasketArt.tsx'
import { BagIcon, CheckIcon } from './icons.tsx'
import { ListDate } from './ListDate.tsx'
import { NameForm } from './NameForm.tsx'
import { focusRing } from './styles.ts'

interface Props {
  lists: ShoppingList[]
  activeId: string | undefined
  onCreate: (name: string) => void
}

const BAG_COLORS = ['bg-berry', 'bg-mango', 'bg-kiwi', 'bg-sky', 'bg-grape']

/** Derived from the id, so a list keeps its color without storing it. */
function bagColor(id: string) {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0)
  return BAG_COLORS[sum % BAG_COLORS.length]
}

function Summary({ items, purchasedAt }: ShoppingList) {
  if (purchasedAt !== null) {
    return (
      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-sm font-bold text-success">
        <CheckIcon className="size-4" />
        {t.statusPurchased}
      </span>
    )
  }

  const found = items.filter((item) => item.found).length
  return (
    <span className="block text-sm text-muted">
      {items.length === 0 ? t.statusEmpty : t.foundCount(found, items.length)}
    </span>
  )
}

export function ListsPanel({ lists, activeId, onCreate }: Props) {
  return (
    <nav aria-label={t.listsLabel} className="space-y-4">
      <h2 className="font-display text-2xl font-extrabold">{t.myLists}</h2>
      <NameForm
        label={t.newListName}
        submitLabel={t.create}
        onSubmit={onCreate}
      />

      {lists.length === 0 ? (
        <div className="text-center">
          {/* Wide screens already show the art in the other pane. */}
          <BasketArt className="mt-6 mb-4 w-40 md:hidden" />
          <p className="text-muted md:text-left">{t.noLists}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {lists.map((list) => (
            <li key={list.id}>
              <a
                href={listHref(list.id)}
                aria-current={list.id === activeId ? 'page' : undefined}
                className={`group flex items-center gap-3 rounded-3xl border-2 border-line bg-surface p-3 shadow-[0_4px_0_var(--color-line)] transition-all hover:-translate-y-0.5 hover:border-primary md:aria-[current=page]:border-primary md:aria-[current=page]:bg-soft md:aria-[current=page]:shadow-[0_4px_0_var(--color-primary)] ${focusRing}`}
              >
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-2xl text-on-fruit transition-transform group-hover:-rotate-8 ${bagColor(list.id)}`}
                >
                  <BagIcon className="size-7" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="max-w-full font-display text-lg leading-tight font-bold wrap-anywhere">
                      {list.name}
                    </span>
                    <ListDate timestamp={list.createdAt} />
                  </span>
                  <Summary {...list} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
