import { AnimatePresence, motion } from 'framer-motion'
import { useId, useRef, useState, type FormEvent } from 'react'
import { siteConfig } from '../lib/config'
import { cn } from '../lib/cn'
import { ContactNotConfiguredError, PROJECT_CATEGORIES, submitContact, type ContactPayload } from '../lib/contact'
import { EASE_EXPO } from '../lib/gsap'
import { Arrow, DirButton } from './DirButton'
import { Shape } from './GeometricShapes'
import { RevealLines } from './motion/RevealLines'
import { SectionLabel } from './SectionLabel'
import { SymbolUnfold } from './SymbolUnfold'

type Errors = Partial<Record<keyof ContactPayload, string>>
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'mailto' } | { kind: 'error'; message: string }

const EMPTY: ContactPayload = { name: '', email: '', company: '', category: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: ContactPayload): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.category) e.category = 'Choose the category closest to your project.'
  if (v.message.trim().length < 20) e.message = 'A few more words, please — at least 20 characters.'
  if (v.message.length > 5000) e.message = 'Please keep your message under 5,000 characters.'
  return e
}

const FIELD_ORDER: Array<keyof ContactPayload> = ['name', 'email', 'company', 'category', 'message']

export function Contact() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<ContactPayload>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [honeypot, setHoneypot] = useState('')

  const set = <K extends keyof ContactPayload>(k: K, val: ContactPayload[K]) => {
    const next = { ...values, [k]: val }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k: keyof ContactPayload) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status.kind === 'sending') return
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, company: true, category: true, message: true })
    const firstBad = FIELD_ORDER.find((k) => found[k])
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstBad}"]`)?.focus()
      return
    }
    if (honeypot) {
      setStatus({ kind: 'sent' })
      return
    }
    setStatus({ kind: 'sending' })
    try {
      const result = await submitContact({ ...values, name: values.name.trim(), email: values.email.trim(), company: values.company.trim(), message: values.message.trim() })
      setStatus({ kind: result })
      if (result === 'sent') {
        setValues(EMPTY)
        setTouched({})
      }
    } catch (err) {
      const message =
        err instanceof ContactNotConfiguredError
          ? 'This form is not connected yet. Set VITE_CONTACT_ENDPOINT or VITE_CONTACT_EMAIL to enable it.'
          : err instanceof Error
            ? `We couldn't send your message. ${err.message}`
            : "We couldn't send your message. Please try again."
      setStatus({ kind: 'error', message })
    }
  }

  const fieldCls = (k: keyof ContactPayload) =>
    cn(
      'peer w-full border-0 border-b-2 bg-transparent px-0 pb-3 pt-2 text-lg text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-blue focus-visible:outline-none',
      errors[k] && touched[k] ? 'border-red' : 'border-ink/25 hover:border-ink/60',
    )
  const errId = (k: string) => `${uid}-${k}-err`
  const invalid = (k: keyof ContactPayload) => Boolean(errors[k] && touched[k])

  const renderErr = (k: keyof ContactPayload) => (
    <AnimatePresence initial={false}>
      {invalid(k) && (
        <motion.p
          id={errId(k)}
          className="mt-2 flex items-center gap-2 text-sm font-medium text-red"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <span aria-hidden className="size-1.5 bg-red" />
          {errors[k]}
        </motion.p>
      )}
    </AnimatePresence>
  )

  const done = status.kind === 'sent' || status.kind === 'mailto'

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative bg-white py-24 md:py-32 lg:py-40">
      <div className="container-x grid gap-3 lg:grid-cols-12">
        {/* Statement block */}
        <div className="relative isolate flex min-h-[520px] flex-col justify-between overflow-hidden bg-yellow p-7 sm:p-10 lg:col-span-5 lg:p-12">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-px -right-px -z-10 w-[58%]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
              transition={{ duration: 1.4, ease: EASE_EXPO }}
              className="origin-bottom-right"
            >
              <Shape kind="quarter-tl" color="ink" className="w-full" />
            </motion.div>
          </motion.div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute bottom-[34%] right-[46%] -z-10 w-[14%]"
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE_EXPO, delay: 0.3 }}
          >
            <Shape kind="square" color="blue" className="w-full" />
          </motion.div>

          <div>
            <SectionLabel index="05" label="Contact" />
            <RevealLines
              id="contact-title"
              label="Let's build something beyond."
              className="display mt-8 text-[clamp(2.6rem,8vw,5.6rem)] lg:text-[min(4.6vw,6.5rem)]"
              lines={["Let's build", 'something', <span key="b">beyond<span className="text-red">.</span></span>]}
            />
            <p className="mt-8 max-w-sm text-[17px] leading-relaxed text-ink/80">
              Have an idea, a challenge, or a product worth building? Let&apos;s explore what&apos;s possible together.
            </p>
          </div>

          {(siteConfig.contact.email || siteConfig.contact.location) && (
            <dl className="mt-12 grid max-w-[55%] gap-5">
              {siteConfig.contact.email && (
                <div>
                  <dt className="label-mono text-ink/60">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${siteConfig.contact.email}`} className="link-line break-all text-lg font-semibold">
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>
              )}
              {siteConfig.contact.location && (
                <div>
                  <dt className="label-mono text-ink/60">Location</dt>
                  <dd className="mt-1 text-lg font-semibold">{siteConfig.contact.location}</dd>
                </div>
              )}
            </dl>
          )}
        </div>

        {/* Form */}
        <div className="relative border-2 border-ink p-7 sm:p-10 lg:col-span-7 lg:p-12">
          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.div
                key="done"
                role="status"
                className="flex h-full min-h-[480px] flex-col items-start justify-center gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE_EXPO }}
              >
                <SymbolUnfold variant="light" className="w-24" />
                <h3 className="display text-[clamp(2.4rem,5vw,4.5rem)]">
                  {status.kind === 'sent' ? (
                    <>
                      Message
                      <br />
                      received<span className="text-blue">.</span>
                    </>
                  ) : (
                    <>
                      Almost
                      <br />
                      there<span className="text-blue">.</span>
                    </>
                  )}
                </h3>
                <p className="max-w-md text-lg text-ink/75">
                  {status.kind === 'sent'
                    ? 'Thank you for reaching out. Your message is with the NTHFOLD team.'
                    : 'Your email app should have opened with your message ready to send. If it didn’t, you can write to us directly.'}
                </p>
                <button type="button" onClick={() => setStatus({ kind: 'idle' })} className="link-line font-mono text-[12px] uppercase tracking-[0.14em]">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                noValidate
                onSubmit={onSubmit}
                className="grid gap-9"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                aria-describedby={`${uid}-req`}
              >
                <p id={`${uid}-req`} className="label-mono text-ink/55">
                  Fields marked * are required
                </p>

                <div className="grid gap-9 md:grid-cols-2">
                  <div>
                    <label htmlFor={`${uid}-name`} className="label-mono text-ink/70">
                      Name *
                    </label>
                    <input
                      id={`${uid}-name`}
                      data-field="name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => set('name', e.target.value)}
                      onBlur={() => blur('name')}
                      aria-invalid={invalid('name')}
                      aria-describedby={invalid('name') ? errId('name') : undefined}
                      required
                      className={fieldCls('name')}
                      placeholder="Your name"
                    />
                    {renderErr('name')}
                  </div>
                  <div>
                    <label htmlFor={`${uid}-email`} className="label-mono text-ink/70">
                      Email *
                    </label>
                    <input
                      id={`${uid}-email`}
                      data-field="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => set('email', e.target.value)}
                      onBlur={() => blur('email')}
                      aria-invalid={invalid('email')}
                      aria-describedby={invalid('email') ? errId('email') : undefined}
                      required
                      className={fieldCls('email')}
                      placeholder="you@company.com"
                    />
                    {renderErr('email')}
                  </div>
                </div>

                <div>
                  <label htmlFor={`${uid}-company`} className="label-mono text-ink/70">
                    Company
                  </label>
                  <input
                    id={`${uid}-company`}
                    data-field="company"
                    name="company"
                    autoComplete="organization"
                    value={values.company}
                    onChange={(e) => set('company', e.target.value)}
                    className={fieldCls('company')}
                    placeholder="Optional"
                  />
                </div>

                <fieldset aria-describedby={invalid('category') ? errId('category') : undefined}>
                  <legend className="label-mono text-ink/70">Project category *</legend>
                  <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-invalid={invalid('category')}>
                    {PROJECT_CATEGORIES.map((c, i) => {
                      const checked = values.category === c
                      return (
                        <label key={c} className="relative cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            value={c}
                            data-field={i === 0 ? 'category' : undefined}
                            checked={checked}
                            onChange={() => {
                              set('category', c)
                              setTouched((t) => ({ ...t, category: true }))
                              setErrors(validate({ ...values, category: c }))
                            }}
                            className="peer sr-only"
                          />
                          <span
                            className={cn(
                              'flex items-center gap-2 border-2 px-4 py-2.5 text-[14px] font-semibold transition-colors duration-300 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue',
                              checked ? 'border-ink bg-ink text-white' : 'border-ink/20 hover:border-ink',
                            )}
                          >
                            <span aria-hidden className={cn('size-2 transition-colors', checked ? 'bg-yellow' : 'bg-ink/20')} />
                            {c}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  {renderErr('category')}
                </fieldset>

                <div>
                  <label htmlFor={`${uid}-message`} className="label-mono text-ink/70">
                    Message *
                  </label>
                  <textarea
                    id={`${uid}-message`}
                    data-field="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    onBlur={() => blur('message')}
                    aria-invalid={invalid('message')}
                    aria-describedby={invalid('message') ? errId('message') : undefined}
                    required
                    className={cn(fieldCls('message'), 'resize-y')}
                    placeholder="Tell us about the idea, challenge or product."
                  />
                  {renderErr('message')}
                </div>

                {/* Spam trap — hidden from people and assistive tech */}
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </label>
                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <DirButton type="submit" variant="yellow" size="lg" disabled={status.kind === 'sending'}>
                    {status.kind === 'sending' ? 'Sending…' : 'Start a conversation'} <Arrow />
                  </DirButton>
                  <div aria-live="polite" className="min-h-6 text-sm">
                    {status.kind === 'error' && (
                      <p role="alert" className="max-w-sm font-medium text-red">
                        {status.message}
                      </p>
                    )}
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
