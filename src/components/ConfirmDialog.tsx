import { useEffect, useId, useRef } from 'react'
import { t } from '../i18n.ts'
import { dangerButton, primaryButton, secondaryButton } from './styles.ts'

interface Props {
  title: string
  message: string
  confirmLabel: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/** Modal confirmation. Mount it to open it, unmount it to close it. */
export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  destructive = false,
  onConfirm,
  onCancel,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
      className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-2xl bg-white p-6 text-stone-900 shadow-xl backdrop:bg-stone-900/50"
    >
      <h2 id={titleId} className="font-display text-xl font-bold break-words">
        {title}
      </h2>
      <p className="mt-2 text-stone-600">{message}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button type="button" className={secondaryButton} onClick={onCancel}>
          {t.cancel}
        </button>
        <button
          type="button"
          className={destructive ? dangerButton : primaryButton}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
