import { useEffect, useRef, type ReactNode } from 'react'
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react'
import { useReducedMotion } from 'framer-motion'
import 'lenis/dist/lenis.css'
import { gsap } from '@/lib/gsap'
import { scrollToId } from '@/lib/scroll'

/**
 * Keeps GSAP ScrollTrigger in step with Lenis' smoothed scroll position.
 * ScrollTrigger is loaded on demand (it ships with the sections), so it is
 * not part of the startup bundle.
 */
function ScrollTriggerSync() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return
    let off: (() => void) | undefined
    let cancelled = false
    void import('@/lib/scrollTrigger').then(({ ScrollTrigger }) => {
      if (!cancelled) off = lenis.on('scroll', ScrollTrigger.update)
    })
    return () => {
      cancelled = true
      off?.()
    }
  }, [lenis])

  return null
}

/**
 * Routes every in-page link (<a href="#id">) through scrollToId, so all
 * anchors scroll the same way and respect the navbar gap. Links whose
 * click handler already called preventDefault (navbar, footer) are skipped.
 */
function AnchorLinks() {
  const lenis = useLenis()

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      const id = link?.getAttribute('href')?.slice(1)
      if (!id || !document.getElementById(id)) return
      e.preventDefault()
      scrollToId(id, lenis)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lenis])

  return null
}

/**
 * Lenis smooth scrolling driven by GSAP's ticker, so scroll-linked
 * animations and the scroll position update on the same frame.
 * Disabled entirely for users who prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    if (reduceMotion) return
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(update)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [reduceMotion])

  if (reduceMotion) {
    return (
      <>
        <AnchorLinks />
        {children}
      </>
    )
  }

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1 }}>
      <ScrollTriggerSync />
      <AnchorLinks />
      {children}
    </ReactLenis>
  )
}
