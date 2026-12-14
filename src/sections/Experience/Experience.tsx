import { useRef } from 'react'
import { Section } from '@/components/layout'
import { GradientText, SectionHeading } from '@/components/ui'
import { careerMilestone, experienceRoles } from '@/data/experience'
import { sectionEyebrow } from '@/data/navigation'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { ExperienceTimeline } from './ExperienceTimeline'

export function Experience() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)

  return (
    <Section id="experience" ref={ref}>
      <div className="flex flex-col gap-12">
        <div data-reveal>
          <SectionHeading
            eyebrow={sectionEyebrow('experience')}
            title={
              <>
                Professional <GradientText>experience</GradientText>
              </>
            }
            description="Production Java and Spring Boot systems for government clients at Velocis System, from Junior Software Engineer to Software Engineer."
          />
        </div>
        <div className="mx-auto w-full max-w-4xl">
          <ExperienceTimeline roles={experienceRoles} milestone={careerMilestone} />
        </div>
      </div>
    </Section>
  )
}
