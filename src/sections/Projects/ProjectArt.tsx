import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { architectureCases } from '@/data/architecture'
import type { ArchNode, Project } from '@/types'
import { projectThemes } from './projectTheme'

type Props = {
  project: Project
  className?: string
  /** Featured card and case-study banner: the flow runs top to bottom on large screens */
  large?: boolean
}

/**
 * Visual identity for a project: its own pattern and colour, with the project's
 * real request flow (from data/architecture.ts) drawn as a miniature diagram.
 * Decorative: the same flow is described in full inside the case study.
 */
export function ProjectArt({ project, className, large = false }: Props) {
  const theme = projectThemes[project.accent]
  const flow = architectureCases.find((c) => c.id === project.architectureId)?.flow ?? []

  return (
    <div aria-hidden className={cn('relative isolate overflow-hidden bg-navy-950/60', className)}>
      {/* Pattern (moved by the section's GSAP parallax) */}
      <div
        data-parallax
        className="absolute inset-x-0 -inset-y-[15%] -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={theme.pattern}
      />
      <div className={cn('absolute inset-0 -z-10', theme.glow)} />

      <ol
        className={cn(
          'flex h-full flex-wrap content-center items-center justify-center gap-x-2 gap-y-3 p-6',
          large && 'lg:flex-col lg:flex-nowrap lg:gap-2.5',
        )}
      >
        {flow.map((stage, i) => (
          // The arrow travels with the stage it points to, so a line never ends on an arrow.
          <li key={stage.node.id} className={cn('flex items-center gap-2', large && 'lg:flex-col lg:gap-2.5')}>
            {i > 0 && <ArrowRight className={cn('size-3.5 shrink-0 text-white/30', large && 'lg:rotate-90')} />}
            <span className="flex items-center gap-2">
              <FlowChip node={stage.node} iconClass={theme.text} />
              {stage.branch && (
                <>
                  <span className="h-px w-3 border-t border-dashed border-white/30" />
                  <FlowChip node={stage.branch.node} iconClass={theme.text} dashed />
                </>
              )}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function FlowChip({ node, iconClass, dashed = false }: { node: ArchNode; iconClass: string; dashed?: boolean }) {
  const Icon = node.icon
  return (
    <span
      className={cn(
        'flex items-center gap-2 rounded-xl border bg-navy-900/80 px-3 py-2 text-xs font-medium whitespace-nowrap text-ink backdrop-blur-sm',
        'transition-[border-color,transform] duration-500 ease-out-expo group-hover:border-white/20',
        dashed ? 'border-dashed border-white/20' : 'border-white/10',
      )}
    >
      <Icon className={cn('size-4 shrink-0', iconClass)} />
      {node.label}
    </span>
  )
}
