import { Briefcase, TrendingUp, UserRoundCheck, Users } from 'lucide-react'
import type { StatHighlight } from '@/types'

// Source: public/resume.pdf. Keep every claim here traceable to the résumé.

export const aboutIntro: string[] = [
  'I am Shiv Pratap, a Java Full Stack Engineer with 4+ years of experience building production-grade enterprise applications.',
  'I specialize in Java, Spring Boot, REST APIs, microservices, database optimization and secure backend development.',
  "I have worked on government and enterprise platforms, including MI-Census and CONCOR's Integrated Terminal Management System.",
  'I enjoy designing reliable backend systems, solving performance problems and taking ownership of applications from architecture to production deployment.',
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
    value: '1000s',
    label: 'Field users supported',
    description: 'MI-Census handles thousands of field users entering data concurrently.',
    tone: 'purple',
  },
  {
    icon: UserRoundCheck,
    value: 'Sole',
    label: 'Backend engineer on MI-Census',
    description: 'Designed and built the full system, replacing paper-based census collection.',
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
