import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { FileText, Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { scrollToId } from '@/lib/scroll'
import { HOME_ID, navItems, navAliases } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolled } from '@/hooks/useScrolled'
import { Button } from '@/components/ui'
import { Container } from './Container'
import { Logo } from './Logo'

// Also watch sections without a link (Education) so their parent link stays active
const sectionIds = [...navItems.map((item) => item.id), ...Object.keys(navAliases)]

export function Navbar() {
  const scrolled = useScrolled(16)
  const visible = useActiveSection(sectionIds)
  const active = visible ? (navAliases[visible] ?? visible) : null
  const lenis = useLenis()
  const [menuOpen, setMenuOpen] = useState(false)

  // While the mobile menu is open: freeze page scroll, close on Escape.
  useEffect(() => {
    if (!menuOpen) return
    // Lenis locks scrolling itself; without it (reduced motion) lock the body.
    if (lenis) lenis.stop()
    else document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      if (lenis) lenis.start()
      else document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen, lenis])

  // Close the mobile menu if the window grows to desktop width (lg).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setMenuOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    if (!menuOpen) return scrollToId(id, lenis)
    // Close the menu first, then scroll once its scroll lock has been released.
    setMenuOpen(false)
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id, lenis)))
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ease-out-expo',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <Container>
        <nav
          aria-label="Primary"
          className={cn(
            'flex h-14 items-center justify-between rounded-full border pr-2 pl-3',
            'transition-[background-color,border-color,box-shadow] duration-300',
            scrolled || menuOpen ? 'glass-strong' : 'border-transparent',
          )}
        >
          <a href={`#${HOME_ID}`} onClick={(e) => goTo(e, HOME_ID)} aria-label={`${profile.name}, back to top`} className="rounded-xl">
            {/* Name hidden only at lg, where all seven links need the room */}
            <Logo showName={false} className="sm:hidden lg:flex xl:hidden" />
            <Logo className="hidden sm:flex lg:hidden xl:flex" />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => goTo(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative block rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 xl:px-4',
                      isActive ? 'text-white' : 'text-muted hover:text-ink',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              size="sm"
              variant="outline"
              leftIcon={<FileText />}
              className="hidden sm:inline-flex"
            >
              Download Resume
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-white/5 lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-navy-950/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              className="glass-strong absolute inset-x-5 top-full mt-1 origin-top rounded-3xl p-3 sm:inset-x-6 lg:hidden"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i + 0.05, duration: 0.2 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => goTo(e, item.id)}
                      aria-current={active === item.id ? 'location' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors',
                        active === item.id ? 'bg-white/[0.06] text-white' : 'text-muted hover:bg-white/[0.04] hover:text-ink',
                      )}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 border-t border-white/5 p-2 pt-3">
                <Button href={profile.resumeUrl} download={profile.resumeFileName} leftIcon={<FileText />} className="w-full">
                  Download Resume
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
