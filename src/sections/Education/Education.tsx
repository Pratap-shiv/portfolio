import { useRef } from 'react'
import { BookOpen, CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { Section } from '@/components/layout'
import { GradientText, SectionHeading } from '@/components/ui'
import { education } from '@/data/experience'
import { sectionEyebrow } from '@/data/navigation'
import { useScrollReveal } from '@/hooks/useScrollReveal'

/** Ring showing the GPA against its scale (the actual value, not a rating). */
function GpaRing({ value, scale }: { value: number; scale: number }) {
  const r = 42
  const circumference = 2 * Math.PI * r
  const filled = (value / scale) * circumference

  return (
    <div className="relative size-32 shrink-0">
      <svg aria-hidden viewBox="0 0 100 100" className="size-full -rotate-90">
        <defs>
          <linearGradient id="gpa-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="url(#gpa-gradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
          className="drop-shadow-[0_0_6px_rgba(139,92,246,0.6)]"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-3xl font-semibold tracking-tight text-white">
          {value}
          <span className="sr-only"> out of {scale}</span>
        </p>
        <p aria-hidden className="font-mono text-[11px] text-subtle">
          / {scale} GPA
        </p>
      </div>
    </div>
  )
}

export function Education() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)
  const { degree, field, institution, location, university, period, gpa } = education

  return (
    <Section id="education" ref={ref} className="pt-0 md:pt-0">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div data-reveal>
          <SectionHeading
            eyebrow={sectionEyebrow('education')}
            title={
              <>
                Academic <GradientText variant="plasma">foundation</GradientText>
              </>
            }
            description="Computer Science degree completed just before I joined Velocis System in August 2022."
          />
        </div>

        {/* Glowing gradient border */}
        <div data-reveal className="group rounded-3xl bg-linear-to-br from-electric-400/40 via-plasma-400/25 to-plasma-400/40 p-px shadow-glow-purple transition-shadow duration-500 hover:shadow-glow-blue">
          <article className="relative flex flex-col gap-8 overflow-hidden rounded-[calc(1.5rem-1px)] bg-navy-900/95 p-6 sm:flex-row sm:items-center sm:p-8">
            {/* faint oversized cap */}
            <GraduationCap aria-hidden className="pointer-events-none absolute -bottom-10 left-[38%] size-44 -rotate-12 text-white/[0.03]" />

            <div className="flex flex-1 flex-col gap-5">
              <span className="flex size-14 items-center justify-center rounded-2xl border border-plasma-400/30 bg-linear-to-br from-electric-500/20 to-plasma-500/20 text-white shadow-glow-purple transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-105">
                <GraduationCap aria-hidden className="size-7" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-semibold text-white">{degree}</h3>
                <p className="flex items-center gap-2 text-electric-300">
                  <BookOpen aria-hidden className="size-4" />
                  {field}
                </p>
              </div>
              <dl className="flex flex-col gap-3 text-sm md:flex-row md:gap-8">
                <div className="flex items-start gap-2.5">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-subtle" />
                  <div>
                    <dt className="sr-only">Institution</dt>
                    <dd className="whitespace-nowrap text-ink">
                      {institution}, {location}
                    </dd>
                    <dd className="text-xs text-subtle">{university}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-subtle" />
                  <div>
                    <dt className="sr-only">Duration</dt>
                    <dd className="whitespace-nowrap text-ink">{period}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex items-center gap-4 border-t border-white/5 pt-6 sm:flex-col sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
              <GpaRing value={gpa.value} scale={gpa.scale} />
            </div>
          </article>
        </div>
      </div>
    </Section>
  )
}
