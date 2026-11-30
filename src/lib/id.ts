export function createId(): string {
  // randomUUID only exists in secure contexts (HTTPS or localhost), so fall
  // back when testing over plain HTTP, e.g. from a phone on the local network.
  return (
    crypto.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
  )
}
