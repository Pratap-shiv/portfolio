import { cn } from '@/lib/cn'
import type { StatHighlight } from '@/types'
import { GlassCard } from './GlassCard'

export type StatCardProps = StatHighlight & { className?: string }

/** Highlight card: icon, big value, label and a one-line explanation. */
export function StatCard({ icon: Icon, value, label, description, tone, className }: StatCardProps) {
  return (
    <GlassCard glow={tone} interactive className={cn('flex h-full flex-col gap-3', className)}>
      <span
        className={cn(
          'flex size-10 items-center justify-center rounded-xl border',
          tone === 'blue'
            ? 'border-electric-400/20 bg-electric-500/10 text-electric-300'
            : 'border-plasma-400/20 bg-plasma-500/10 text-plasma-300',
        )}
      >
        <Icon aria-hidden className="size-5" />
      </span>
      <p className={cn('mt-2 text-4xl font-semibold tracking-tight', tone === 'blue' ? 'text-gradient' : 'text-gradient-plasma')}>
        {value}
      </p>
      <h3 className="text-base font-semibold text-white">{label}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </GlassCard>
  )
}
