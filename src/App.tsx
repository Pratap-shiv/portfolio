import { ArrowRight, Cloud, Download, Layers, Server } from 'lucide-react'
import { Footer, Navbar, Section, SmoothScroll } from '@/components/layout'
import { Badge, Button, GlassCard, GradientText, SectionHeading } from '@/components/ui'
import { HOME_ID, navItems } from '@/data/navigation'
import { profile } from '@/data/profile'

/*
 * App shell: smooth scroll → navbar → sections → footer.
 * Section bodies below are TEMPORARY placeholders; Steps 5–6 replace each
 * one with a real component from src/sections/.
 */

const previewCards = [
  { icon: Server, title: 'Backend', text: 'Java, Spring Boot, microservices and REST APIs built for scale.', glow: 'blue' as const },
  { icon: Layers, title: 'Frontend', text: 'React and TypeScript interfaces that stay fast and maintainable.', glow: 'purple' as const },
  { icon: Cloud, title: 'Cloud', text: 'Containerised deployments, CI/CD pipelines and observability.', glow: 'blue' as const },
]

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
          {/* Hero placeholder (Step 5 adds the 3D scene) */}
          <Section id={HOME_ID} className="flex min-h-svh items-center pt-32">
            <div className="flex flex-col items-start gap-6">
              <Badge tone="blue" dot>Available for new opportunities</Badge>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] text-white sm:text-6xl md:text-7xl">
                {profile.name}. <br />
                <GradientText>{profile.role}.</GradientText>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted">
                {profile.yearsOfExperience}+ years building scalable enterprise applications with Java, Spring Boot and React.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="#projects" size="lg" rightIcon={<ArrowRight />}>View projects</Button>
                <Button href={profile.resumeUrl} target="_blank" rel="noreferrer" size="lg" variant="outline" leftIcon={<Download />}>
                  Download résumé
                </Button>
                <Button href="#contact" size="lg" variant="ghost">Contact</Button>
              </div>
            </div>
          </Section>

          {navItems.map((item, i) => (
            <Section key={item.id} id={item.id}>
              <div className="flex flex-col gap-12">
                <SectionHeading
                  eyebrow={`0${i + 1} — ${item.label}`}
                  title={<>{item.label} <GradientText variant="plasma">coming soon</GradientText></>}
                  description="Placeholder section. Built out in Step 6."
                />
                <div className="grid gap-6 md:grid-cols-3">
                  {previewCards.map(({ icon: Icon, title, text, glow }) => (
                    <GlassCard key={title} glow={glow} interactive className="flex flex-col gap-4">
                      <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-electric-400">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="text-lg font-semibold text-white">{title}</h3>
                      <p className="text-sm leading-relaxed text-muted">{text}</p>
                    </GlassCard>
                  ))}
                </div>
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
