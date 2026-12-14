import type { NavItem } from '@/types'

/** Id of the top-of-page section; the logo and "back to top" scroll here. */
export const HOME_ID = 'home'

/** Primary navigation. Order here = order in the navbar. */
export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
