import { type SubmitEvent, useState } from 'react'
import { t } from '../i18n.ts'
import { LIST_NAME_MAX } from '../state/reducer.ts'
import { input, primaryButton, secondaryButton } from './styles.ts'

interface Props {
  label: string
  submitLabel: string
  initialName?: string
  onSubmit: (name: string) => void
  /** Providing it turns the form into an editor with a cancel button. */
  onCancel?: () => void
}

/** Form to create or rename a list. */
export function NameForm({
  label,
  submitLabel,
  initialName = '',
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState(initialName)

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    if (!name.trim()) return
    onSubmit(name)
    setName('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel?.()
      }}
      className="flex flex-wrap gap-2"
    >
      <input
        className={`${input} flex-1 basis-40`}
        aria-label={label}
        placeholder={label}
        value={name}
        maxLength={LIST_NAME_MAX}
        autoFocus={Boolean(onCancel)}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit" className={primaryButton} disabled={!name.trim()}>
        {submitLabel}
      </button>
      {onCancel && (
        <button type="button" className={secondaryButton} onClick={onCancel}>
          {t.cancel}
        </button>
      )}
    </form>
  )
}
