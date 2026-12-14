import { useEffect, useState } from 'react'

/** How far down the viewport a section's top must pass to count as active. */
const ACTIVE_LINE = 0.4

/**
 * Returns the id of the section the reader is in: the last section whose top
 * has passed 40% of the viewport height. Pass a stable (module-level) array of ids.
 * Works from scroll position, so fast scrolls and anchor jumps never skip a section.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * ACTIVE_LINE
      let current: string | null = null
      let currentTop = -Infinity
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        // Ids are not in page order (aliases are appended), so keep the lowest passed top.
        if (top <= line && top > currentTop) {
          current = id
          currentTop = top
        }
      }
      // Past the end of the last section (e.g. the footer): keep the last one active.
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}
