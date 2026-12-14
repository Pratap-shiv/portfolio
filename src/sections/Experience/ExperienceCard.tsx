import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Briefcase, ChevronDown, MapPin } from 'lucide-react'
import { cn } from '@/lib/cn'
import { ScrollTrigger } from '@/lib/gsap'
import { Badge, GlassCard } from '@/components/ui'
import type { ExperienceRole } from '@/types'
import { AchievementCard } from './AchievementCard'

/** Responsibilities shown before "Show all". */
const PREVIEW_COUNT = 4

/** One role: header, project, achievements, expandable responsibilities, stack. */
export function ExperienceCard({ role }: { role: ExperienceRole }) {
  const [expanded, setExpanded] = useState(false)
  const reduced = useReducedMotion()
  const listId = useId()
  const blue = role.tone === 'blue'

  const preview = role.responsibilities.slice(0, PREVIEW_COUNT)
  const rest = role.responsibilities.slice(PREVIEW_COUNT)

  const item = (text: string) => (
    <li key={text} className="flex gap-3 text-sm leading-relaxed text-muted">
      <span aria-hidden className={cn('mt-2 size-1.5 shrink-0 rounded-full', blue ? 'bg-electric-400' : 'bg-plasma-400')} />
      {text}
    </li>
  )

  return (
    <GlassCard glow={role.tone} interactive className="flex flex-col gap-6 p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-xl font-semibold text-white sm:text-2xl">{role.title}</h3>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              <Briefcase aria-hidden className="size-4 text-subtle" />
              {role.company}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4 text-subtle" />
              {role.location}
            </span>
          </p>
        </div>
        <Badge tone={role.tone} dot={role.current} className="self-start whitespace-nowrap">
          {role.period}
        </Badge>
      </div>

      {/* Project */}
      <div className="rounded-2xl border border-white/5 bg-navy-950/40 px-4 py-3">
        <p className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">Project</p>
        <p className="mt-1 text-sm text-ink">
          <span className={cn('font-semibold', blue ? 'text-electric-300' : 'text-plasma-300')}>{role.project.name}</span>
          {' — '}
          {role.project.description}
        </p>
      </div>

      {/* Achievements */}
      <ul aria-label="Key results" className="grid gap-3 sm:grid-cols-3">
        {role.achievements.map((a) => (
          <li key={a.label}>
            <AchievementCard {...a} />
          </li>
        ))}
      </ul>

      {/* Responsibilities */}
      <div className="flex flex-col gap-3">
        <h4 className="text-sm font-semibold text-white">Responsibilities</h4>
        <ul className="flex flex-col gap-2.5">{preview.map(item)}</ul>
        <div id={listId}>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.ul
                key="rest"
                className="flex flex-col gap-2.5 overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                // Content below moved: let scroll-linked animations re-measure
                onAnimationComplete={() => ScrollTrigger.refresh()}
              >
                {rest.map(item)}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        {rest.length > 0 && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
            className={cn(
              'mt-1 inline-flex min-h-10 items-center gap-1.5 self-start rounded-full border border-white/10 px-4 text-sm font-medium text-ink',
              'transition-colors hover:border-white/20 hover:bg-white/5 hover:text-white',
            )}
          >
            {expanded ? 'Show fewer' : `Show all ${role.responsibilities.length} responsibilities`}
            <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-300', expanded && 'rotate-180')} />
          </button>
        )}
      </div>

      {/* Stack */}
      <ul aria-label="Technologies" className="flex flex-wrap gap-2 border-t border-white/5 pt-5">
        {role.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted">
            {tag}
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}
