import type { SocialLink } from '@/types'

// TODO(Shiv): replace the placeholder links, email and résumé path with your real ones.
export const profile = {
  name: 'Shiv Pratap',
  initials: 'SP',
  role: 'Java Full Stack Engineer',
  yearsOfExperience: 4,
  location: 'Ghaziabad / NCR, India',
  email: 'your.email@example.com',
  /** Put the PDF in /public and point to it here, e.g. '/Shiv-Pratap-Resume.pdf' */
  resumeUrl: '/resume.pdf',
  socials: [
    { platform: 'github', label: 'GitHub', href: 'https://github.com/your-username' },
    { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-profile' },
    { platform: 'email', label: 'Email', href: 'mailto:your.email@example.com' },
  ] satisfies SocialLink[],
}
