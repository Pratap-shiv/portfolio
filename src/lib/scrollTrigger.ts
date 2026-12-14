import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { gsap } from './gsap'

// Registered once, in the chunk of the first section that needs it.
gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
