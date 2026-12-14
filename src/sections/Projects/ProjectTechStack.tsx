import { cn } from '@/lib/cn'
import type { ProjectAccent, StackGroup } from '@/types'
import { projectThemes } from './projectTheme'

type Props = {
  accent: ProjectAccent
  className?: string
} & (
  | { /** Flat tag list for cards */ tags: string[]; groups?: never }
  | { /** Grouped list for the case study */ groups: StackGroup[]; tags?: never }
)

/** Project-coloured technology tags, flat (cards) or grouped (case study). */
export function ProjectTechStack({ accent, className, tags, groups }: Props) {
  const theme = projectThemes[accent]
  const tag = (item: string) => (
    <li key={item} className={cn('rounded-full border px-3 py-1 text-xs font-medium', theme.tag)}>
      {item}
    </li>
  )

  if (tags) {
    return (
      <ul aria-label="Technologies" className={cn('flex flex-wrap gap-2', className)}>
        {tags.map(tag)}
      </ul>
    )
  }

  return (
    <dl className={cn('grid gap-4 sm:grid-cols-2', className)}>
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-2">
          <dt className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">{group.label}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">{group.items.map(tag)}</ul>
          </dd>
        </div>
      ))}
    </dl>
  )
}
