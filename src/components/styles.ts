export const focusRing =
  'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary'

// Chunky "3D" buttons that sink when pressed.
const button = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-display text-lg font-bold transition-all enabled:active:translate-y-1 enabled:active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`

export const primaryButton = `${button} bg-primary text-on-primary shadow-[0_4px_0_var(--color-primary-edge)] enabled:hover:bg-primary-hover`
export const secondaryButton = `${button} border-2 border-control bg-surface text-ink shadow-[0_4px_0_var(--color-line)] enabled:hover:bg-soft`
export const dangerButton = `${button} bg-danger text-on-danger shadow-[0_4px_0_var(--color-danger-edge)] enabled:hover:brightness-105`

export const iconButton = `inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink ${focusRing}`

// text-base (16px) stops iOS Safari from zooming in when an input is focused.
export const input =
  'min-h-11 min-w-0 rounded-2xl border-2 border-control bg-surface px-4 text-base font-semibold text-ink placeholder:font-medium placeholder:text-muted focus:border-primary focus:outline-3 focus:outline-primary/30'
