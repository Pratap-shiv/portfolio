import { Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type LazyExoticComponent, type Ref } from 'react'
import { markSectionReady, registerSection, useAllSectionsRequested } from '@/lib/sectionLoader'
import { Section } from './Section'

type Props = {
  /** Section anchor id; the placeholder carries it so navigation and the navbar work before loading. */
  id: string
  label: string
  component: LazyExoticComponent<ComponentType>
}

/** Start mounting a section this far before it scrolls into view. */
const MOUNT_MARGIN = '800px 0px'

/**
 * Renders a lightweight placeholder until the section is near the viewport
 * (or every section is requested), then loads and renders the real section.
 */
export function LazySection({ id, label, component: Component }: Props) {
  const allRequested = useAllSectionsRequested()
  const [near, setNear] = useState(false)
  const placeholder = useRef<HTMLElement>(null)
  const mounted = near || allRequested

  // Registered before paint, so whenSectionsReady() never resolves early.
  useLayoutEffect(() => {
    registerSection(id)
  }, [id])

  useEffect(() => {
    const el = placeholder.current
    if (mounted || !el) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: MOUNT_MARGIN })
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted])

  const fallback = <SectionPlaceholder id={id} label={label} ref={placeholder} />
  if (!mounted) return fallback

  return (
    <Suspense fallback={fallback}>
      <Component />
      <Ready id={id} />
    </Suspense>
  )
}

let refreshTimer = 0

/** Section heights changed: re-measure scroll-linked animations once things settle. */
function scheduleScrollRefresh() {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    void import('@/lib/scrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh())
  }, 150)
}

/** Rendered inside the Suspense boundary: its effect runs only once the real section has rendered. */
function Ready({ id }: { id: string }) {
  useEffect(() => {
    markSectionReady(id)
    scheduleScrollRefresh()
  }, [id])
  return null
}

type PlaceholderProps = { id: string; label: string; ref?: Ref<HTMLElement> }

/**
 * Skeleton in the shape of a section heading and content, with a soft shimmer
 * (stopped by the global reduced-motion rule). Reserves height so the page
 * does not collapse while sections load.
 */
function SectionPlaceholder({ id, label, ref }: PlaceholderProps) {
  return (
    <Section id={id} ref={ref} aria-busy="true" className="min-h-svh">
      <span className="sr-only">Loading {label}…</span>
      <div aria-hidden className="flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <span className="skeleton h-3 w-32 rounded-full" />
          <span className="skeleton h-12 w-full max-w-md rounded-2xl" />
          <span className="skeleton h-4 w-full max-w-xl rounded-full" />
          <span className="skeleton h-4 w-2/3 max-w-lg rounded-full" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <span className="skeleton h-56 rounded-3xl" />
          <span className="skeleton hidden h-56 rounded-3xl md:block" />
          <span className="skeleton hidden h-56 rounded-3xl lg:block" />
        </div>
      </div>
    </Section>
  )
}
