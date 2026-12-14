import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

type Size = 'narrow' | 'default' | 'wide'

export type ContainerProps = ComponentPropsWithRef<'div'> & { size?: Size }

const sizes: Record<Size, string> = {
  narrow: 'max-w-3xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
}

/** Centres content with consistent max width and side padding. */
export function Container({ size = 'default', className, ...rest }: ContainerProps) {
  return <div className={cn('mx-auto w-full px-5 sm:px-6 lg:px-8', sizes[size], className)} {...rest} />
}
