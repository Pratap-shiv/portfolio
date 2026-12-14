import { cn } from '@/lib/cn'
import { SocialIcon } from '@/components/icons/BrandIcons'
import type { SocialLink } from '@/types'

type Props = {
  links: SocialLink[]
  /** Accessible name for the list */
  label?: string
  className?: string
}

/** Row of round icon links with visible-on-hover labels. */
export function SocialLinks({ links, label = 'Social links', className }: Props) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap items-center gap-3', className)}>
      {links.map((link) => {
        const external = link.platform !== 'email'
        return (
          <li key={link.platform}>
            <a
              href={link.href}
              {...(external && { target: '_blank', rel: 'noreferrer' })}
              className={cn(
                'group glass relative flex size-12 items-center justify-center rounded-full text-muted',
                'transition-[color,border-color,box-shadow,transform] duration-300 ease-out-expo',
                'hover:-translate-y-0.5 hover:border-electric-400/40 hover:text-white hover:shadow-glow-blue',
              )}
            >
              <SocialIcon platform={link.platform} className="size-5" />
              <span className="sr-only">
                {link.label}
                {external && ' (opens in a new tab)'}
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border border-white/10 bg-navy-800 px-2 py-1 text-xs whitespace-nowrap text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {link.label}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
