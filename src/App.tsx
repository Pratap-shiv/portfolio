import { ArrowRight, Download, Server, Layers, Cloud } from 'lucide-react'
import { Badge, Button, GlassCard, GradientText, SectionHeading } from '@/components/ui'

/**
 * TEMPORARY: design-system preview.
 * Replaced by the real layout and sections in Step 3.
 */
const cards = [
  { icon: Server, title: 'Backend', text: 'Java, Spring Boot, microservices and REST APIs built for scale.', glow: 'blue' as const },
  { icon: Layers, title: 'Frontend', text: 'React and TypeScript interfaces that stay fast and maintainable.', glow: 'purple' as const },
  { icon: Cloud, title: 'Cloud', text: 'Containerised deployments, CI/CD pipelines and observability.', glow: 'blue' as const },
]

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-aurora">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24">
        <header className="flex flex-col items-start gap-6">
          <Badge tone="blue" dot>Available for new opportunities</Badge>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Shiv Pratap. <br />
            <GradientText>Java Full Stack Engineer.</GradientText>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            4+ years building scalable enterprise applications with Java, Spring Boot and React.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" rightIcon={<ArrowRight />}>View projects</Button>
            <Button size="lg" variant="outline" leftIcon={<Download />}>Download résumé</Button>
            <Button size="lg" variant="ghost">Contact</Button>
          </div>
        </header>

        <section className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="01 — Expertise"
            title={<>Engineering across the <GradientText variant="plasma">full stack</GradientText></>}
            description="Design-system preview: section heading, glass cards with glow, and badges."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {cards.map(({ icon: Icon, title, text, glow }) => (
              <GlassCard key={title} glow={glow} interactive className="flex flex-col gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-electric-400">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">{text}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <Badge tone="blue">Java</Badge>
                  <Badge tone="purple">Spring</Badge>
                  <Badge>Docker</Badge>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
