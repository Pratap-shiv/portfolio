import type { ComponentType } from 'react'
import { MotionConfig } from 'framer-motion'
import { Footer, Navbar, Section, SmoothScroll } from '@/components/layout'
import { GlassCard, GradientText, SectionHeading } from '@/components/ui'
import { pageSections, sectionEyebrow } from '@/data/navigation'
import { About } from '@/sections/About'
import { Architecture } from '@/sections/Architecture'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'
import type { NavItem } from '@/types'

/*
 * App shell: smooth scroll → navbar → hero → sections → footer.
 * Section order comes from data/navigation.ts. Sections without a component
 * yet render a neutral placeholder.
 */
const sectionComponents: Partial<Record<string, ComponentType>> = {
  about: About,
  skills: Skills,
  architecture: Architecture,
  projects: Projects,
  experience: Experience,
  education: Education,
}

function SectionPlaceholder({ item }: { item: NavItem }) {
  return (
    <Section id={item.id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={sectionEyebrow(item.id)}
          title={
            <>
              {item.label} <GradientText variant="plasma">coming soon</GradientText>
            </>
          }
          description="Placeholder section, to be built next."
        />
        <GlassCard className="flex min-h-40 items-center justify-center text-sm text-muted">
          Content for this section will be added once the details are confirmed.
        </GlassCard>
      </div>
    </Section>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-electric-500 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>

        <div className="relative overflow-x-clip">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[120vh] bg-aurora" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[100vh] bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

          <Navbar />

          <main id="main" tabIndex={-1} className="relative outline-none">
            <Hero />
            {pageSections.map((item) => {
              const Component = sectionComponents[item.id]
              return Component ? <Component key={item.id} /> : <SectionPlaceholder key={item.id} item={item} />
            })}
          </main>

          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}

export default App
