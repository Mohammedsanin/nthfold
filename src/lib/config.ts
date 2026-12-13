/**
 * Site configuration. Every value comes from environment variables (see .env.example)
 * so contact details, venture links and social profiles are never hard-coded.
 * Anything left empty is simply not rendered.
 */
const env = import.meta.env
const clean = (v?: string) => (v ?? '').trim()

export const siteConfig = {
  name: 'NTHFOLD',
  tagline: 'Vision beyond reality.',
  contact: {
    endpoint: clean(env.VITE_CONTACT_ENDPOINT),
    email: clean(env.VITE_CONTACT_EMAIL),
    location: clean(env.VITE_CONTACT_LOCATION),
  },
  ventures: {
    pitchgami: clean(env.VITE_PITCHGAMI_URL) || 'https://pitchgami.nthfold.in',
    foldedwicket: clean(env.VITE_FOLDEDWICKET_URL),
  },
  social: [
    { label: 'LinkedIn', href: clean(env.VITE_SOCIAL_LINKEDIN) },
    { label: 'X', href: clean(env.VITE_SOCIAL_X) },
    { label: 'Instagram', href: clean(env.VITE_SOCIAL_INSTAGRAM) },
    { label: 'GitHub', href: clean(env.VITE_SOCIAL_GITHUB) },
  ].filter((s) => s.href.length > 0),
} as const

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'contact', label: 'Contact' },
] as const

export const NAV_HEIGHT = 72
