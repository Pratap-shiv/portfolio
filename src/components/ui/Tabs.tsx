import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export type TabItem = { id: string; label: string; hint?: string }

export type TabsProps = {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  /** Accessible name for the tab list */
  label: string
  /** Unique prefix for element ids */
  idPrefix: string
  /** Content of the selected tab */
  children: ReactNode
  className?: string
}

/**
 * Accessible tabs (WAI-ARIA pattern): arrow keys / Home / End move between
 * tabs, only the selected tab is in the tab order, one shared panel.
 */
export function Tabs({ items, value, onChange, label, idPrefix, children, className }: TabsProps) {
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const tabId = (id: string) => `${idPrefix}-tab-${id}`
  const panelId = `${idPrefix}-panel`

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1
    const next =
      e.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : e.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    onChange(items[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <div
        role="tablist"
        aria-label={label}
        className="glass grid gap-1 rounded-2xl p-1.5"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map((item, i) => {
          const selected = item.id === value
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={tabId(item.id)}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'relative isolate min-h-12 rounded-xl px-3 py-2.5 text-center transition-colors duration-200 sm:px-4 sm:text-left',
                selected ? 'text-white' : 'text-muted hover:text-ink',
              )}
            >
              {selected && (
                <motion.span
                  layoutId={`${idPrefix}-pill`}
                  className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-linear-to-br from-electric-500/20 to-plasma-500/20"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
              <span className="block text-sm font-semibold sm:text-base">{item.label}</span>
              {item.hint && <span className="hidden truncate text-xs text-muted sm:block">{item.hint}</span>}
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabId(value)} tabIndex={0} className="rounded-3xl">
        {children}
      </div>
    </div>
  )
}
