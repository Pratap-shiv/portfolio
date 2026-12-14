import type { ComponentType, SVGProps } from 'react'

/** Any SVG icon component: Lucide icons or our own marks. */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

export type Tone = 'blue' | 'purple'

export type NavItem = {
  /** Matches the id of the target <section> */
  id: string
  label: string
}

export type SocialPlatform = 'github' | 'linkedin' | 'email'

export type SocialLink = {
  platform: SocialPlatform
  label: string
  href: string
}

/* ---------- About ---------- */

export type StatHighlight = {
  icon: IconComponent
  /** Short, prominent value, e.g. "4+" */
  value: string
  label: string
  description: string
  tone: Tone
}

/* ---------- Skills ---------- */

export type SkillCategory = {
  id: string
  name: string
  icon: IconComponent
  tone: Tone
  skills: string[]
}

/* ---------- Architecture ---------- */

export type ArchNode = {
  id: string
  label: string
  /** One-line description under the label */
  detail?: string
  icon: IconComponent
}

export type ArchStage = {
  node: ArchNode
  /** Label on the connector leading to the next stage */
  linkLabel?: string
  /** A side component hanging off this node (e.g. a cache) */
  branch?: { node: ArchNode; linkLabel?: string }
}

export type ArchHighlight = {
  id: string
  label: string
  detail: string
  /** Ids of the nodes this highlight lives in */
  nodes: string[]
}

export type ArchitectureCase = {
  id: string
  name: string
  /** What the system is, in a few words */
  context: string
  role: string
  period: string
  organisation: string
  status: { label: string; kind: 'production' | 'development' }
  summary: string
  flow: ArchStage[]
  /** Built and running today */
  highlights: ArchHighlight[]
  outcomes: string[]
  /** Planned, not built yet */
  roadmap?: string[]
  link?: { label: string; href: string }
}
