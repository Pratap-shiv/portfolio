import { useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { gsap } from '@/lib/scrollTrigger'
import { Section } from '@/components/layout'
import { GradientText, SectionHeading } from '@/components/ui'
import { sectionEyebrow } from '@/data/navigation'
import { projects } from '@/data/projects'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { ProjectCard } from './ProjectCard'
import { ProjectDetails } from './ProjectDetails'

export function Projects() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)
  const reduced = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(null)
  const openIndex = projects.findIndex((p) => p.id === openId)
  const openProject = projects[openIndex] ?? null
  const nextProject = openProject ? projects[(openIndex + 1) % projects.length] : null

  // Gentle parallax on each card's background pattern
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]', root).forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <Section id="projects" ref={ref}>
      <div className="flex flex-col gap-12">
        <div data-reveal>
          <SectionHeading
            eyebrow={sectionEyebrow('projects')}
            title={
              <>
                Selected <GradientText>case studies</GradientText>
              </>
            }
            description="Production systems I've built for government clients, and the open-source project I'm building now. Open a project to read the full case study."
          />
        </div>

        <ul className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} data-reveal className={cn(project.featured && 'lg:col-span-2')}>
              <ProjectCard project={project} onOpen={setOpenId} />
            </li>
          ))}
        </ul>
      </div>

      <ProjectDetails project={openProject} next={nextProject} onClose={() => setOpenId(null)} onNavigate={setOpenId} />
    </Section>
  )
}
