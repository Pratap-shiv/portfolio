import { useId, type SVGProps } from 'react'

type JavaMarkProps = SVGProps<SVGSVGElement> & {
  /** Stroke with the brand blue → purple gradient instead of currentColor. */
  gradient?: boolean
}

/**
 * Custom Java-inspired mark: a cup whose steam rises as a single "J".
 * Original artwork (not Oracle's trademarked Java logo), drawn on a 24px grid
 * in the same stroke style as the Lucide icons used elsewhere.
 */
export function JavaMark({ gradient = false, strokeWidth = 1.75, ...props }: JavaMarkProps) {
  const id = useId()
  const stroke = gradient ? `url(#${id})` : 'currentColor'

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {gradient && (
        <defs>
          <linearGradient id={id} x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7dd3fc" />
            <stop offset="0.5" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
      )}
      {/* a single rising "J" of steam, centred over the cup */}
      <path d="M12.25 2v3.75a1.75 1.75 0 0 1-3.5 0" />
      {/* cup, handle, saucer */}
      <path d="M5 10h11v3.5a5.5 5.5 0 0 1-5.5 5.5A5.5 5.5 0 0 1 5 13.5Z" />
      <path d="M16 11.5h1.25a2.25 2.25 0 0 1 0 4.5H15.5" />
      <path d="M3.5 21.5h14" />
    </svg>
  )
}
