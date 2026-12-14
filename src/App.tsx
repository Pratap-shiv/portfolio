import { Footer, Navbar, Section, SmoothScroll } from '@/components/layout'
import { GlassCard, GradientText, SectionHeading } from '@/components/ui'
import { HOME_ID, navItems } from '@/data/navigation'
import { Hero } from '@/sections/Hero'

/*
 * App shell: smooth scroll → navbar → sections → footer.
 * Sections after the hero are TEMPORARY placeholders, to be replaced one by
 * one with real components in src/sections/.
 */

const contentSections = navItems.filter((item) => item.id !== HOME_ID)

function App() {
  return (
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

          {contentSections.map((item, i) => (
            <Section key={item.id} id={item.id}>
              <div className="flex flex-col gap-12">
                <SectionHeading
                  eyebrow={`0${i + 1} — ${item.label}`}
                  title={<>{item.label} <GradientText variant="plasma">coming soon</GradientText></>}
                  description="Placeholder section, to be built next."
                />
                <GlassCard className="flex min-h-40 items-center justify-center text-sm text-muted">
                  Content for this section will be added once the details are confirmed.
                </GlassCard>
              </div>
            </Section>
          ))}
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  )
}

export default App
