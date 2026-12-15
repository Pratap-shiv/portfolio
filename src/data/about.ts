import { Briefcase, Server, TrendingUp, Users } from 'lucide-react'
import type { StatHighlight } from '@/types'

// Source: public/resume.pdf (Dec 2026). Keep every claim here traceable to the résumé.

export const aboutIntro: string[] = [
  "I am Shiv Pratap, a backend software engineer with 4+ years building production Java / Spring Boot systems for government clients, including CONCOR, one of India's largest rail-freight operators.",
  'I built and owned the backend of MI-Census, a government census platform serving 50,000+ users, and was promoted from Junior to Software Engineer in 19 months.',
  'My strengths are REST API design, Hibernate/JPA, SQL performance tuning and security hardening, and I have owned delivery end to end, through production deployment and zero-downtime go-live.',
  "I'm currently building SmartDesk, an open-source Spring Boot project with Docker Compose, PostgreSQL, Redis caching and rate limiting.",
]

export const aboutHighlights: StatHighlight[] = [
  {
    icon: Briefcase,
    value: '4+',
    label: 'Years experience',
    description: 'Building production Java and Spring Boot systems since August 2022.',
    tone: 'blue',
  },
  {
    icon: Users,
    value: '50,000+',
    label: 'Users served by MI-Census',
    description: 'The census platform whose backend and REST APIs I built.',
    tone: 'purple',
  },
  {
    icon: Server,
    value: 'Owned',
    label: 'MI-Census backend',
    description: 'Designed and built the backend and REST APIs, replacing paper-based census collection.',
    tone: 'blue',
  },
  {
    icon: TrendingUp,
    value: '19 mo',
    label: 'Promoted to Software Engineer',
    description: 'From Junior Software Engineer to Software Engineer at Velocis System.',
    tone: 'purple',
  },
]
