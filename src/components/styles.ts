const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-50'

export const primaryButton = `${button} bg-emerald-700 text-white enabled:hover:bg-emerald-800`
export const secondaryButton = `${button} border border-stone-300 bg-white text-stone-700 enabled:hover:bg-stone-100`
export const dangerButton = `${button} bg-red-700 text-white enabled:hover:bg-red-800`

export const iconButton =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600'

// text-base (16px) stops iOS Safari from zooming in when an input is focused.
export const input =
  'min-h-11 min-w-0 rounded-xl border border-stone-300 bg-white px-3 text-base placeholder:text-stone-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/30'
