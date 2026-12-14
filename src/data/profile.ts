import type { SocialLink } from '@/types'

// Contact details taken from public/resume.pdf.
export const profile = {
  name: 'Shiv Pratap',
  initials: 'SP',
  role: 'Java Full Stack Engineer',
  yearsOfExperience: 4,
  location: 'Ghaziabad / NCR, India',
  email: 'shivpratapnbd@gmail.com',
  /** Served from /public. */
  resumeUrl: '/resume.pdf',
  /** File name used when the résumé is downloaded. */
  resumeFileName: 'Shiv-Pratap-Resume.pdf',
  socials: [
    { platform: 'github', label: 'GitHub', href: 'https://github.com/Pratap-shiv' },
    { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shiv-pratap-developer' },
    { platform: 'email', label: 'Email', href: 'mailto:shivpratapnbd@gmail.com' },
  ] satisfies SocialLink[],
}
