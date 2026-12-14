import { useEffect } from 'react'
import { requestAllSections, whenSectionsReady } from '@/lib/sectionLoader'

const SCROLL_KEY = 'portfolio:scroll-y'

/**
 * Page-level scroll setup for lazily loaded sections:
 * - mounts every remaining section once the browser is idle after load;
 * - deep links (#projects) and reloads land on the right spot once the
 *   sections above have rendered (the browser's own restoration would run
 *   too early, against placeholder heights).
 */
export function usePageScrollSetup() {
  // Idle mount of every section, off the critical path.
  useEffect(() => {
    let idle: number = 0
    const schedule = () => {
      // Safari has no requestIdleCallback
      idle = typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(requestAllSections, { timeout: 3000 })
        : setTimeout(requestAllSections, 1500)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    return () => {
      window.removeEventListener('load', schedule)
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle)
      clearTimeout(idle)
    }
  }, [])

  // Deep link or scroll restoration.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const id = decodeURIComponent(window.location.hash.slice(1))
    const saved = Number(sessionStorage.getItem(SCROLL_KEY) ?? 0)
    sessionStorage.removeItem(SCROLL_KEY)

    let cancelled = false
    if (id || saved > 0) {
      void whenSectionsReady().then(() => {
        if (cancelled) return
        const target = id ? document.getElementById(id) : null
        // Native, instant jump on load; Lenis follows the native scroll position.
        if (target) target.scrollIntoView({ block: 'start' })
        else if (saved > 0) window.scrollTo(0, saved)
      })
    }

    const save = () => sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)))
    window.addEventListener('pagehide', save)
    return () => {
      cancelled = true
      window.removeEventListener('pagehide', save)
    }
  }, [])
}
