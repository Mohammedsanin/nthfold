import { motion } from 'framer-motion'
import { useRef } from 'react'
import { gsap, MOTION_OK, EASE_EXPO, useGSAP } from '../lib/gsap'
import { Shape, type ShapeColor, type ShapeKind } from './GeometricShapes'
import { BlurIn } from './motion/BlurIn'
import { RevealLines } from './motion/RevealLines'
import { SectionLabel } from './SectionLabel'

/**
 * "The pieces are coming together" — each piece starts scattered and settles into
 * a composed square as the section scrolls through.
 * Positions are % of the square: [left, top, width].
 */
const PIECES: Array<{ kind: ShapeKind; color: ShapeColor; pos: [number, number, number]; from: [number, number, number] }> = [
  { kind: 'circle', color: 'yellow', pos: [0, 0, 60], from: [-38, -30, -40] },
  { kind: 'square', color: 'blue', pos: [60, 0, 40], from: [55, -45, 35] },
  { kind: 'half-bottom', color: 'red', pos: [60, 40, 40], from: [70, 10, 90] },
  { kind: 'square', color: 'ink', pos: [0, 60, 40], from: [-60, 50, -25] },
  { kind: 'quarter-tl', color: 'grey', pos: [40, 60, 20], from: [-15, 85, 120] },
  { kind: 'quarter-br', color: 'coral', pos: [40, 80, 20], from: [10, 110, -90] },
  { kind: 'circle', color: 'ink', pos: [70, 70, 30], from: [80, 70, 0] },
  { kind: 'square', color: 'yellow', pos: [78.75, 78.75, 12.5], from: [120, 120, 45] },
]

const PRINCIPLES = [
  {
    no: '01',
    title: 'Think beyond',
    text: 'Explore possibilities beyond conventional thinking.',
    icon: (
      <span className="relative block size-14">
        <span className="absolute inset-y-0 left-0 w-1/2 bg-ink" />
        <Shape kind="circle" color="yellow" className="absolute left-[30%] top-[15%] w-[70%] transition-transform duration-700 ease-out-expo group-hover:translate-x-2" />
      </span>
    ),
  },
  {
    no: '02',
    title: 'Build intelligently',
    text: 'Engineer intelligent systems and thoughtful digital experiences.',
    icon: (
      <span className="grid size-14 grid-cols-2 grid-rows-2 gap-1">
        <span className="bg-ink" />
        <span className="bg-blue transition-transform duration-700 ease-out-expo group-hover:-translate-y-1" />
        <span className="bg-blue transition-transform duration-700 ease-out-expo group-hover:translate-x-1" />
        <span className="bg-ink" />
      </span>
    ),
  },
  {
    no: '03',
    title: "Create what's next",
    text: 'Transform ambitious ideas into real-world technology.',
    icon: (
      <span className="relative block size-14">
        <Shape kind="half-top" color="red" className="absolute bottom-0 left-0 w-full origin-bottom transition-transform duration-700 ease-out-expo group-hover:rotate-180" />
        <span className="absolute left-1/2 top-0 h-1/2 w-[2px] -translate-x-1/2 bg-ink" />
      </span>
    ),
  },
]

export function About() {
  const artRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const pieces = gsap.utils.toArray<HTMLElement>('[data-piece]')
        const tl = gsap.timeline({
          scrollTrigger: { trigger: artRef.current, start: 'top 92%', end: 'center 50%', scrub: 0.8 },
        })
        pieces.forEach((el, i) => {
          const [x, y, r] = PIECES[i].from
          tl.from(el, { xPercent: x * 2.2, yPercent: y * 2.2, rotate: r, scale: 0.7, ease: 'power2.out' }, i * 0.04)
        })
        tl.from('[data-art-frame]', { scale: 0.85, opacity: 0, ease: 'power1.out' }, 0.2)
      })
    },
    { scope: artRef },
  )

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="relative overflow-hidden bg-white py-24 md:py-32 lg:py-44">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionLabel index="01" label="About" />
            <RevealLines
              id="about-title"
              label="The pieces are finally coming together."
              className="display mt-8 text-[clamp(2.7rem,7.2vw,7rem)] lg:text-[min(5.9vw,7.5rem)]"
              lines={['The pieces', 'are finally', 'coming', <span key="t">together<span className="text-red">.</span></span>]}
            />
            <div className="mt-12 grid max-w-xl gap-6 text-[17px] leading-relaxed text-ink/75">
              <BlurIn>
                <p className="font-display text-2xl font-bold leading-snug tracking-tight text-ink md:text-[1.75rem]">
                  NTHFOLD is where ambitious ideas become intelligent reality.
                </p>
              </BlurIn>
              <BlurIn delay={0.08}>
                <p>
                  We combine artificial intelligence, software engineering, and product innovation to build technology
                  that creates new possibilities.
                </p>
              </BlurIn>
              <BlurIn delay={0.16}>
                <p>
                  From independent ventures to intelligent software platforms, we turn concepts into products and ideas
                  into reality.
                </p>
              </BlurIn>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <div className="lg:sticky lg:top-32">
              <div ref={artRef} aria-hidden className="relative mx-auto aspect-square w-full max-w-[640px]">
                <div data-art-frame className="absolute -inset-3 border border-ink/15" />
                {PIECES.map((p, i) => (
                  <div
                    key={i}
                    data-piece
                    className="absolute"
                    style={{ left: `${p.pos[0]}%`, top: `${p.pos[1]}%`, width: `${p.pos[2]}%` }}
                  >
                    <Shape kind={p.kind} color={p.color} className="w-full" />
                  </div>
                ))}
                <span className="label-mono absolute -bottom-10 left-0 text-ink/50">Fig. 01 — Assembly</span>
                <span className="label-mono absolute -bottom-10 right-0 text-ink/50">8 pieces / 1 vision</span>
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-28 grid border-t-2 border-ink md:mt-40 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <motion.li
              key={p.no}
              className="group relative border-b border-ink/15 py-10 md:border-b-0 md:border-r md:px-8 md:py-12 md:first:pl-0 md:last:border-r-0"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ staggerChildren: 0.08, delayChildren: i * 0.15 }}
            >
              <motion.span
                aria-hidden
                className="absolute -top-[2px] left-0 h-[6px] w-full origin-left bg-yellow"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
                transition={{ duration: 1.2, ease: EASE_EXPO }}
              />
              <motion.div
                className="flex items-start justify-between"
                variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.9, ease: EASE_EXPO }}
              >
                <span className="display text-6xl md:text-7xl">{p.no}</span>
                <span aria-hidden>{p.icon}</span>
              </motion.div>
              <motion.h3
                className="mt-10 font-display text-2xl font-extrabold uppercase tracking-tight md:text-[1.7rem]"
                variants={{ hidden: { opacity: 0, y: 20, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
                transition={{ duration: 0.9, ease: EASE_EXPO }}
              >
                {p.title}
              </motion.h3>
              <motion.p
                className="mt-3 max-w-xs text-ink/70"
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.9, ease: EASE_EXPO }}
              >
                {p.text}
              </motion.p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
