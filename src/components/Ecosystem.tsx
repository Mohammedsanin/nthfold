import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { cn } from '../lib/cn'
import { EASE_EXPO, gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { Wordmark } from './Logo'
import { RevealLines } from './motion/RevealLines'

type Group = 'venture' | 'product'

interface Node {
  id: string
  label: string
  note: string
  group: Group
  x: number // centre, in the 1200 × 720 diagram space
  href: string
  style: string
  future?: boolean
}

const W = 1200
const H = 720
const NODE_W = 210
const NODE_H = 96
const CENTER = { x: 600, y: 360, size: 210 }
const V_Y = 96
const P_Y = 624

const NODES: Node[] = [
  { id: 'pitchgami', label: 'Pitchgami', note: 'AI video · Football', group: 'venture', x: 165, href: '#ventures', style: 'bg-blue text-white' },
  { id: 'foldedwicket', label: 'FoldedWicket', note: 'AI video · Cricket', group: 'venture', x: 455, href: '#ventures', style: 'bg-red text-ink' },
  { id: 'v03', label: 'Future Venture 03', note: 'In development', group: 'venture', x: 745, href: '#ventures', style: 'bg-white text-ink border-2 border-dashed border-ink/50', future: true },
  { id: 'v04', label: 'Future Venture 04', note: 'Coming soon', group: 'venture', x: 1035, href: '#ventures', style: 'bg-white text-ink border-2 border-dashed border-ink/50', future: true },
  { id: 'ai', label: 'AI Products', note: 'Capability', group: 'product', x: 165, href: '#capabilities', style: 'bg-yellow text-ink' },
  { id: 'video', label: 'AI Video', note: 'Capability', group: 'product', x: 455, href: '#capabilities', style: 'bg-ink text-white' },
  { id: 'saas', label: 'SaaS Platforms', note: 'Capability', group: 'product', x: 745, href: '#capabilities', style: 'bg-white text-ink border-2 border-ink' },
  { id: 'software', label: 'Software Solutions', note: 'Capability', group: 'product', x: 1035, href: '#capabilities', style: 'bg-grey text-ink' },
]

function pathFor(n: Node) {
  if (n.group === 'venture') {
    const top = CENTER.y - CENTER.size / 2
    return `M${CENTER.x},${top} V${(top + V_Y + NODE_H / 2) / 2 + 6} H${n.x} V${V_Y + NODE_H / 2}`
  }
  const bottom = CENTER.y + CENTER.size / 2
  return `M${CENTER.x},${bottom} V${(bottom + P_Y - NODE_H / 2) / 2} H${n.x} V${P_Y - NODE_H / 2}`
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`

export function Ecosystem() {
  const root = useRef<HTMLElement>(null)
  const [focus, setFocus] = useState<string | null>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-eco-diagram]', start: 'top 75%', end: 'center 55%', scrub: 0.8 } })
        tl.fromTo('[data-orbit]', { scale: 0.3, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, stagger: 0.1, ease: 'power2.out' }, 0)
          .fromTo('[data-eco-center]', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'back.out(1.4)' }, 0)
          .fromTo('[data-link]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.05, ease: 'none' }, 0.15)
          .fromTo('[data-eco-node]', { y: (i: number) => (i < 4 ? -30 : 30), opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' }, 0.35)
          .fromTo('[data-joint]', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, stagger: 0.03 }, 0.5)
      })
    },
    { scope: root },
  )

  const dim = (id: string) => focus !== null && focus !== id

  return (
    <section ref={root} id="ecosystem" aria-labelledby="ecosystem-title" className="relative overflow-hidden bg-bone py-24 md:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label-mono flex items-center gap-3">
              <span aria-hidden className="inline-block size-2.5 bg-yellow" />
              The NTHFOLD ecosystem
            </p>
            <RevealLines
              id="ecosystem-title"
              label="One foundation. An expanding universe."
              className="display mt-8 text-[clamp(2.6rem,7vw,7.5rem)] lg:text-[min(6.2vw,8rem)]"
              lines={['One foundation.', <span key="u">An expanding universe<span className="text-red">.</span></span>]}
            />
          </div>
          <div className="flex items-end lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed text-ink/75">
              NTHFOLD is the parent company — the foundation that supports every venture and every product we build.
            </p>
          </div>
        </div>

        {/* Desktop / tablet diagram */}
        <div data-eco-diagram className="relative mx-auto mt-20 hidden w-full max-w-[1280px] md:block" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            {[170, 290, 420].map((r) => (
              <circle key={r} data-orbit cx={CENTER.x} cy={CENTER.y} r={r} fill="none" stroke="#0B0B0B" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray={r === 290 ? '6 8' : undefined} />
            ))}
            {NODES.map((n) => {
              const on = focus === n.id
              return (
                <g key={n.id}>
                  <path
                    data-link
                    d={pathFor(n)}
                    pathLength={1}
                    strokeDasharray="1"
                    fill="none"
                    stroke={on ? '#304BFF' : '#0B0B0B'}
                    strokeOpacity={dim(n.id) ? 0.18 : 1}
                    strokeWidth={on ? 4 : 2}
                    strokeDashoffset={0}
                    className="transition-[stroke,stroke-width,stroke-opacity] duration-500"
                  />
                  {on && (
                    <path
                      d={pathFor(n)}
                      fill="none"
                      stroke="#FFD21F"
                      strokeWidth={4}
                      strokeDasharray="10 14"
                      className="animate-dash"
                    />
                  )}
                </g>
              )
            })}
            {[
              [CENTER.x, (CENTER.y - CENTER.size / 2 + V_Y + NODE_H / 2) / 2 + 6],
              [CENTER.x, (CENTER.y + CENTER.size / 2 + P_Y - NODE_H / 2) / 2],
            ].map(([cx, cy], i) => (
              <rect key={i} data-joint x={cx - 7} y={cy - 7} width="14" height="14" fill="#FFD21F" stroke="#0B0B0B" strokeWidth="2" />
            ))}
            {NODES.map((n) => (
              <circle
                key={n.id}
                data-joint
                cx={n.x}
                cy={n.group === 'venture' ? V_Y + NODE_H / 2 : P_Y - NODE_H / 2}
                r="5"
                fill="#0B0B0B"
              />
            ))}
          </svg>

          <span className="label-mono absolute left-0 top-0 -translate-y-8 text-ink/55">Ventures</span>
          <span className="label-mono absolute bottom-0 left-0 translate-y-8 text-ink/55">Products &amp; solutions</span>

          <div
            data-eco-center
            className="absolute z-10 flex flex-col items-center justify-center gap-4 bg-ink-logo p-[2%]"
            style={{
              left: pct(CENTER.x - CENTER.size / 2, W),
              top: pct(CENTER.y - CENTER.size / 2, H),
              width: pct(CENTER.size, W),
              height: pct(CENTER.size, H),
            }}
          >
            <Wordmark variant="dark" lazy className="w-[88%]" />
            <span className="label-mono text-[10px] text-white/60">Parent company</span>
          </div>

          {NODES.map((n) => {
            const y = n.group === 'venture' ? V_Y : P_Y
            return (
              <div
                key={n.id}
                data-eco-node
                className="absolute z-10"
                style={{
                  left: pct(n.x - NODE_W / 2, W),
                  top: pct(y - NODE_H / 2, H),
                  width: pct(NODE_W, W),
                  height: pct(NODE_H, H),
                }}
              >
                <a
                  href={n.href}
                  onMouseEnter={() => setFocus(n.id)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(n.id)}
                  onBlur={() => setFocus(null)}
                  className={cn(
                    'group flex h-full w-full flex-col justify-between p-[5%] transition-[opacity,transform] duration-500 ease-out-expo hover:-translate-y-1',
                    n.style,
                    dim(n.id) && 'opacity-40',
                  )}
                >
                  <span className="label-mono text-[9px] opacity-75 lg:text-[10px]">{n.note}</span>
                  <span className="flex items-end justify-between gap-2">
                    <span className="font-display text-[clamp(0.85rem,1.35vw,1.2rem)] font-extrabold uppercase leading-[1.05] tracking-tight">{n.label}</span>
                    <span aria-hidden className="text-sm transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </span>
                </a>
              </div>
            )
          })}
        </div>

        {/* Mobile tree */}
        <div className="mt-14 md:hidden">
          <motion.div
            className="flex items-center justify-between gap-4 bg-ink-logo p-5"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
          >
            <Wordmark variant="dark" lazy className="w-40" />
            <span className="label-mono text-[10px] text-white/60">Parent</span>
          </motion.div>
          {(['venture', 'product'] as Group[]).map((g) => (
            <div key={g} className="relative ml-5 border-l-2 border-ink pl-6 pt-8">
              <p className="label-mono mb-4 text-ink/55">{g === 'venture' ? 'Ventures' : 'Products & solutions'}</p>
              <ul className="grid gap-3">
                {NODES.filter((n) => n.group === g).map((n, i) => (
                  <motion.li
                    key={n.id}
                    className="relative"
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.7, ease: EASE_EXPO, delay: i * 0.06 }}
                  >
                    <span aria-hidden className="absolute -left-6 top-1/2 h-[2px] w-6 bg-ink" />
                    <a href={n.href} className={cn('flex items-center justify-between p-4', n.style)}>
                      <span>
                        <span className="label-mono block text-[10px] opacity-75">{n.note}</span>
                        <span className="mt-1 block font-display text-lg font-extrabold uppercase tracking-tight">{n.label}</span>
                      </span>
                      <span aria-hidden>↗</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
