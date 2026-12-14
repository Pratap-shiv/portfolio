import type { ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'
import { Container, type ContainerProps } from './Container'

export type SectionProps = ComponentPropsWithRef<'section'> & {
  /** Anchor id; must match an entry in data/navigation.ts to appear in the navbar. */
  id: string
  size?: ContainerProps['size']
  containerClassName?: string
}

/**
 * Page section: anchor target, vertical rhythm and a centred container.
 * scroll-mt-22 (88px) keeps the heading clear of the fixed navbar when jumped to.
 */
export function Section({ id, size, className, containerClassName, children, ...rest }: SectionProps) {
  return (
    <section id={id} className={cn('relative scroll-mt-22 py-24 md:py-32', className)} {...rest}>
      <Container size={size} className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}
