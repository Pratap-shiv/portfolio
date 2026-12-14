import { useCallback, useEffect, useRef, useState } from 'react'

/** Fallback for browsers or contexts without the async Clipboard API. */
function legacyCopy(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  textarea.remove()
  return ok
}

/**
 * Copies text and reports the outcome for a short while.
 * status: 'idle' | 'copied' | 'error'
 */
export function useCopyToClipboard(resetAfter = 2000) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string) => {
      let ok: boolean
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text)
          ok = true
        } else {
          ok = legacyCopy(text)
        }
      } catch {
        ok = legacyCopy(text)
      }
      setStatus(ok ? 'copied' : 'error')
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setStatus('idle'), resetAfter)
    },
    [resetAfter],
  )

  return { status, copy }
}
