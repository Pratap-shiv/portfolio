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
