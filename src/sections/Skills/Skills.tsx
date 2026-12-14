import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { Section } from '@/components/layout'
import { FilterGroup, GradientText, SectionHeading, type FilterOption } from '@/components/ui'
import { sectionEyebrow } from '@/data/navigation'
import { skillCategories } from '@/data/skills'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SkillCategoryCard } from './SkillCategoryCard'

const ALL = 'all'
const totalSkills = skillCategories.reduce((sum, c) => sum + c.skills.length, 0)
const filterOptions: FilterOption[] = [
  { value: ALL, label: 'All', count: totalSkills },
  ...skillCategories.map((c) => ({ value: c.id, label: c.name, count: c.skills.length })),
]

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)
  const [filter, setFilter] = useState(ALL)

  const visible = filter === ALL ? skillCategories : skillCategories.filter((c) => c.id === filter)
  const single = filter !== ALL
  const status = single
    ? `Showing ${visible[0].skills.length} ${visible[0].name} skills`
    : `Showing all ${totalSkills} skills in ${skillCategories.length} categories`

  return (
    <Section id="skills" ref={ref}>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-8">
          <div data-reveal>
            <SectionHeading
              eyebrow={sectionEyebrow('skills')}
              title={
                <>
                  Technical <GradientText variant="plasma">skills</GradientText>
                </>
              }
              description="The tools I work with across the stack, grouped by area."
            />
          </div>
          <div data-reveal>
            <FilterGroup
              id="skills-filter"
              label="Filter skills by category"
              options={filterOptions}
              value={filter}
              onChange={setFilter}
            />
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {status}
        </p>

        <div data-reveal>
          {/* Columns, not a grid: each card is as tall as its skills, with no empty space */}
          <motion.ul layout className={cn(!single && 'gap-5 md:columns-2 lg:columns-3')}>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((category) => (
                <motion.li
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-5 break-inside-avoid"
                >
                  <SkillCategoryCard category={category} expanded={single} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </Section>
  )
}
