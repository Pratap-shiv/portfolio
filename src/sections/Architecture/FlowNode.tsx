import { cn } from '@/lib/cn'
import type { ArchNode } from '@/types'

export type NodeState = 'idle' | 'active' | 'dim'

/** One component in an architecture diagram. */
export function FlowNode({ node, state, stacked = false }: { node: ArchNode; state: NodeState; stacked?: boolean }) {
  const { icon: Icon, label, detail } = node
  return (
    <div
      className={cn(
        'glass flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3',
        'lg:h-36 lg:flex-col lg:justify-center lg:gap-2.5 lg:px-3 lg:text-center',
        // Side-by-side with a branch on small screens: icon above text, like desktop
        stacked && 'flex-col justify-center gap-2 px-3 text-center',
        'transition-[opacity,border-color,box-shadow,transform] duration-300 ease-out',
        state === 'active' && 'border-electric-400/60 shadow-glow-blue lg:-translate-y-1',
        state === 'dim' && 'opacity-40',
      )}
    >
      <span
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300',
          state === 'active' ? 'border-electric-400/40 bg-electric-500/20 text-white' : 'border-white/10 bg-white/5 text-electric-300',
        )}
      >
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm leading-snug font-semibold text-white">{label}</span>
        {detail && <span className="mt-0.5 block text-xs leading-snug text-muted">{detail}</span>}
      </span>
    </div>
  )
}
