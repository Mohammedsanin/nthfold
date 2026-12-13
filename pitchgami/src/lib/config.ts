const env = import.meta.env

const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const NTHFOLD_URL = clean(env.VITE_NTHFOLD_URL) || 'https://nthfold.in'

export const INSTAGRAM_URL = clean(env.VITE_PITCHGAMI_INSTAGRAM) || 'https://www.instagram.com/pitchgami/'
export const YOUTUBE_URL = clean(env.VITE_PITCHGAMI_YOUTUBE) || 'https://youtube.com/@pitchgami'

export const SOCIAL = (
  [
    ['YouTube', YOUTUBE_URL],
    ['Instagram', INSTAGRAM_URL],
    ['X', clean(env.VITE_PITCHGAMI_X)],
    ['TikTok', clean(env.VITE_PITCHGAMI_TIKTOK)],
  ] as const
).filter(([, url]) => url.length > 0)

export const NAV = [
  { id: 'name', no: '01', en: 'Name' },
  { id: 'concept', no: '02', en: 'Concept' },
  { id: 'gallery', no: '03', en: 'Gallery' },
  { id: 'spirit', no: '04', en: 'Spirit' },
  { id: 'mark', no: '05', en: 'Mark' },
] as const
