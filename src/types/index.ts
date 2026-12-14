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

/* ---------- Projects ---------- */

/** Visual identity of a project: colour treatment and background pattern. */
export type ProjectAccent = 'blue' | 'purple' | 'aurora'

export type ProjectFeature = {
  label: string
  detail: string
}

export type StackGroup = {
  label: string
  items: string[]
}

export type ProjectLink = {
  label: string
  href: string
  kind: 'github' | 'demo'
}

export type Project = {
  id: string
  name: string
  /** Short category line above the name, e.g. "Flagship · Government platform" */
  category: string
  tagline: string
  role: string
  organisation: string
  period: string
  status: { label: string; kind: 'production' | 'development' }
  /** Shown as the large, full-width card */
  featured?: boolean
  accent: ProjectAccent
  icon: IconComponent
  /** Card copy: one or two sentences */
  summary: string
  /** Three short wins shown on the card */
  cardHighlights: string[]
  /** Technologies shown as tags on the card */
  tags: string[]

  /* Case study */
  overview: string
  challenge: string
  contribution: string[]
  /** Built and running today */
  implementation: ProjectFeature[]
  /** Planned, not built yet */
  roadmap?: string[]
  /** Id of the matching entry in data/architecture.ts */
  architectureId: string
  stack: StackGroup[]
  outcomes: string[]
  links?: ProjectLink[]
  /** Shown when there are no public links */
  linksNote?: string
}

/* ---------- Experience & Education ---------- */

export type Achievement = {
  /** Short, prominent value, e.g. "20%" */
  value: string
  label: string
  tone: Tone
}

export type ExperienceRole = {
  id: string
  title: string
  company: string
  location: string
  /** Display dates, e.g. "Mar 2024 – Present" */
  period: string
  /** Still in this role (shows a live dot) */
  current?: boolean
  project: { name: string; description: string }
  responsibilities: string[]
  /** Résumé-backed results shown as highlight tiles */
  achievements: Achievement[]
  tags: string[]
  tone: Tone
}

export type CareerMilestone = {
  title: string
  detail: string
  from: string
  to: string
  /** Display date, e.g. "Mar 2024" */
  date: string
  dateTime: string
  /** Rendered just after (below) this role in the timeline */
  afterRoleId: string
}

export type EducationEntry = {
  degree: string
  field: string
  institution: string
  location: string
  university: string
  period: string
  gpa: { value: number; scale: number }
}

/* ---------- Contact ---------- */

export type ContactMethod = {
  id: string
  label: string
  /** What is shown, e.g. the address or handle */
  value: string
  description: string
  href: string
  icon: IconComponent
  tone: Tone
  /** Text the link announces, e.g. "Send an email" */
  action: string
  external?: boolean
  /** File name for download links */
  download?: string
  /** Offer a copy-to-clipboard button for `value` */
  copyable?: boolean
}
