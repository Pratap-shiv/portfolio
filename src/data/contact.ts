import { FileText, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons'
import type { ContactMethod } from '@/types'
import { profile } from './profile'

// Every address and URL comes from profile.ts (sourced from public/resume.pdf); nothing is duplicated here.

const social = (platform: 'github' | 'linkedin') => {
  const link = profile.socials.find((s) => s.platform === platform)
  if (!link) throw new Error(`Missing ${platform} link in profile.ts`)
  return link.href
}

/** "https://www.linkedin.com/in/x" → "linkedin.com/in/x" */
const displayUrl = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '')

export const contactContent = {
  title: "Let's Build Something",
  titleHighlight: 'Great Together.',
  description:
    "I'm always interested in discussing backend engineering, scalable systems, Java development and exciting technical opportunities.",
  location: profile.location,
  /** From the résumé header */
  openTo: ['Bangalore', 'Pune', 'Hyderabad', 'Remote'],
  languages: ['English', 'Hindi'],
  noticePeriod: '1 month',
}

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    description: 'The quickest way to reach me about roles and technical discussions.',
    href: `mailto:${profile.email}`,
    icon: Mail,
    tone: 'blue',
    action: 'Send an email',
    copyable: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: displayUrl(social('linkedin')),
    description: 'My professional background and work history.',
    href: social('linkedin'),
    icon: LinkedinIcon,
    tone: 'purple',
    action: 'Open LinkedIn profile',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: displayUrl(social('github')),
    description: 'My code, including the SmartDesk project.',
    href: social('github'),
    icon: GithubIcon,
    tone: 'blue',
    action: 'Open GitHub profile',
    external: true,
  },
  {
    id: 'resume',
    label: 'Résumé',
    value: 'One-page PDF',
    description: 'Experience, projects, skills and education in one document.',
    href: profile.resumeUrl,
    icon: FileText,
    tone: 'purple',
    action: 'Download résumé',
    download: profile.resumeFileName,
  },
]
