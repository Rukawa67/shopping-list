import { t } from '../i18n.ts'
import { HOME_HREF } from '../lib/route.ts'
import { useTheme } from '../lib/theme.ts'
import { CartIcon, MoonIcon, SunIcon } from './icons.tsx'
import { focusRing, iconButton } from './styles.ts'

export function Header() {
  const { theme, toggleTheme } = useTheme()
  // The button describes what pressing it does.
  const toggleLabel = theme === 'dark' ? t.useLightTheme : t.useDarkTheme

  return (
    <header>
      <div className="awning" aria-hidden="true" />
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 pt-3">
        <a
          href={HOME_HREF}
          className={`group flex min-w-0 flex-1 items-center gap-3 rounded-2xl ${focusRing}`}
        >
          <span className="grid size-14 shrink-0 -rotate-6 place-items-center rounded-2xl bg-tag text-on-tag shadow-[0_4px_0_var(--color-control)] transition-transform group-hover:rotate-6">
            <CartIcon className="size-8" />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-2xl leading-tight font-extrabold text-primary sm:text-4xl">
              {t.title}
            </h1>
            <p className="text-sm leading-snug font-semibold text-muted">
              {t.tagline}
            </p>
          </div>
        </a>
        <button
          type="button"
          className={`${iconButton} border-2 border-control bg-surface`}
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}
