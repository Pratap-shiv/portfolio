import { gsap } from 'gsap'

/*
 * GSAP core only: the hero entrance and the 3D tweens need nothing else, so
 * this stays small in the startup bundle. Scroll-linked code imports
 * '@/lib/scrollTrigger' instead, which registers the plugin and ships with
 * the lazily loaded sections.
 */
export { gsap }
