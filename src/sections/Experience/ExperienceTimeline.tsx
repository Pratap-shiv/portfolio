import { Fragment, useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/cn'
import { gsap, ScrollTrigger } from '@/lib/scrollTrigger'
import type { CareerMilestone, ExperienceRole } from '@/types'
import { ExperienceCard } from './ExperienceCard'

type Props = {
  roles: ExperienceRole[]
  milestone?: CareerMilestone
}

/** Rail position, shared by the line and the dots. */
const RAIL = 'left-4 md:left-6'

/** Dot on the rail; GSAP sets data-active as the scroll progress reaches it. */
function RailDot({ tone }: { tone: 'blue' | 'purple' }) {
  return (
    <span
      aria-hidden
      data-timeline-dot
      className={cn(
        'absolute top-8 size-4 -translate-x-1/2 rounded-full border-2 border-navy-950 transition-[box-shadow,background-color] duration-500',
        RAIL,
        tone === 'blue'
          ? 'bg-electric-400 shadow-[0_0_0_4px_rgba(56,189,248,0.15)] data-[active=true]:shadow-[0_0_0_6px_rgba(56,189,248,0.25),0_0_18px_rgba(56,189,248,0.8)]'
          : 'bg-plasma-400 shadow-[0_0_0_4px_rgba(167,139,250,0.15)] data-[active=true]:shadow-[0_0_0_6px_rgba(167,139,250,0.25),0_0_18px_rgba(167,139,250,0.8)]',
      )}
    />
  )
}

function MilestoneEntry({ milestone }: { milestone: CareerMilestone }) {
  return (
    <li data-reveal className="relative pl-12 md:pl-16">
      {/* Larger rail marker */}
      <span
        aria-hidden
        data-timeline-dot
        className={cn(
          'absolute top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full',
          'border border-plasma-400/50 bg-linear-to-br from-electric-500 to-plasma-500 text-white',
          'shadow-glow-purple transition-shadow duration-500 data-[active=true]:shadow-[0_0_28px_rgba(139,92,246,0.9)]',
          RAIL,
        )}
      >
        <TrendingUp className="size-4" />
      </span>

      {/* Gradient border */}
      <div className="rounded-2xl bg-linear-to-r from-electric-400/50 via-plasma-400/50 to-plasma-400/10 p-px">
        <div className="flex flex-col gap-3 rounded-[calc(1rem-1px)] bg-navy-900/95 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-xs tracking-[0.16em] text-plasma-300 uppercase">
              Career milestone · <time dateTime={milestone.dateTime}>{milestone.date}</time>
            </p>
            <h3 className="text-lg font-semibold text-white">{milestone.title}</h3>
            <p className="sr-only">{milestone.detail}</p>
          </div>
          <p aria-hidden className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full border border-white/10 px-3 py-1 text-muted">{milestone.from}</span>
            <ArrowRight className="size-4 text-plasma-300" />
            <span className="text-gradient rounded-full border border-electric-400/30 px-3 py-1 font-medium">{milestone.to}</span>
          </p>
        </div>
      </div>
    </li>
  )
}

/** Vertical timeline with a scroll-driven glowing progress line. */
export function ExperienceTimeline({ roles, milestone }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-timeline-fill]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top 65%', end: 'bottom 65%', scrub: 0.6 } },
      )
      // Dots light up as the progress line reaches them
      gsap.utils.toArray<HTMLElement>('[data-timeline-dot]', root).forEach((dot) => {
        ScrollTrigger.create({
          trigger: dot,
          start: 'top 65%',
          onEnter: () => (dot.dataset.active = 'true'),
          onLeaveBack: () => (dot.dataset.active = 'false'),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={ref} className="relative">
      {/* Rail and glowing progress */}
      <span aria-hidden className={cn('absolute top-2 bottom-2 w-px -translate-x-1/2 bg-white/10', RAIL)} />
      <span
        aria-hidden
        data-timeline-fill
        className={cn(
          'absolute top-2 bottom-2 w-0.5 origin-top -translate-x-1/2 rounded-full',
          'bg-linear-to-b from-electric-400 via-plasma-400 to-electric-400 shadow-[0_0_12px_rgba(56,189,248,0.7)]',
          RAIL,
        )}
      />

      <ol className="flex flex-col gap-10">
        {roles.map((role) => (
          <Fragment key={role.id}>
            <li data-reveal className="relative pl-12 md:pl-16">
              <RailDot tone={role.tone} />
              <ExperienceCard role={role} />
            </li>
            {milestone?.afterRoleId === role.id && <MilestoneEntry milestone={milestone} />}
          </Fragment>
        ))}
      </ol>
    </div>
  )
}
