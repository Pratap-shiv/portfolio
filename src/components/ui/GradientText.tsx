import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

export type GradientTextProps = ComponentPropsWithRef<'span'> & {
  /** `primary` = blue → purple, `plasma` = purple → blue */
  variant?: 'primary' | 'plasma'
}

/** Inline gradient-filled text, for highlighting words in headings. */
export function GradientText({ variant = 'primary', className, ...rest }: GradientTextProps) {
  return (
    <span
      className={cn(variant === 'primary' ? 'text-gradient' : 'text-gradient-plasma', className)}
      {...rest}
    />
  )
}
