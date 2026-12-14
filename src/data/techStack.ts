import type { LucideIcon } from 'lucide-react'
import { Coffee, Container, Database, Layers, Leaf, Zap } from 'lucide-react'

export type Tech = {
  name: string
  icon: LucideIcon
  /** Accent used for the icon and glow */
  tone: 'blue' | 'purple'
}

/** Technology pills shown under the hero introduction. */
export const heroHighlights: Tech[] = [
  { name: 'Java', icon: Coffee, tone: 'blue' },
  { name: 'Spring Boot', icon: Leaf, tone: 'purple' },
  { name: 'Microservices', icon: Layers, tone: 'blue' },
  { name: 'Redis', icon: Zap, tone: 'purple' },
  { name: 'Docker', icon: Container, tone: 'blue' },
]

/** Cards orbiting the 3D sphere in the hero. */
export const orbitingTech: Tech[] = [
  { name: 'Java', icon: Coffee, tone: 'blue' },
  { name: 'Spring Boot', icon: Leaf, tone: 'purple' },
  { name: 'MySQL', icon: Database, tone: 'blue' },
  { name: 'Redis', icon: Zap, tone: 'purple' },
  { name: 'Docker', icon: Container, tone: 'blue' },
]
