import { formatDate, t } from '../i18n.ts'

/** The date a list was created, shown next to its name. */
export function ListDate({ timestamp }: { timestamp: number }) {
  const date = formatDate(timestamp)
  const label = t.createdOn(date)

  return (
    <time
      dateTime={new Date(timestamp).toISOString()}
      title={label}
      className="text-sm font-semibold whitespace-nowrap text-muted"
    >
      {/* Screen readers get the context that a bare date lacks. */}
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">{date}</span>
    </time>
  )
}
