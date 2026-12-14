import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export type FilterOption = { value: string; label: string; count?: number }

export type FilterGroupProps = {
  options: FilterOption[]
  value: string
  onChange: (value: string) => void
  /** Accessible name for the group, e.g. "Filter skills by category" */
  label: string
  /** Unique per page; keeps the animated pill from jumping between groups. */
  id: string
  className?: string
}

/** Row of toggle buttons for filtering a list (one active at a time). */
export function FilterGroup({ options, value, onChange, label, id, className }: FilterGroupProps) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative isolate flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200',
              active ? 'border-electric-400/40 text-white' : 'border-white/10 text-muted hover:border-white/20 hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={`${id}-active`}
                className="absolute inset-0 -z-10 rounded-full bg-linear-to-r from-electric-500/25 to-plasma-500/25"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            {option.label}
            {option.count !== undefined && (
              <span className={cn('font-mono text-xs', active ? 'text-electric-300' : 'text-subtle')}>{option.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
