import { cn } from '@/lib/cn'
import type { Achievement } from '@/types'

/** Compact highlight tile: a prominent value and what it measures. */
export function AchievementCard({ value, label, tone, className }: Achievement & { className?: string }) {
  const blue = tone === 'blue'
  return (
    <div
      className={cn(
        'flex h-full items-center gap-4 rounded-2xl border bg-white/[0.03] px-4 py-3 sm:flex-col sm:items-start sm:gap-1 sm:p-4',
        'transition-[border-color,background-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5',
        blue ? 'border-electric-400/15 hover:border-electric-400/40 hover:bg-electric-500/[0.06]' : 'border-plasma-400/15 hover:border-plasma-400/40 hover:bg-plasma-500/[0.06]',
        className,
      )}
    >
      <p className={cn('w-28 shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight sm:w-auto sm:text-2xl', blue ? 'text-gradient' : 'text-gradient-plasma')}>{value}</p>
      <p className="text-xs leading-snug text-muted">{label}</p>
    </div>
  )
}
