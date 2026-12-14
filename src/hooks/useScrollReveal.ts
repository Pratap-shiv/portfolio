import { useLayoutEffect, type RefObject } from 'react'
import { useReducedMotion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Reveals every `[data-reveal]` element inside `scope` as it scrolls into
 * view (fade + rise, staggered per batch). Runs once per element.
 * Does nothing for users who prefer reduced motion: content is shown as is.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = scope.current
    if (!root || reduced) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', root)
      gsap.set(items, { autoAlpha: 0, y: 28 })
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      })
    }, root)

    return () => ctx.revert()
  }, [scope, reduced])
}
