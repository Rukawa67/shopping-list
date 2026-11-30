/** Decorative basket full of groceries. */
export function BasketArt({ className = 'w-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 130"
      className={`mx-auto ${className}`}
      stroke="var(--color-on-fruit)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Bread */}
      <rect
        x="92"
        y="10"
        width="22"
        height="70"
        rx="11"
        transform="rotate(24 103 45)"
        fill="var(--color-mango)"
      />
      <path d="m104 28 12 5m-17 9 12 5" fill="none" />
      {/* Leafy greens */}
      <path
        d="M50 66C30 56 30 28 52 24c4-16 30-14 30 4 16 4 14 32-6 36Z"
        fill="var(--color-kiwi)"
      />
      {/* Apple */}
      <circle cx="84" cy="55" r="19" fill="var(--color-berry)" />
      <path d="M84 36c0-6 3-10 8-12" fill="none" />
      {/* Basket */}
      <path d="M22 66h116l-14 52H36Z" fill="var(--color-grape)" />
      <rect
        x="16"
        y="60"
        width="128"
        height="14"
        rx="7"
        fill="var(--color-sky)"
      />
      <path d="M54 86v20M80 86v20M106 86v20" fill="none" />
    </svg>
  )
}
