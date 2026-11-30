import { useEffect, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

// The inline script in index.html reads the same key and values to apply the
// theme before the first paint. Keep them in step.
const STORAGE_KEY = 'shopping-list:theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
// Browser toolbar color: matches the first awning stripe.
const TOOLBAR_COLORS: Record<Theme, string> = {
  light: '#e0447f',
  dark: '#a8326a',
}

const parseTheme = (value: string | null): Theme | null =>
  value === 'light' || value === 'dark' ? value : null

function readStoredTheme() {
  try {
    return parseTheme(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

/** The theme picked by the user, or null to follow the device setting. */
let chosen = readStoredTheme()
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY)
  function onStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY) return
    chosen = parseTheme(event.newValue)
    onChange()
  }
  listeners.add(onChange)
  media.addEventListener('change', onChange)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(onChange)
    media.removeEventListener('change', onChange)
    window.removeEventListener('storage', onStorage)
  }
}

const currentTheme = (): Theme =>
  chosen ?? (window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light')

function chooseTheme(theme: Theme) {
  chosen = theme
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage blocked: the choice still applies until the page is closed.
  }
  listeners.forEach((listener) => listener())
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, currentTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', TOOLBAR_COLORS[theme])
  }, [theme])

  return {
    theme,
    toggleTheme: () => chooseTheme(theme === 'dark' ? 'light' : 'dark'),
  }
}
