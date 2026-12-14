import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

type Glow = 'none' | 'blue' | 'purple'

export type GlassCardProps = ComponentPropsWithRef<'div'> & {
  /** Coloured glow, always on (or on hover if `interactive`). */
  glow?: Glow
  /** Lifts and brightens on hover. Use for clickable cards. */
  interactive?: boolean
}

const glowStyles: Record<Glow, { static: string; hover: string }> = {
  none: { static: '', hover: 'hover:border-white/15' },
  blue: { static: 'shadow-glow-blue', hover: 'hover:border-electric-400/40 hover:shadow-glow-blue' },
  purple: { static: 'shadow-glow-purple', hover: 'hover:border-plasma-400/40 hover:shadow-glow-purple' },
}

/** Frosted-glass surface with a soft top highlight. */
export function GlassCard({
  glow = 'none',
  interactive = false,
  className,
  children,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass relative overflow-hidden rounded-2xl p-6',
        // thin light line along the top edge
        'before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px',
        'before:bg-linear-to-r before:from-transparent before:via-white/25 before:to-transparent',
        interactive
          ? cn(
              'transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1',
              glowStyles[glow].hover,
            )
          : glowStyles[glow].static,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
