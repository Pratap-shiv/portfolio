import { ArrowUp } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { scrollToId } from '@/lib/scroll'
import { HOME_ID, navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { SocialIcon } from '@/components/icons/BrandIcons'
import { Container } from './Container'
import { Logo } from './Logo'

export function Footer() {
  const lenis = useLenis()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      {/* glowing hairline */}
      <div aria-hidden className="absolute inset-x-0 -top-px mx-auto h-px max-w-3xl bg-linear-to-r from-transparent via-electric-400/50 to-transparent" />

      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted">
              {profile.role} with {profile.yearsOfExperience}+ years of experience building production-grade enterprise applications.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(item.id, lenis)
                    }}
                    className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-2">
            {profile.socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  {...(social.platform !== 'email' && { target: '_blank', rel: 'noreferrer' })}
                  className="glass flex size-11 items-center justify-center rounded-full text-muted transition-[color,border-color] duration-200 hover:border-electric-400/40 hover:text-white"
                >
                  <SocialIcon platform={social.platform} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/5 pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => scrollToId(HOME_ID, lenis)}
            className="group flex min-h-11 items-center gap-2 rounded-full text-muted transition-colors hover:text-white"
          >
            Back to top
            <span className="glass flex size-9 items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
              <ArrowUp className="size-3.5" />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  )
}
