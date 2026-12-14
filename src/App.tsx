import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import { LazyMotion, MotionConfig } from 'framer-motion'
import { Footer, LazySection, Navbar, SmoothScroll } from '@/components/layout'
import { pageSections } from '@/data/navigation'
import { usePageScrollSetup } from '@/hooks/usePageScrollSetup'
import { Hero } from '@/sections/Hero'

/*
 * App shell: smooth scroll → navbar → hero → sections → footer.
 * Section order comes from data/navigation.ts; each id maps to its component here.
 *
 * The hero ships in the startup bundle. Every other section is its own chunk,
 * mounted near the viewport or when the browser is idle (see LazySection).
 */
const sectionComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  about: lazy(() => import('@/sections/About').then((mod) => ({ default: mod.About }))),
  skills: lazy(() => import('@/sections/Skills').then((mod) => ({ default: mod.Skills }))),
  architecture: lazy(() => import('@/sections/Architecture').then((mod) => ({ default: mod.Architecture }))),
  projects: lazy(() => import('@/sections/Projects').then((mod) => ({ default: mod.Projects }))),
  experience: lazy(() => import('@/sections/Experience').then((mod) => ({ default: mod.Experience }))),
  education: lazy(() => import('@/sections/Education').then((mod) => ({ default: mod.Education }))),
  contact: lazy(() => import('@/sections/Contact').then((mod) => ({ default: mod.Contact }))),
}

// Framer Motion's animation engine loads after first paint.
const loadMotionFeatures = () => import('@/lib/motionFeatures').then((mod) => mod.default)

function App() {
  usePageScrollSetup()

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-electric-600 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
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
                const component = sectionComponents[item.id]
                return component ? <LazySection key={item.id} id={item.id} label={item.label} component={component} /> : null
              })}
            </main>

            <Footer />
          </div>
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
