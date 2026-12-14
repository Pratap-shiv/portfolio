import { useRef } from 'react'
import { CalendarClock, Languages, Mail, MapPin } from 'lucide-react'
import { Section } from '@/components/layout'
import { Button, GradientText, SectionHeading } from '@/components/ui'
import { contactContent, contactMethods } from '@/data/contact'
import { sectionEyebrow } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { ContactCard } from './ContactCard'
import { SocialLinks } from './SocialLinks'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)
  const { title, titleHighlight, description, location, openTo, languages, noticePeriod } = contactContent

  return (
    <Section id="contact" ref={ref} className="overflow-hidden">
      {/* soft glow behind the section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),rgba(139,92,246,0.08)_45%,transparent_70%)] blur-2xl"
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div data-reveal>
            <SectionHeading
              eyebrow={sectionEyebrow('contact')}
              title={
                <>
                  {title} <GradientText>{titleHighlight}</GradientText>
                </>
              }
              description={description}
            />
          </div>

          <div data-reveal className="flex flex-col gap-3 text-sm">
            <p className="flex items-center gap-2 text-ink">
              <MapPin aria-hidden className="size-4 text-electric-400" />
              {location}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-subtle">Open to</span>
              <ul aria-label="Open to work in" className="flex flex-wrap gap-2">
                {openTo.map((place) => (
                  <li key={place} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted">
                    {place}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
              <div className="flex items-center gap-2">
                <Languages aria-hidden className="size-4 text-electric-400" />
                <dt className="text-subtle">Languages</dt>
                <dd className="text-ink">{languages.join(', ')}</dd>
              </div>
              <div className="flex items-center gap-2">
                <CalendarClock aria-hidden className="size-4 text-electric-400" />
                <dt className="text-subtle">Notice period</dt>
                <dd className="text-ink">{noticePeriod}</dd>
              </div>
            </dl>
          </div>

          <div data-reveal className="flex flex-wrap items-center gap-5">
            <Button href={`mailto:${profile.email}`} size="lg" leftIcon={<Mail aria-hidden className="size-5" />}>
              Email me
            </Button>
            <SocialLinks links={profile.socials.filter((s) => s.platform !== 'email')} label="Find me online" />
          </div>
        </div>

        <ul aria-label="Ways to contact me" className="grid gap-4 sm:grid-cols-2">
          {contactMethods.map((method) => (
            <li key={method.id} data-reveal>
              <ContactCard method={method} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
