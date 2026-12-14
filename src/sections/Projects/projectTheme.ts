import type { CSSProperties } from 'react'
import type { ProjectAccent } from '@/types'

type Theme = {
  /** Text colour for small accents (eyebrow, icons) */
  text: string
  /** Dot / bullet colour */
  dot: string
  /** Gradient used for the top edge line and the name highlight */
  line: string
  /** Hover border + glow for the card */
  hover: string
  /** Tag (chip) colours */
  tag: string
  /** Icon tile */
  tile: string
  /** Large soft glow behind the art */
  glow: string
  /** Pointer spotlight colour (rgba) */
  spotlight: string
  /** Background pattern: grid for MI-Census, freight stripes for ITMS, dots for SmartDesk */
  pattern: CSSProperties
}

export const projectThemes: Record<ProjectAccent, Theme> = {
  blue: {
    text: 'text-electric-300',
    dot: 'bg-electric-400',
    line: 'from-electric-400 via-electric-300 to-transparent',
    hover: 'hover:border-electric-400/40 hover:shadow-glow-blue',
    tag: 'border-electric-400/20 bg-electric-500/10 text-electric-300',
    tile: 'border-electric-400/30 bg-electric-500/15 text-electric-300 shadow-glow-blue',
    glow: 'bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.38),transparent_62%)]',
    spotlight: 'rgba(56, 189, 248, 0.10)',
    pattern: {
      backgroundImage:
        'linear-gradient(rgba(56,189,248,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.13) 1px, transparent 1px)',
      backgroundSize: '28px 28px',
    },
  },
  purple: {
    text: 'text-plasma-300',
    dot: 'bg-plasma-400',
    line: 'from-plasma-400 via-plasma-300 to-transparent',
    hover: 'hover:border-plasma-400/40 hover:shadow-glow-purple',
    tag: 'border-plasma-400/20 bg-plasma-500/10 text-plasma-300',
    tile: 'border-plasma-400/30 bg-plasma-500/15 text-plasma-300 shadow-glow-purple',
    glow: 'bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.38),transparent_62%)]',
    spotlight: 'rgba(167, 139, 250, 0.10)',
    pattern: {
      backgroundImage: 'repeating-linear-gradient(135deg, rgba(167,139,250,0.14) 0 2px, transparent 2px 16px)',
    },
  },
  aurora: {
    text: 'text-electric-300',
    dot: 'bg-linear-to-r from-electric-400 to-plasma-400',
    line: 'from-electric-400 via-plasma-400 to-transparent',
    hover: 'hover:border-plasma-400/40 hover:shadow-glow-purple',
    tag: 'border-white/10 bg-linear-to-r from-electric-500/10 to-plasma-500/10 text-ink',
    tile: 'border-plasma-400/30 bg-linear-to-br from-electric-500/20 to-plasma-500/20 text-white shadow-glow-purple',
    glow: 'bg-[radial-gradient(circle_at_35%_40%,rgba(59,130,246,0.32),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(139,92,246,0.32),transparent_55%)]',
    spotlight: 'rgba(139, 92, 246, 0.10)',
    pattern: {
      backgroundImage: 'radial-gradient(rgba(148,163,184,0.28) 1px, transparent 1.5px)',
      backgroundSize: '18px 18px',
    },
  },
}
