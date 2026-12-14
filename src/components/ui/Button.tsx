import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

type BaseProps = {
  variant?: Variant
  size?: Size
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  className?: string
  children: ReactNode
}

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithRef<'button'>, keyof BaseProps> & { href?: undefined }

type ButtonAsLink = BaseProps &
  Omit<ComponentPropsWithRef<'a'>, keyof BaseProps> & { href: string }

export type ButtonProps = ButtonAsButton | ButtonAsLink

const base =
  'group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-medium ' +
  'transition-[transform,box-shadow,background-color,border-color,color,filter] duration-200 ease-out ' +
  'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary:
    'bg-linear-to-r from-electric-500 to-plasma-500 text-white shadow-glow-blue ' +
    'hover:brightness-110 hover:shadow-glow-purple',
  outline:
    'glass text-ink hover:border-electric-400/50 hover:bg-white/[0.07] hover:text-white',
  ghost: 'text-muted hover:bg-white/5 hover:text-ink',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base',
}

/** Button that renders an <a> when given `href`, otherwise a <button>. */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    className,
    children,
    ...rest
  } = props

  const classes = cn(base, variants[variant], sizes[size], className)
  const content = (
    <>
      {leftIcon && <span className="-ml-0.5 shrink-0 [&>svg]:size-4">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && (
        <span className="-mr-0.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 [&>svg]:size-4">
          {rightIcon}
        </span>
      )}
    </>
  )

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as ComponentPropsWithRef<'a'>)}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...(rest as ComponentPropsWithRef<'button'>)}>
      {content}
    </button>
  )
}
