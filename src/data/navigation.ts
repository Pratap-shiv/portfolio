import type { NavItem } from '@/types'

/** Id of the top-of-page (hero) section; the logo and "back to top" scroll here. */
export const HOME_ID = 'home'

/** Primary navigation. Order here = order in the navbar, footer and page. */
export const navItems: NavItem[] = [
  { id: HOME_ID, label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/** Content sections (everything after the hero), in page order. */
export const contentSections = navItems.filter((item) => item.id !== HOME_ID)

/**
 * Every section after the hero, in page order. Education follows Experience
 * on the page but has no navbar link (it belongs to the career story).
 */
export const pageSections: NavItem[] = contentSections.flatMap((item) =>
  item.id === 'experience' ? [item, { id: 'education', label: 'Education' }] : [item],
)

/** Sections without their own navbar link, and the link that stays active while they are on screen. */
export const navAliases: Record<string, string> = { education: 'experience' }

/** Numbered section label, e.g. "01 — About", derived from page order. */
export function sectionEyebrow(id: string) {
  const index = pageSections.findIndex((item) => item.id === id)
  const label = pageSections[index]?.label ?? id
  return `${String(index + 1).padStart(2, '0')} — ${label}`
}
