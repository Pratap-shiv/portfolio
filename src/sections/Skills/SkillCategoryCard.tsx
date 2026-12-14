import { cn } from '@/lib/cn'
import { GlassCard } from '@/components/ui'
import type { SkillCategory } from '@/types'

type Props = {
  category: SkillCategory
  /** Single-category view: skills laid out as a roomier grid. */
  expanded?: boolean
}

export function SkillCategoryCard({ category, expanded = false }: Props) {
  const { icon: Icon, name, skills, tone } = category
  const blue = tone === 'blue'

  return (
    <GlassCard glow={tone} interactive className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-xl border',
            blue ? 'border-electric-400/20 bg-electric-500/10 text-electric-300' : 'border-plasma-400/20 bg-plasma-500/10 text-plasma-300',
          )}
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <span className="ml-auto font-mono text-xs text-subtle">
          {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
        </span>
      </div>

      <ul className={cn(expanded ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4' : 'flex flex-wrap gap-2')}>
        {skills.map((skill) => (
          <li key={skill}>
            <span
              className={cn(
                'flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] text-ink',
                'transition-[border-color,background-color,transform] duration-200 ease-out hover:-translate-y-0.5',
                blue ? 'hover:border-electric-400/40 hover:bg-electric-500/10' : 'hover:border-plasma-400/40 hover:bg-plasma-500/10',
                expanded ? 'px-4 py-3 text-sm sm:text-base' : 'px-3 py-1.5 text-sm',
              )}
            >
              <span aria-hidden className={cn('size-1.5 shrink-0 rounded-full', blue ? 'bg-electric-400' : 'bg-plasma-400')} />
              {skill}
            </span>
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}
