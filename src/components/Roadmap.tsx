import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { cn } from '../lib/cn'
import { EASE_EXPO, gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { SYMBOL_SRC } from './Logo'
import { RevealLines } from './motion/RevealLines'
import { SectionLabel } from './SectionLabel'

/*
 * "How we build" — every stage is a fold.
 * A blank sheet (Discover) is folded in half (Design), then into quarters and eighths
 * (Engineer), until the last folds complete the NTHFOLD symbol (Evolve).
 */

const STAGES = [
  { no: '01', title: 'Discover', text: 'Understand the problem and identify possibilities.', fold: 'A blank sheet', ratio: '1/1' },
  { no: '02', title: 'Design', text: 'Define the product vision and technical direction.', fold: 'First fold', ratio: '1/2' },
  { no: '03', title: 'Engineer', text: 'Develop, test, and build the solution.', fold: 'Second & third fold', ratio: '1/4 · 1/8' },
  { no: '04', title: 'Evolve', text: 'Launch, improve, and scale.', fold: 'Complete', ratio: '1/16' },
]

/** Panels of the sheet, in symbol proportions. `stage` = the stage at which it unfolds. */
const PANELS = [
  { id: 'a', stage: 1, color: '#FFFFFF', box: 'left-0 top-0 h-full w-1/2', origin: '100% 50%', from: { rotationY: -100 }, label: '1/2', labelPos: 'left-[25%] top-1/2' },
  { id: 'y', stage: 2, color: '#FFD21F', box: 'left-1/2 top-0 h-1/2 w-1/2', origin: '50% 100%', from: { rotationX: 100 }, label: '1/4', labelPos: 'left-[75%] top-[25%]' },
  { id: 'r', stage: 2, color: '#E5322D', box: 'left-1/2 top-1/2 h-1/2 w-1/4', origin: '0% 50%', from: { rotationY: 100 }, label: '1/8', labelPos: 'left-[62.5%] top-[75%]' },
  { id: 'b', stage: 3, color: '#2F4BFF', box: 'left-3/4 top-1/2 h-1/4 w-1/4', origin: '0% 50%', from: { rotationY: 100 }, label: '1/16', labelPos: 'left-[87.5%] top-[62.5%]' },
  { id: 'g', stage: 3, color: '#9AA0A6', box: 'left-3/4 top-3/4 h-1/4 w-1/4', origin: '50% 0%', from: { rotationX: -100 }, label: '1/16', labelPos: 'left-[87.5%] top-[87.5%]' },
] as const

const PARTICLES = [
  { x: -28, y: -14, c: '#FFD21F', round: true },
  { x: 112, y: -20, c: '#E92E2B', round: false },
  { x: 124, y: 46, c: '#304BFF', round: true },
  { x: 108, y: 118, c: '#FFFFFF', round: false },
  { x: 40, y: 128, c: '#FFD21F', round: false },
  { x: -24, y: 104, c: '#A3A6AA', round: true },
  { x: -34, y: 44, c: '#E92E2B', round: true },
  { x: 54, y: -30, c: '#FFFFFF', round: true },
]

const BURST = [
  { x: -40, y: -36, c: '#FFD21F', round: false },
  { x: 132, y: -30, c: '#E92E2B', round: true },
  { x: 140, y: 60, c: '#304BFF', round: false },
  { x: 120, y: 136, c: '#A3A6AA', round: true },
  { x: 30, y: 146, c: '#FFFFFF', round: false },
  { x: -46, y: 110, c: '#FFD21F', round: true },
  { x: -50, y: 30, c: '#304BFF', round: true },
  { x: 60, y: -50, c: '#E92E2B', round: false },
]

/** The folding sheet. With `stage` it renders that stage statically; animated scenes pass stage 3. */
function FoldSheet({ stage, animated = false, className }: { stage: number; animated?: boolean; className?: string }) {
  return (
    <div className={cn('relative aspect-square', className)} style={{ perspective: animated ? '1600px' : undefined }} aria-hidden>
      {/* Expanding rings for "scale" */}
      {animated && [1.25, 1.55, 1.9].map((s, i) => (
        <span
          key={s}
          data-ring
          className="pointer-events-none absolute inset-0 border border-white/15"
          style={{ transform: `scale(${s})`, opacity: 1 - i * 0.25 }}
        />
      ))}

      {/* The blank sheet with its crease pattern */}
      <div className="absolute inset-0 bg-white/[0.04] ring-1 ring-white/25">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          {[
            'M50,0 V100',
            'M50,50 H100',
            'M75,50 V100',
            'M75,75 H100',
          ].map((d) => (
            <path
              key={d}
              data-crease
              d={d}
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.35"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>

      {/* Ideas drifting in from around the sheet (Discover) */}
      {animated &&
        PARTICLES.map((pt, i) => (
          <span
            key={i}
            data-particle
            className="absolute aspect-square w-[3.2%]"
            style={{ left: `${pt.x}%`, top: `${pt.y}%`, backgroundColor: pt.c, borderRadius: pt.round ? '9999px' : 0 }}
          />
        ))}

      {/* The first thought — later folded in half */}
      <span
        data-thought
        className="absolute left-[33%] top-[33%] aspect-square w-[34%]"
        style={{ opacity: animated || stage <= 1 ? 1 : 0, scale: !animated && stage === 1 ? 0.5 : undefined, perspective: '800px' }}
      >
        {animated && (
          <span data-ripples className="absolute inset-0">
            <span className="absolute inset-0 animate-ring rounded-full border-2 border-yellow" />
            <span className="absolute inset-0 animate-ring rounded-full border-2 border-yellow [animation-delay:0.9s]" />
          </span>
        )}
        <span className="absolute inset-y-0 right-0 w-1/2 rounded-r-full bg-yellow" />
        <span data-thought-flap className="absolute inset-y-0 left-0 w-1/2 rounded-l-full bg-yellow" style={{ transformOrigin: '100% 50%' }} />
      </span>

      {/* Folding panels */}
      {PANELS.map((p) => (
        <div
          key={p.id}
          data-panel-fold={p.id}
          className={cn('absolute', p.box)}
          style={{
            backgroundColor: p.color,
            transformOrigin: p.origin,
            visibility: animated || stage >= p.stage ? 'visible' : 'hidden',
          }}
        >
          <span data-shade className="absolute inset-0 bg-black" style={{ opacity: 0 }} />
        </div>
      ))}

      {/* Fold annotations */}
      {PANELS.map((p) => (
        <span
          key={`l-${p.id}`}
          data-fold-label={p.id}
          className={cn('label-mono absolute -translate-x-1/2 -translate-y-1/2 text-[10px] mix-blend-difference text-white', p.labelPos)}
          style={{ opacity: animated ? 1 : stage >= p.stage && stage < 3 ? 1 : 0 }}
        >
          {p.label}
        </span>
      ))}

      {/* Engineering pass: a test line sweeps the sheet */}
      {animated && (
        <span data-scan className="pointer-events-none absolute inset-x-[-6%] top-0 z-10 flex items-center gap-2" style={{ opacity: 0 }}>
          <span className="label-mono text-[9px] text-yellow">TEST</span>
          <span className="h-[2px] flex-1 bg-yellow shadow-[0_0_0_1px_rgba(11,11,11,0.6)]" />
          <span className="label-mono text-[9px] text-yellow">OK</span>
        </span>
      )}

      {/* Evolve: modules scatter outward as the idea scales */}
      {animated &&
        BURST.map((b, i) => (
          <span
            key={i}
            data-burst={i}
            className="absolute left-[46%] top-[46%] z-20 aspect-square w-[8%]"
            style={{ backgroundColor: b.c, borderRadius: b.round ? '9999px' : 0, opacity: 0 }}
          />
        ))}

      {/* The fold completes as the official symbol */}
      <img
        data-symbol
        src={SYMBOL_SRC.dark}
        width={640}
        height={640}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full select-none"
        style={{ opacity: animated || stage === 3 ? 1 : 0 }}
      />
    </div>
  )
}

export function Roadmap() {
  const pinned = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  const section = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const bars = useRef<Array<HTMLSpanElement | null>>([])
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Section transition: the dark field opens as an expanding circle.
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-road-bg]',
          { clipPath: 'circle(0% at 50% 0%)' },
          {
            clipPath: 'circle(142% at 50% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: section.current, start: 'top 90%', end: 'top top', scrub: true },
          },
        )
      })
      if (!pinned) return

      // The sheet leans toward the cursor.
      const hover = pin.current?.querySelector<HTMLElement>('[data-sheet-hover]')
      if (hover) {
        gsap.set(hover, { transformPerspective: 1200 })
        const rx = gsap.quickTo(hover, 'rotationX', { duration: 0.8, ease: 'power3.out' })
        const ry = gsap.quickTo(hover, 'rotationY', { duration: 0.8, ease: 'power3.out' })
        const onMove = (e: PointerEvent) => {
          ry((e.clientX / window.innerWidth - 0.5) * 16)
          rx(-(e.clientY / window.innerHeight - 0.5) * 12)
        }
        window.addEventListener('pointermove', onMove)
        mm.add(MOTION_OK, () => () => window.removeEventListener('pointermove', onMove))
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: '+=340%',
          pin: true,
          scrub: 0.7,
          onUpdate: (self) => {
            const p = self.progress * STAGES.length
            bars.current.forEach((b, i) => {
              if (b) b.style.transform = `scaleY(${Math.min(1, Math.max(0, p - i))})`
            })
            const idx = Math.min(STAGES.length - 1, Math.floor(p))
            setActive((a) => (a === idx ? a : idx))
          },
        },
      })

      // The sheet lies tilted like paper on a desk and rises to face the viewer.
      tl.fromTo(
        '[data-sheet-tilt]',
        { rotationX: 52, rotationZ: -16, scale: 0.8, transformPerspective: 1400 },
        { rotationX: 0, rotationZ: 0, scale: 1, duration: 3.5, ease: 'power1.inOut' },
        0,
      )

      // Kinetic type drifting behind the scene.
      tl.fromTo('[data-ghost]', { x: 0 }, { x: () => -((pin.current?.querySelector<HTMLElement>('[data-ghost]')?.scrollWidth ?? 0) - window.innerWidth), ease: 'none', duration: 4 }, 0)

      // Stage 1 — Discover: ideas drift in and become one thought.
      tl.fromTo('[data-crease]', { opacity: 0 }, { opacity: 1, stagger: 0.12, duration: 0.5 }, 0)
        .fromTo('[data-thought]', { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(1.6)' }, 0.15)
        .fromTo('[data-ring]', { scale: 1, opacity: 0 }, { scale: 1, opacity: 0, duration: 0.01 }, 0)

      // Panels unfold from their creases.
      PANELS.forEach((p) => {
        const at = { a: 1, y: 2, r: 2.4, b: 3, g: 3.3 }[p.id]
        const sel = `[data-panel-fold="${p.id}"]`
        tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06, ease: 'none' }, at)
          .fromTo(sel, { ...p.from, transformOrigin: p.origin }, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' }, at)
          .fromTo(`${sel} [data-shade]`, { opacity: 0.55 }, { opacity: 0, duration: 0.6 }, at)
          .fromTo(`[data-fold-label="${p.id}"]`, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3 }, at + 0.35)
      })

      tl.fromTo('[data-particle]', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, stagger: 0.03, duration: 0.2 }, 0)
        .to('[data-particle]', { left: '48.4%', top: '48.4%', scale: 0.4, stagger: 0.03, duration: 0.45, ease: 'power3.in' }, 0.2)
        .to('[data-particle]', { opacity: 0, duration: 0.05 }, 0.72)
        .to('[data-ripples]', { opacity: 0, duration: 0.2 }, 0.85)

      // Stage 2 — Design: the idea itself is folded in half.
      tl.to('[data-thought-flap]', { rotationY: 180, backgroundColor: '#C9A20E', duration: 0.6, ease: 'power3.inOut' }, 1)
        .to('[data-thought]', { scale: 0.5, duration: 0.5 }, 1.4)
        .to('[data-thought]', { scale: 0, rotate: 90, duration: 0.4 }, 2)

      // Stage 3 — Engineer: a test pass sweeps the sheet twice.
      tl.fromTo('[data-scan]', { top: '0%', opacity: 0 }, { top: '100%', opacity: 1, duration: 0.5, ease: 'none' }, 2.75)
        .to('[data-scan]', { top: '0%', duration: 0.4, ease: 'none' }, 3.25)
        .to('[data-scan]', { opacity: 0, duration: 0.1 }, 3.6)

      // Stage 4 — Evolve: modules burst outward.
      BURST.forEach((b, i) => {
        tl.fromTo(
          `[data-burst="${i}"]`,
          { left: '46%', top: '46%', opacity: 0, rotate: 0, scale: 0.4 },
          { left: `${b.x}%`, top: `${b.y}%`, opacity: 1, rotate: (i % 2 ? 1 : -1) * 120, scale: 1, duration: 0.35, ease: 'power3.out' },
          3.66 + i * 0.01,
        )
      })
      tl.to('[data-burst]', { opacity: 0, scale: 0.3, duration: 0.15 }, 3.95)

      // Stage 4 — Evolve: the symbol is complete, then it scales outward.
      tl.to('[data-fold-label]', { opacity: 0, duration: 0.25 }, 3.6)
        .fromTo('[data-symbol]', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 3.62)
        .fromTo(
          '[data-ring]',
          { scale: 1, opacity: 0.8 },
          { scale: (i: number) => 1.25 + i * 0.3, opacity: (i: number) => 0.9 - i * 0.25, stagger: 0.06, duration: 0.4, ease: 'power2.out' },
          3.6,
        )
        .to('[data-sheet-wrap]', { rotate: -4, scale: 0.94, duration: 0.4 }, 3.6)
        .to({}, { duration: 0.01 }, 4)
    },
    { scope: section, dependencies: [pinned], revertOnUpdate: true },
  )

  const current = STAGES[active]

  return (
    <section ref={section} id="roadmap" tabIndex={-1} aria-labelledby="roadmap-title" className="relative text-white">
      <div data-road-bg aria-hidden className="absolute inset-0 bg-ink" />

      {pinned ? (
        <div ref={pin} className="relative flex h-[100svh] flex-col overflow-hidden pt-[72px]">
          <div
            data-ghost
            aria-hidden
            className="display pointer-events-none absolute left-0 top-[40%] whitespace-nowrap text-[30vh] text-transparent"
            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}
          >
            Discover — Design — Engineer — Evolve —
          </div>
          <div className="container-x relative grid flex-1 grid-cols-12 items-center gap-10 py-[5vh]">
            {/* Narrative */}
            <div className="col-span-5 flex h-full flex-col justify-between">
              <div>
                <SectionLabel index="04" label="How we build" tone="light" />
                <RevealLines
                  id="roadmap-title"
                  label="From first thought to what's next."
                  className="display mt-6 text-[min(2.8vw,6.5vh)]"
                  lines={['From first thought', <span key="n">to what&apos;s next<span className="text-yellow">.</span></span>]}
                />
              </div>

              <div className="relative">
                <div className="flex items-end gap-5">
                  <span className="display relative block overflow-hidden text-[min(10vw,20vh)] leading-[0.8] text-yellow" aria-hidden>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={current.no}
                        className="block"
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.7, ease: EASE_EXPO }}
                      >
                        {current.no}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="label-mono mb-2 text-white/55">
                    {current.fold}
                    <br />
                    <span className="text-white">{current.ratio}</span>
                  </span>
                </div>
                <div className="mt-4 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.title}
                      initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      exit={{ y: -30, opacity: 0, filter: 'blur(6px)' }}
                      transition={{ duration: 0.5, ease: EASE_EXPO }}
                    >
                      <h3 className="display flex overflow-hidden pb-[0.05em] text-[min(5.4vw,10vh)]" aria-label={current.title}>
                        {Array.from(current.title).map((ch, i) => (
                          <motion.span
                            key={i}
                            aria-hidden
                            className="inline-block"
                            initial={{ y: '105%', rotate: 12 }}
                            animate={{ y: '0%', rotate: 0 }}
                            transition={{ duration: 0.6, ease: EASE_EXPO, delay: i * 0.035 }}
                          >
                            {ch}
                          </motion.span>
                        ))}
                      </h3>
                      <p className="mt-4 max-w-sm text-lg leading-relaxed text-white/75">{current.text}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <ol className="grid grid-cols-4 gap-3">
                {STAGES.map((s, i) => (
                  <li key={s.no} aria-current={i === active ? 'step' : undefined} className="flex gap-3">
                    <span className="relative w-[3px] shrink-0 bg-white/15">
                      <span
                        ref={(el) => {
                          bars.current[i] = el
                        }}
                        className="absolute inset-0 origin-top bg-yellow"
                        style={{ transform: 'scaleY(0)' }}
                      />
                    </span>
                    <span className={cn('py-1 transition-colors duration-500', i === active ? 'text-white' : 'text-white/40')}>
                      <span className="label-mono block">{s.no}</span>
                      <span className="mt-1 block font-display text-sm font-extrabold uppercase tracking-tight">{s.title}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* The sheet */}
            <div className="col-span-7 flex h-full items-center justify-center">
              <div data-sheet-hover className="w-[min(36vw,60vh)]">
                <div data-sheet-wrap>
                  <div data-sheet-tilt>
                    <FoldSheet stage={3} animated />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative overflow-hidden py-24 md:py-32">
          <div className="container-x">
            <SectionLabel index="04" label="How we build" tone="light" />
            <RevealLines
              id="roadmap-title"
              label="From first thought to what's next."
              className="display mt-7 text-[clamp(2.6rem,8vw,6rem)]"
              lines={['From first thought', <span key="n">to what&apos;s next<span className="text-yellow">.</span></span>]}
            />
            <p className="mt-6 max-w-md text-lg text-white/70">Every stage is a fold — until the idea takes its final shape.</p>

            <ol className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {STAGES.map((s, i) => (
                <motion.li
                  key={s.no}
                  className="border-t border-white/20 pt-8"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, ease: EASE_EXPO, delay: (i % 4) * 0.08 }}
                >
                  <FoldSheet stage={i} className="w-[min(70%,260px)]" />
                  <div className="mt-10 flex items-baseline gap-3">
                    <span className="display text-5xl text-yellow">{s.no}</span>
                    <span className="label-mono text-white/55">{s.ratio}</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-[860] uppercase tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-white/75">{s.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  )
}
