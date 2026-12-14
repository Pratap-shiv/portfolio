import type { ReactNode } from 'react'
import { ArrowUpRight, Check, CircleCheck, CircleDashed, ExternalLink, Lock, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Badge, Button, Modal } from '@/components/ui'
import { GithubIcon } from '@/components/icons/BrandIcons'
import { architectureCases } from '@/data/architecture'
import { ArchitectureDiagram } from '@/sections/Architecture/ArchitectureDiagram'
import type { Project } from '@/types'
import { ProjectArt } from './ProjectArt'
import { ProjectTechStack } from './ProjectTechStack'
import { projectThemes } from './projectTheme'

type Props = {
  /** Project to show; null closes the dialog */
  project: Project | null
  onClose: () => void
}

/** Case-study dialog for one project. */
export function ProjectDetails({ project, onClose }: Props) {
  return (
    <Modal open={!!project} onClose={onClose} labelledBy="project-details-title" className="max-w-5xl">
      {project && <CaseStudy project={project} onClose={onClose} />}
    </Modal>
  )
}

function CaseSection({ index, title, children, className }: { index: number; title: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={`case-${index}`} className={cn('flex flex-col gap-4', className)}>
      <h3 id={`case-${index}`} className="flex items-baseline gap-3 text-lg font-semibold text-white">
        <span className="font-mono text-xs text-electric-400">{String(index).padStart(2, '0')}</span>
        {title}
      </h3>
      {children}
    </section>
  )
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const theme = projectThemes[project.accent]
  const architecture = architectureCases.find((c) => c.id === project.architectureId)

  const bullets = (items: string[]) => (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
          <Check aria-hidden className={cn('mt-0.5 size-4 shrink-0', theme.text)} />
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <article className="glass-strong relative overflow-clip rounded-3xl">
      <span aria-hidden className={cn('absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r', theme.line)} />

      {/* Close stays reachable while scrolling */}
      <div className="sticky top-0 z-30 flex h-0 justify-end">
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close case study"
          className="glass mt-4 mr-4 flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-white/10 hover:text-white"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>

      {/* Header */}
      <header className="grid border-b border-white/5 md:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-4 p-6 pt-8 sm:p-10">
          <p className={cn('pr-12 font-mono text-xs tracking-[0.18em] uppercase', theme.text)}>{project.category}</p>
          <h2 id="project-details-title" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {project.name}
          </h2>
          <p className="text-muted">{project.tagline}</p>
          <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-subtle">Role</dt>
              <dd className="text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="text-xs text-subtle">Organisation</dt>
              <dd className="text-ink">{project.organisation}</dd>
            </div>
            <div>
              <dt className="text-xs text-subtle">Period</dt>
              <dd className="text-ink">{project.period}</dd>
            </div>
          </dl>
          <div>
            <Badge tone={project.status.kind === 'production' ? 'blue' : 'purple'} dot>
              {project.status.label}
            </Badge>
          </div>
        </div>
        <ProjectArt project={project} large className="hidden min-h-64 border-l border-white/5 md:block" />
      </header>

      <div className="flex flex-col gap-12 p-6 sm:p-10">
        <CaseSection index={1} title="Project overview">
          <p className="max-w-3xl leading-relaxed text-ink">{project.overview}</p>
        </CaseSection>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
          <CaseSection index={2} title="Business challenge">
            <p className="leading-relaxed text-muted">{project.challenge}</p>
          </CaseSection>
          <CaseSection index={3} title="My contribution">
            {bullets(project.contribution)}
          </CaseSection>
        </div>

        <CaseSection index={4} title="Technical implementation">
          <p className="flex items-center gap-2 text-sm font-medium text-white">
            <CircleCheck aria-hidden className="size-4 text-electric-400" />
            Implemented
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.implementation.map((feature) => (
              <li key={feature.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-white">
                  <span aria-hidden className={cn('size-1.5 shrink-0 rounded-full', theme.dot)} />
                  {feature.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{feature.detail}</p>
              </li>
            ))}
          </ul>

          {project.roadmap && (
            <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-dashed border-plasma-400/30 p-4">
              <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
                <CircleDashed aria-hidden className="size-4 text-plasma-400" />
                Planned
                <span className="font-normal text-subtle">(roadmap, not built yet)</span>
              </p>
              <ul className="flex flex-wrap gap-2">
                {project.roadmap.map((item) => (
                  <li key={item} className="rounded-full border border-dashed border-plasma-400/40 px-3 py-1.5 text-xs text-plasma-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CaseSection>

        {architecture && (
          <CaseSection index={5} title="Architecture overview">
            <p className="max-w-3xl text-sm leading-relaxed text-muted">{architecture.summary}</p>
            <div className="bg-grid rounded-2xl border border-white/5 bg-navy-950/50 p-4 sm:p-6 lg:pt-10">
              <ArchitectureDiagram flow={architecture.flow} activeNodes={null} />
            </div>
          </CaseSection>
        )}

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
          <CaseSection index={6} title="Technology stack">
            <ProjectTechStack accent={project.accent} groups={project.stack} />
          </CaseSection>
          <CaseSection index={7} title="Results and outcomes">
            {bullets(project.outcomes)}
          </CaseSection>
        </div>

        <CaseSection index={8} title="Links">
          {project.links?.length ? (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <Button
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  leftIcon={link.kind === 'github' ? <GithubIcon /> : <ExternalLink aria-hidden className="size-4" />}
                  rightIcon={<ArrowUpRight aria-hidden className="size-4" />}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          ) : (
            <p className="flex items-start gap-3 text-sm leading-relaxed text-muted">
              <Lock aria-hidden className="mt-0.5 size-4 shrink-0 text-subtle" />
              {project.linksNote}
            </p>
          )}
        </CaseSection>
      </div>
    </article>
  )
}
