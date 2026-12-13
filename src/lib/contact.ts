import { siteConfig } from './config'

export const PROJECT_CATEGORIES = [
  'AI Product Development',
  'AI Video Development',
  'SaaS Development',
  'Custom Software',
  'AI Integration',
  'Partnership',
  'Other',
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export interface ContactPayload {
  name: string
  email: string
  company: string
  category: ProjectCategory | ''
  message: string
}

export type SubmitResult = 'sent' | 'mailto'

export class ContactNotConfiguredError extends Error {
  constructor() {
    super('The contact form has no destination configured yet.')
  }
}

/**
 * Sends the enquiry to VITE_CONTACT_ENDPOINT as JSON. If no endpoint is set but a
 * public email is, opens the visitor's mail client with the message pre-filled.
 */
export async function submitContact(data: ContactPayload): Promise<SubmitResult> {
  const { endpoint, email } = siteConfig.contact

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `NTHFOLD enquiry — ${data.category}` }),
    })
    if (!res.ok) {
      let detail = ''
      try {
        const body = await res.json()
        detail = body?.error || body?.message || ''
      } catch {
        /* non-JSON response */
      }
      throw new Error(detail || `The server responded with ${res.status}.`)
    }
    return 'sent'
  }

  if (email) {
    const subject = encodeURIComponent(`NTHFOLD enquiry — ${data.category}`)
    const body = encodeURIComponent(
      `${data.message}\n\n— ${data.name}${data.company ? `, ${data.company}` : ''}\n${data.email}`,
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    return 'mailto'
  }

  throw new ContactNotConfiguredError()
}
