import { cn } from '@/lib/cn'
import { architectureCases } from '@/data/architecture'
import type { Project } from '@/types'
import { projectThemes } from './projectTheme'

type Props = {
  project: Project
  className?: string
  /** Larger icon for the featured card and the case-study banner */
  large?: boolean
}

/**
 * Decorative visual identity for a project: its own pattern and colour, the
 * project icon, and the real request flow from data/architecture.ts.
 */
export function ProjectArt({ project, className, large = false }: Props) {
  const theme = projectThemes[project.accent]
  const Icon = project.icon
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

      <div className="flex h-full flex-col items-center justify-center gap-5 p-6">
        <div className="relative">
          {/* rings */}
          <span className="absolute inset-0 -m-4 rounded-[1.75rem] border border-white/10" />
          <span className="absolute inset-0 -m-9 rounded-[2.25rem] border border-white/5" />
          <span
            className={cn(
              'relative flex items-center justify-center border backdrop-blur-sm transition-transform duration-500 ease-out-expo group-hover:scale-110',
              theme.tile,
              large ? 'size-20 rounded-3xl' : 'size-16 rounded-2xl',
            )}
          >
            <Icon className={large ? 'size-9' : 'size-7'} />
          </span>
        </div>
      </div>

      {flow.length > 0 && (
        <p className="absolute inset-x-0 bottom-0 truncate border-t border-white/5 bg-navy-950/60 px-5 py-2.5 text-center font-mono text-[11px] tracking-wide text-subtle backdrop-blur-sm">
          {flow.map((s) => s.node.label).join('  →  ')}
        </p>
      )}
    </div>
  )
}
