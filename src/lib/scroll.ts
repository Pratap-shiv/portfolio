import type Lenis from 'lenis'

/**
 * Scroll to a section by id. Uses Lenis when it is running,
 * otherwise falls back to native scrolling (e.g. reduced motion).
 *
 * The gap left for the fixed navbar comes from the section's CSS
 * `scroll-margin-top` (see Section.tsx); both Lenis and native scrolling honour it.
 */
export function scrollToId(id: string, lenis?: Lenis) {
  const target = document.getElementById(id)
  if (!target) return

  if (lenis) {
    lenis.start()
    lenis.scrollTo(target)
  } else {
    target.scrollIntoView({ block: 'start' })
  }
  // Move keyboard focus for focusable targets (e.g. the skip link to <main tabIndex={-1}>).
  if (target.hasAttribute('tabindex')) target.focus({ preventScroll: true })
  history.replaceState(null, '', `#${id}`)
}
