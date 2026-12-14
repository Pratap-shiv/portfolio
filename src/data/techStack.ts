import type { ComponentType, SVGProps } from 'react'
import { Container, Database, Layers, Leaf, Zap } from 'lucide-react'
import { JavaMark } from '@/components/icons/JavaMark'

/** Any SVG icon component: Lucide icons or our own marks. */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

export type Tech = {
  name: string
  icon: IconComponent
  /** Accent used for the icon and glow */
  tone: 'blue' | 'purple'
}

/** Technology pills shown under the hero introduction. */
export const heroHighlights: Tech[] = [
  { name: 'Java', icon: JavaMark, tone: 'blue' },
  { name: 'Spring Boot', icon: Leaf, tone: 'purple' },
  { name: 'Microservices', icon: Layers, tone: 'blue' },
  { name: 'Redis', icon: Zap, tone: 'purple' },
  { name: 'Docker', icon: Container, tone: 'blue' },
]

/** Cards orbiting the 3D sphere in the hero. */
export const orbitingTech: Tech[] = [
  { name: 'Java', icon: JavaMark, tone: 'blue' },
  { name: 'Spring Boot', icon: Leaf, tone: 'purple' },
  { name: 'MySQL', icon: Database, tone: 'blue' },
  { name: 'Redis', icon: Zap, tone: 'purple' },
  { name: 'Docker', icon: Container, tone: 'blue' },
]
