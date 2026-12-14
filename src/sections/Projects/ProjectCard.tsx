import type { CSSProperties, PointerEvent } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Badge } from '@/components/ui'
import type { Project } from '@/types'
import { ProjectArt } from './ProjectArt'
import { ProjectTechStack } from './ProjectTechStack'
import { projectThemes } from './projectTheme'

type Props = {
  project: Project
  onOpen: (id: string) => void
  className?: string
}

/** Moves the card's spotlight to the pointer (CSS variables, no re-render). */
function trackPointer(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
  el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
}

/**
 * Large clickable project card. The project name is a real <button> whose
 * ::after stretches over the whole card, so the entire card is clickable
 * while keeping a single, well-labelled control for keyboard and screen readers.
 */
export function ProjectCard({ project, onOpen, className }: Props) {
  const theme = projectThemes[project.accent]
  const featured = !!project.featured

  return (
    <article
      onPointerMove={trackPointer}
      style={{ '--spot': theme.spotlight } as CSSProperties}
      className={cn(
        'group glass relative isolate flex h-full flex-col overflow-hidden rounded-3xl',
        'transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1',
        theme.hover,
        featured && 'lg:grid lg:grid-cols-[1fr_1.1fr]',
        className,
      )}
    >
      {/* accent line along the top edge */}
      <span aria-hidden className={cn('absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r', theme.line)} />
      {/* pointer spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spot), transparent 70%)' }}
      />

      <ProjectArt
        project={project}
        large={featured}
        className={cn('h-52 border-b border-white/5 sm:h-60', featured && 'lg:h-full lg:min-h-96 lg:border-r lg:border-b-0')}
      />

      <div className={cn('flex flex-1 flex-col gap-5 p-6 sm:p-8', featured && 'lg:p-10')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={cn('font-mono text-xs tracking-[0.18em] uppercase', theme.text)}>{project.category}</p>
          <Badge tone={project.status.kind === 'production' ? 'blue' : 'purple'} dot>
            {project.status.label}
          </Badge>
        </div>

        <div className="flex flex-col gap-1.5">
          <h3 className={cn('font-semibold tracking-tight text-white', featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl')}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => onOpen(project.id)}
              className="text-left focus-visible:outline-none after:absolute after:inset-0 after:z-20 after:rounded-3xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-electric-400"
            >
              {project.name}
              <span className="sr-only">: open case study</span>
            </button>
          </h3>
          <p className="text-sm text-muted">{project.tagline}</p>
          <p className="text-xs text-subtle">
            {project.role} · {project.period}
          </p>
        </div>

        <p className="leading-relaxed text-muted">{project.summary}</p>

        <ul className={cn('flex flex-col gap-2', featured && 'sm:grid sm:grid-cols-2 lg:flex lg:flex-col xl:grid xl:grid-cols-2')}>
          {project.cardHighlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
              <Check aria-hidden className={cn('mt-0.5 size-4 shrink-0', theme.text)} />
              {item}
            </li>
          ))}
        </ul>

        <ProjectTechStack accent={project.accent} tags={project.tags} className="mt-auto pt-2" />

        <span
          aria-hidden
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors group-hover:text-electric-300"
        >
          Read case study
          <ArrowUpRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  )
}
