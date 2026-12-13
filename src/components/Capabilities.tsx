import { motion } from 'framer-motion'
import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { cn } from '../lib/cn'
import { EASE_EXPO } from '../lib/gsap'
import { CapabilityIcon, type CapabilityIconKind } from './art/CapabilityIcon'
import { RevealLines } from './motion/RevealLines'
import { SectionLabel } from './SectionLabel'

const CAPABILITIES: Array<{
  title: string
  text: string
  icon: CapabilityIconKind
  span: string
  theme: { bg: string; text: string; hover: string; accent: string; muted: string }
}> = [
  {
    title: 'AI Product Development',
    text: 'Building intelligent applications and AI-powered products.',
    icon: 'product',
    span: 'lg:col-span-7',
    theme: { bg: 'bg-yellow', text: 'text-ink', hover: 'bg-white', accent: '#E92E2B', muted: 'text-ink/70' },
  },
  {
    title: 'AI Video Development',
    text: 'AI-generated video, animated storytelling and AI video products — the craft behind our own ventures, Pitchgami and FoldedWicket.',
    icon: 'video',
    span: 'lg:col-span-5',
    theme: { bg: 'bg-ink', text: 'text-white', hover: 'bg-blue', accent: '#FFD21F', muted: 'text-white/75' },
  },
  {
    title: 'SaaS Development',
    text: 'Engineering scalable SaaS platforms and software products.',
    icon: 'saas',
    span: 'lg:col-span-4',
    theme: { bg: 'bg-white', text: 'text-ink', hover: 'bg-yellow', accent: '#304BFF', muted: 'text-ink/70' },
  },
  {
    title: 'Artificial Intelligence & Machine Learning',
    text: 'Deep learning, computer vision, NLP, predictive intelligence, and machine learning systems.',
    icon: 'ml',
    span: 'lg:col-span-8',
    theme: { bg: 'bg-blue', text: 'text-white', hover: 'bg-ink', accent: '#FFD21F', muted: 'text-white/80' },
  },
  {
    title: 'Custom Software Development',
    text: 'Building modern web applications, APIs, backend systems, and digital platforms.',
    icon: 'software',
    span: 'lg:col-span-5',
    theme: { bg: 'bg-white', text: 'text-ink', hover: 'bg-grey', accent: '#E92E2B', muted: 'text-ink/70' },
  },
  {
    title: 'AI Agents & Automation',
    text: 'Intelligent agents, workflow automation, and business AI integration.',
    icon: 'agents',
    span: 'lg:col-span-7',
    theme: { bg: 'bg-red', text: 'text-ink', hover: 'bg-yellow', accent: '#FFFFFF', muted: 'text-ink/75' },
  },
  {
    title: 'Digital Product Engineering',
    text: 'Product architecture, UI/UX, frontend, backend, deployment, and continuous improvement.',
    icon: 'engineering',
    span: 'md:col-span-2 lg:col-span-12',
    theme: { bg: 'bg-grey', text: 'text-ink', hover: 'bg-yellow', accent: '#FFFFFF', muted: 'text-ink/75' },
  },
]

type Side = 'left' | 'right' | 'top' | 'bottom'

function CapabilityCell({ c, i }: { c: (typeof CAPABILITIES)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null)
  const [on, setOn] = useState(false)
  const [side, setSide] = useState<Side>('left')

  const edge = (e: ReactPointerEvent<HTMLElement>): Side => {
    const r = e.currentTarget.getBoundingClientRect()
    const d = { left: e.clientX - r.left, right: r.right - e.clientX, top: e.clientY - r.top, bottom: r.bottom - e.clientY }
    return (Object.keys(d) as Side[]).reduce((a, b) => (d[a] < d[b] ? a : b))
  }

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', `${((e.clientX - r.left) / r.width - 0.5).toFixed(3)}`)
    e.currentTarget.style.setProperty('--py', `${((e.clientY - r.top) / r.height - 0.5).toFixed(3)}`)
  }

  const horizontal = side === 'left' || side === 'right'

  return (
    <motion.article
      ref={ref}
      aria-labelledby={`cap-${i}`}
      onPointerEnter={(e) => {
        setSide(edge(e))
        setOn(true)
      }}
      onPointerLeave={(e) => {
        setSide(edge(e))
        setOn(false)
      }}
      onPointerMove={onMove}
      className={cn(
        'group relative isolate flex min-h-[300px] flex-col justify-between gap-12 overflow-hidden border-ink p-7 outline-offset-[-3px] md:p-9 lg:min-h-[360px]',
        c.theme.bg,
        c.theme.text,
        c.span,
        c.theme.bg === 'bg-white' && 'border-2',
      )}
      initial={{ opacity: 0, y: 50, clipPath: 'inset(12% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: EASE_EXPO, delay: (i % 2) * 0.1 }}
    >
      {/* Directional colour block */}
      <span
        aria-hidden
        className={cn('absolute inset-0 -z-10 transition-transform duration-700 ease-out-expo', c.theme.hover)}
        style={{ transformOrigin: side, transform: on ? 'scale(1,1)' : horizontal ? 'scale(0,1)' : 'scale(1,0)' }}
      />
      <div className="flex items-start justify-between gap-6">
        <span className="label-mono">0{i + 1}</span>
        <span
          className="transition-transform duration-300 ease-out"
          style={{ transform: 'translate(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 14px))' }}
        >
          <CapabilityIcon kind={c.icon} accent={c.theme.accent} />
        </span>
      </div>
      <div>
        <h3
          id={`cap-${i}`}
          className="max-w-xl font-display text-[1.75rem] font-[820] uppercase leading-[0.95] tracking-[-0.02em] transition-[transform,letter-spacing] duration-700 ease-out-expo group-hover:translate-x-2 group-hover:tracking-[-0.005em] md:text-[2.15rem]"
        >
          {c.title}
        </h3>
        <p className={cn('mt-4 max-w-md text-[15.5px] leading-relaxed', c.theme.muted)}>{c.text}</p>
      </div>
    </motion.article>
  )
}

export function Capabilities() {
  return (
    <section id="capabilities" tabIndex={-1} aria-labelledby="capabilities-title" className="relative bg-white py-24 md:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <SectionLabel index="03" label="What we do" />
            <RevealLines
              id="capabilities-title"
              label="We turn ideas into intelligence."
              className="display mt-8 text-[clamp(2.7rem,7.5vw,8rem)] lg:text-[min(6.6vw,8.5rem)]"
              lines={[
                'We turn ideas',
                <span key="i" className="relative inline-block">
                  into{' '}
                  <span className="relative inline-block px-[0.06em]">
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-0 bottom-[0.06em] top-[0.12em] -z-0 origin-left bg-yellow"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 1.1, ease: EASE_EXPO, delay: 0.5 }}
                    />
                    <span className="relative">intelligence.</span>
                  </span>
                </span>,
              ]}
            />
          </div>
          <div className="flex items-end lg:col-span-3">
            <p className="label-mono text-ink/55">Seven disciplines · one vision</p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-3 md:grid-cols-2 lg:mt-24 lg:grid-cols-12">
          {CAPABILITIES.map((c, i) => (
            <CapabilityCell key={c.title} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
