import { ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type Props = {
  /**
   * main: between stages (vertical on small screens, horizontal from lg).
   * branch: to a side component (horizontal on small screens, vertical from lg).
   */
  axis: 'main' | 'branch'
  label?: string
  /** Both ends belong to the selected highlight */
  active?: boolean
}

/** Line with a travelling pulse and an arrowhead, joining two nodes. */
export function FlowConnector({ axis, label, active = false }: Props) {
  const main = axis === 'main'
  // "v" = vertical layout classes, "h" = horizontal; swap at lg depending on axis.
  const vertical = main ? '' : 'lg:'
  const horizontal = main ? 'lg:' : ''
  const hide = (prefix: string) => (prefix ? 'hidden lg:block' : 'lg:hidden')

  return (
    <div
      aria-hidden
      className={cn(
        'relative flex shrink-0 items-center justify-center',
        main ? 'h-12 flex-col lg:h-36 lg:min-w-16 lg:flex-1 lg:flex-row lg:px-1.5' : 'w-10 flex-row lg:h-12 lg:w-auto lg:flex-col',
      )}
    >
      <span
        className={cn(
          'relative overflow-hidden rounded-full transition-colors duration-300',
          active ? 'bg-electric-400/70' : 'bg-white/15',
          main ? 'h-full w-px lg:h-px lg:w-full' : 'h-px w-full lg:h-full lg:w-px',
        )}
      >
        {/* vertical pulse */}
        <span className={cn('absolute inset-0 animate-flow-y bg-linear-to-b from-transparent via-electric-300 to-transparent', hide(vertical))} />
        {/* horizontal pulse */}
        <span className={cn('absolute inset-0 animate-flow-x bg-linear-to-r from-transparent via-electric-300 to-transparent', hide(horizontal))} />
      </span>

      <ChevronDown className={cn('-mt-1.5 size-3.5 shrink-0', active ? 'text-electric-300' : 'text-white/30', hide(vertical))} />
      <ChevronRight className={cn('-ml-1.5 size-3.5 shrink-0', active ? 'text-electric-300' : 'text-white/30', hide(horizontal))} />

      {label && (
        <span
          className={cn(
            'absolute font-mono text-[10px] tracking-wide whitespace-nowrap uppercase',
            active ? 'text-electric-300' : 'text-subtle',
            main
              ? 'top-1/2 left-1/2 ml-3 -translate-y-1/2 lg:top-1/2 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:-translate-y-[calc(100%+6px)]'
              : 'bottom-1/2 left-1/2 mb-1.5 -translate-x-1/2 lg:bottom-auto lg:top-1/2 lg:mb-0 lg:ml-3 lg:translate-x-0 lg:-translate-y-1/2',
          )}
        >
          {label}
        </span>
      )}
    </div>
  )
}
