import { useEffect, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { cn } from '@/lib/cn'

export type ModalProps = {
  open: boolean
  onClose: () => void
  /** Id of the element that names the dialog (usually its heading) */
  labelledBy: string
  children: ReactNode
  /** Classes for the panel */
  className?: string
}

const ease = [0.16, 1, 0.3, 1] as const

/**
 * Accessible modal built on the native <dialog>: showModal() gives a focus
 * trap, an inert background and Escape handling. Framer Motion animates it in
 * and out; page scrolling (Lenis or native) pauses while it is open, and focus
 * returns to the element that opened it.
 */
export function Modal({ open, ...rest }: ModalProps) {
  return <AnimatePresence>{open && <ModalDialog key="modal" {...rest} />}</AnimatePresence>
}

function ModalDialog({ onClose, labelledBy, children, className }: Omit<ModalProps, 'open'>) {
  const ref = useRef<HTMLDialogElement>(null)
  const lenis = useLenis()
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (!dialog.open) dialog.showModal()

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    lenis?.stop()

    // Escape: run our close (with exit animation) instead of the instant native one
    const onCancel = (e: Event) => {
      e.preventDefault()
      onCloseRef.current()
    }
    // Browser closed it anyway (e.g. repeated Escape): keep state in sync.
    // Ignore stale close events from an earlier close() when it has been reopened
    // since (React StrictMode runs this effect twice in development).
    const onNativeClose = () => {
      if (!dialog.open) onCloseRef.current()
    }
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', onNativeClose)

    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', onNativeClose)
      if (dialog.open) dialog.close()
      root.style.overflow = previousOverflow
      lenis?.start()
      opener?.focus({ preventScroll: true })
    }
  }, [lenis])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      data-lenis-prevent
      className={cn(
        'fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain',
        'bg-transparent p-0 text-ink backdrop:bg-transparent',
      )}
    >
      <motion.div
        aria-hidden
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <div
        className="relative flex min-h-full items-start justify-center px-3 py-4 sm:px-6 sm:py-12"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <motion.div
          className={cn('relative w-full', className)}
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.45, ease }}
        >
          {children}
        </motion.div>
      </div>
    </dialog>
  )
}
