import type { ComponentType } from 'react'
import { MotionConfig } from 'framer-motion'
import { Footer, Navbar, SmoothScroll } from '@/components/layout'
import { pageSections } from '@/data/navigation'
import { About } from '@/sections/About'
import { Architecture } from '@/sections/Architecture'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'

/*
 * App shell: smooth scroll → navbar → hero → sections → footer.
 * Section order comes from data/navigation.ts; each id maps to its component here.
 */
const sectionComponents: Record<string, ComponentType> = {
  about: About,
  skills: Skills,
  architecture: Architecture,
  projects: Projects,
  experience: Experience,
  education: Education,
  contact: Contact,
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
              return Component ? <Component key={item.id} /> : null
            })}
          </main>

          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}

export default App
