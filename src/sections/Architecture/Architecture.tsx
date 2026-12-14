import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from '@/components/layout'
import { GradientText, SectionHeading, Tabs } from '@/components/ui'
import { architectureCases } from '@/data/architecture'
import { sectionEyebrow } from '@/data/navigation'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { ArchitectureCaseView } from './ArchitectureCaseView'

const tabItems = architectureCases.map((c) => ({ id: c.id, label: c.name, hint: c.context }))

function Legend() {
  return (
    <ul aria-label="Legend" className="flex flex-wrap gap-4 text-xs text-muted">
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-4 w-7 rounded-full border border-white/20 bg-white/[0.05]" />
        Built and shipped
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-4 w-7 rounded-full border border-dashed border-plasma-400/50" />
        Roadmap (planned)
      </li>
    </ul>
  )
}

export function Architecture() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)
  const [activeId, setActiveId] = useState(architectureCases[0].id)
  const current = architectureCases.find((c) => c.id === activeId) ?? architectureCases[0]

  return (
    <Section id="architecture" ref={ref}>
      <div className="flex flex-col gap-10">
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={sectionEyebrow('architecture')}
            title={
              <>
                How I build <GradientText>backend systems</GradientText>
              </>
            }
            description="Three systems from my work, traced from request to data store. Select a highlight to see where it lives."
          />
          <Legend />
        </div>

        <div data-reveal>
          <Tabs items={tabItems} value={activeId} onChange={setActiveId} label="Architecture case studies" idPrefix="arch">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <ArchitectureCaseView data={current} />
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </div>
    </Section>
  )
}
