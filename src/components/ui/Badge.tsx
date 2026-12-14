import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'blue' | 'purple' | 'neutral'

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  tone?: Tone
  /** Small glowing dot before the label, e.g. "Available for work". */
  dot?: boolean
}

const tones: Record<Tone, { badge: string; dot: string }> = {
  blue: {
    badge: 'border-electric-400/25 bg-electric-500/10 text-electric-300',
    dot: 'bg-electric-400 shadow-[0_0_8px] shadow-electric-400',
  },
  purple: {
    badge: 'border-plasma-400/25 bg-plasma-500/10 text-plasma-300',
    dot: 'bg-plasma-400 shadow-[0_0_8px] shadow-plasma-400',
  },
  neutral: {
    badge: 'border-white/10 bg-white/5 text-muted',
    dot: 'bg-muted',
  },
}

/** Small pill for tech tags, statuses and labels. */
export function Badge({ tone = 'neutral', dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        tones[tone].badge,
        className,
      )}
      {...rest}
    >
      {dot && <span aria-hidden className={cn('size-1.5 rounded-full', tones[tone].dot)} />}
      {children}
    </span>
  )
}
