import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type SectionHeadingProps = {
  /** Small label above the title, e.g. "02 — Experience" */
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  /** Heading level; sections use h2 by default. */
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

/** Standard eyebrow + title + description block used at the top of each section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', centered && 'mx-auto items-center text-center', className)}>
      {eyebrow && (
        <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-electric-400">
          <span aria-hidden className="h-px w-8 bg-linear-to-r from-electric-400 to-transparent" />
          {eyebrow}
        </p>
      )}
      <Heading className="text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </Heading>
      {description && <p className="text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </div>
  )
}
