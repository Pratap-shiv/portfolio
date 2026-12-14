import { useSyncExternalStore } from 'react'

/*
 * Coordinates the lazily mounted page sections (see LazySection).
 *
 * Sections mount when they come near the viewport, or all at once when the
 * browser is idle after the first paint. Anything that needs final layout
 * (navbar links, deep links, scroll restoration) calls whenSectionsReady(),
 * which mounts every section and resolves once all of them have rendered.
 */

let allRequested = false
const pending = new Set<string>()
const listeners = new Set<() => void>()
let waiters: Array<() => void> = []

function emit() {
  listeners.forEach((listener) => listener())
}

function settle() {
  if (!allRequested || pending.size > 0) return
  const ready = waiters
  waiters = []
  // Two frames: let the browser lay out the newly rendered sections first.
  requestAnimationFrame(() => requestAnimationFrame(() => ready.forEach((resolve) => resolve())))
}

/** A section slot exists but has not rendered its real content yet. */
export function registerSection(id: string) {
  pending.add(id)
}

/** A section's real content has rendered. */
export function markSectionReady(id: string) {
  pending.delete(id)
  settle()
}

/** Ask every section to mount now (idempotent). */
export function requestAllSections() {
  if (allRequested) return
  allRequested = true
  emit()
  settle()
}

/** True once every section has rendered its real content. */
export function sectionsReady() {
  return allRequested && pending.size === 0
}

/** Mounts every section and resolves when all of them have rendered and been laid out. */
export function whenSectionsReady(): Promise<void> {
  if (sectionsReady()) return Promise.resolve()
  const promise = new Promise<void>((resolve) => waiters.push(resolve))
  requestAllSections()
  return promise
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** React hook: true once all sections have been asked to mount. */
export function useAllSectionsRequested() {
  return useSyncExternalStore(subscribe, () => allRequested)
}
