import { useRef } from 'react'
import { Section } from '@/components/layout'
import { GradientText, SectionHeading, StatCard } from '@/components/ui'
import { aboutHighlights, aboutIntro } from '@/data/about'
import { sectionEyebrow } from '@/data/navigation'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export function About() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)

  return (
    <Section id="about" ref={ref}>
      <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div data-reveal>
            <SectionHeading
              eyebrow={sectionEyebrow('about')}
              title={
                <>
                  Engineering reliable <GradientText>backend systems</GradientText>
                </>
              }
            />
          </div>
          <div className="flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-muted sm:text-lg">
            {aboutIntro.map((paragraph, i) => (
              <p key={i} data-reveal className={i === 0 ? 'text-ink' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <ul aria-label="Career highlights" className="grid gap-4 sm:grid-cols-2 lg:mt-12">
          {aboutHighlights.map((highlight) => (
            <li key={highlight.label} data-reveal>
              <StatCard {...highlight} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
