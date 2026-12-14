import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { gsap } from '@/lib/gsap'
import { cn } from '@/lib/cn'
import { HOME_ID } from '@/data/navigation'
import { profile } from '@/data/profile'
import { heroHighlights, orbitingTech } from '@/data/techStack'
import { useInView } from '@/hooks/useInView'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { Section } from '@/components/layout'
import { Badge, Button, GradientText } from '@/components/ui'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { SceneFallback } from '@/three/SceneFallback'

// three.js + R3F load in a separate chunk, after the hero text has rendered.
const JavaScene = lazy(() => import('@/three/JavaScene'))

const sceneLabel = `Interactive 3D sphere with orbiting technology cards: ${orbitingTech.map((t) => t.name).join(', ')}`

export function Hero() {
  const root = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const reduced = Boolean(useReducedMotion())
  const compact = !useMediaQuery('(min-width: 768px)')
  const sceneVisible = useInView(scene)

  // Entrance: text lines rise in, tech chips follow, the scene fades up.
  useLayoutEffect(() => {
    if (reduced || !root.current) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out', duration: 1.1 } })
        .from('[data-hero-item]', { y: 28, autoAlpha: 0, stagger: 0.08 })
        .from('[data-hero-chip]', { y: 12, autoAlpha: 0, stagger: 0.05, duration: 0.8 }, '-=0.85')
        .from('[data-hero-scene]', { autoAlpha: 0, scale: 0.94, duration: 1.6 }, 0.15)
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <Section id={HOME_ID} className="flex min-h-svh items-center pt-28 pb-12 md:pt-32 md:pb-20">
      <div ref={root} className="grid items-center gap-6 md:grid-cols-[1.05fr_1fr] md:gap-6 lg:gap-10">
        {/* Text column */}
        <div className="flex flex-col items-start gap-6">
          <Badge data-hero-item tone="blue" dot>
            {profile.role}
          </Badge>

          <h1
            data-hero-item
            className="text-4xl leading-[1.06] font-semibold text-white sm:text-5xl md:text-[2.75rem] lg:text-6xl xl:text-[4.25rem]"
          >
            Building <GradientText>Scalable &amp; Secure</GradientText> Backend Systems.
          </h1>

          <p data-hero-item className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I am {profile.name}, a {profile.role} with {profile.yearsOfExperience}+ years of experience building
            production-grade enterprise applications.
          </p>

          <p data-hero-item className="flex items-center gap-2 text-sm text-muted">
            <MapPin aria-hidden className="size-4 text-electric-400" />
            {profile.location}
          </p>

          <ul aria-label="Core technologies" className="flex flex-wrap gap-2">
            {heroHighlights.map(({ name, icon: Icon, tone }) => (
              <li key={name} data-hero-chip>
                <Badge tone={tone} className="py-1.5">
                  <Icon aria-hidden className="size-3.5" />
                  {name}
                </Badge>
              </li>
            ))}
          </ul>

          <div data-hero-item className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="#projects" size="lg" rightIcon={<ArrowRight />}>
              View Projects
            </Button>
            <Button href="#contact" size="lg" variant="outline" leftIcon={<Mail />}>
              Contact Me
            </Button>
          </div>
        </div>

        {/* 3D column */}
        <div
          ref={scene}
          data-hero-scene
          role="img"
          aria-label={sceneLabel}
          className={cn(
            'relative isolate w-full',
            'h-[360px] sm:h-[440px] md:h-[480px] lg:h-[580px]',
          )}
        >
          {/* CSS glow behind the canvas, visible immediately while the scene loads */}
          <div
            aria-hidden
            className="absolute inset-[18%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.35),rgb(139_92_246/0.18)_45%,transparent_70%)] blur-2xl"
          />
          <ErrorBoundary fallback={<SceneFallback />}>
            <Suspense fallback={null}>
              <JavaScene active={sceneVisible} compact={compact} reduced={reduced} />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </Section>
  )
}
