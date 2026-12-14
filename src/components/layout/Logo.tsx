import { cn } from '@/lib/cn'
import { profile } from '@/data/profile'

/** "SP" monogram with optional name. */
export function Logo({ showName = true, className }: { showName?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span className="relative flex size-9 items-center justify-center rounded-xl bg-navy-900 text-sm font-bold">
        <span
          aria-hidden
          className="absolute inset-0 rounded-xl bg-linear-to-br from-electric-400 to-plasma-500 p-px [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
        />
        <span className="text-gradient">{profile.initials}</span>
      </span>
      {showName && <span className="text-sm font-semibold tracking-tight text-white">{profile.name}</span>}
    </span>
  )
}
