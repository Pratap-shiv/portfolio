import type { NavItem } from '@/types'

/** Id of the top-of-page (hero) section; the logo and "back to top" scroll here. */
export const HOME_ID = 'home'

/** Primary navigation. Order here = order in the navbar and footer. */
export const navItems: NavItem[] = [
  { id: HOME_ID, label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
