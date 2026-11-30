import { ListDetail } from './components/ListDetail.tsx'
import { ListsPanel } from './components/ListsPanel.tsx'
import { createId } from './lib/id.ts'
import { HOME_HREF, openList, useSelectedListId } from './lib/route.ts'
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
    <div className="min-h-dvh">
      <header className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <h1 className="font-display text-2xl font-bold">
            <a href={HOME_HREF}>Shopping List</a>
          </h1>
        </div>
      </header>

      {saveFailed && (
        <p role="alert" className="bg-amber-100 px-4 py-3 text-amber-900">
          Your changes can’t be saved in this browser. Check that site storage is
          allowed and not full.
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
            <p className="rounded-2xl border border-dashed border-stone-300 p-8 text-center text-stone-500">
              Create a list to start adding items.
            </p>
          )}
        </div>
      </main>
    </div>
  )
}
