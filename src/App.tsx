import { BasketArt } from './components/BasketArt.tsx'
import { Header } from './components/Header.tsx'
import { ListDetail } from './components/ListDetail.tsx'
import { ListsPanel } from './components/ListsPanel.tsx'
import { t } from './i18n.ts'
import { createId } from './lib/id.ts'
import { openList, useSelectedListId } from './lib/route.ts'
import { useShoppingStore } from './state/useShoppingStore.ts'

export default function App() {
  const { lists, dispatch, saveFailed } = useShoppingStore()
  const selectedId = useSelectedListId()
  const selected = lists.find((list) => list.id === selectedId)
  // Wide screens show both panes, so fall back to the first list there.
  const active = selected ?? lists[0]

  function createList(name: string) {
    const id = createId()
    dispatch({ type: 'list/create', id, name, now: Date.now() })
    openList(id)
  }

  return (
    <div className="min-h-dvh pb-8">
      <Header />

      {saveFailed && (
        <p
          role="alert"
          className="mx-auto mt-4 max-w-5xl bg-warning-soft px-4 py-3 text-on-warning sm:rounded-2xl"
        >
          {t.saveFailed}
        </p>
      )}

      <main className="mx-auto grid max-w-5xl gap-8 px-4 py-6 md:grid-cols-[18rem_1fr]">
        {/* On narrow screens only one pane is visible at a time. */}
        <div className={`min-w-0 ${selected ? 'hidden md:block' : ''}`}>
          <ListsPanel lists={lists} activeId={active?.id} onCreate={createList} />
        </div>
        <div className={`min-w-0 ${selected ? '' : 'hidden md:block'}`}>
          {active ? (
            <ListDetail key={active.id} list={active} dispatch={dispatch} />
          ) : (
            <div className="rounded-3xl border-3 border-dashed border-control bg-surface p-8 text-center">
              <BasketArt />
              <p className="mt-4 font-display text-xl font-bold">
                {t.noActiveList}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
