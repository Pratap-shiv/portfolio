import type { SocialLink } from '@/types'

// Contact details taken from public/resume.pdf (Dec 2026). The phone number is intentionally not published.
export const profile = {
  name: 'Shiv Pratap',
  initials: 'SP',
  role: 'Backend Software Engineer',
  yearsOfExperience: 4,
  location: 'Noida, India',
  email: 'shivpratapnbd@gmail.com',
  /** Served from /public. */
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  /** File name used when the résumé is downloaded. */
  resumeFileName: 'Shiv-Pratap-Resume.pdf',
  /** Portfolio URL from the résumé header */
  portfolioUrl: 'https://pratap-shiv.github.io/portfolio/',
  socials: [
    { platform: 'github', label: 'GitHub', href: 'https://github.com/Pratap-shiv' },
    { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shiv-pratap-developer' },
    { platform: 'email', label: 'Email', href: 'mailto:shivpratapnbd@gmail.com' },
  ] satisfies SocialLink[],
}
