import { motion } from 'framer-motion'
import { useRef, useState, type ComponentType } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { siteConfig } from '../lib/config'
import { cn } from '../lib/cn'
import { EASE_EXPO, gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { TakingShapeArt, UnfoldingArt } from './art/VentureArt'
import pitchgamiIcon from '../assets/ventures/pitchgami-icon.webp'
import foldedWicketIcon from '../assets/ventures/foldedwicket-icon.webp'
import { Arrow, DirButton } from './DirButton'
import { BlurIn } from './motion/BlurIn'
import { RevealLines } from './motion/RevealLines'
import { SectionLabel } from './SectionLabel'

interface Venture {
  no: string
  status: string
  title: string
  isName: boolean
  /** What the venture is about, taken from its own brand line. */
  category?: string
  tagline?: string
  description?: string
  cta?: { label: string; href: string }
  /** Official venture logo (preferred over abstract art). */
  logo?: { src: string; alt: string; size: number }
  Art?: ComponentType<{ hover: boolean }>
  dot: string
  theme: { panel: string; text: string; art: string; tag: string; muted: string; rule: string }
}

const VENTURES: Venture[] = [
  {
    no: '01',
    status: 'Active',
    title: 'Pitchgami',
    isName: true,
    category: 'AI video · Football',
    tagline: 'Football, unfolded.',
    description:
      'An AI video venture telling football stories in a paper-cut style — players, pitches and moments made of paper. Independent, and part of the NTHFOLD ecosystem.',
    cta: siteConfig.ventures.pitchgami ? { label: 'Explore Pitchgami', href: siteConfig.ventures.pitchgami } : undefined,
    logo: { src: pitchgamiIcon, alt: 'Pitchgami logo — a folded-paper letter P made from a football pitch, with a ball', size: 1024 },
    dot: 'text-[#1BBC5F]',
    theme: { panel: 'bg-white border-2 border-ink', text: 'text-ink', art: 'bg-[#FFBE25]', tag: 'bg-[#1BBC5F] text-ink', muted: 'text-ink/65', rule: 'border-ink' },
  },
  {
    no: '02',
    status: 'Active',
    title: 'FoldedWicket',
    isName: true,
    category: 'AI video · Cricket',
    tagline: 'Cricket stories, folded from paper.',
    description: 'An AI video venture telling cricket stories in a folded-paper style. Independently developed under the NTHFOLD ecosystem.',
    cta: siteConfig.ventures.foldedwicket ? { label: 'Explore FoldedWicket', href: siteConfig.ventures.foldedwicket } : undefined,
    logo: { src: foldedWicketIcon, alt: 'FoldedWicket logo — a folded-paper letter F with cricket stumps and a red ball', size: 800 },
    dot: 'text-red',
    theme: { panel: 'bg-yellow', text: 'text-ink', art: 'bg-[#15171C]', tag: 'bg-ink text-yellow', muted: 'text-ink/70', rule: 'border-ink' },
  },
  {
    no: '03',
    status: 'In development',
    title: 'Another idea is taking shape.',
    isName: false,
    Art: TakingShapeArt,
    dot: '',
    theme: { panel: 'bg-ink', text: 'text-white', art: 'bg-ink border-l border-white/10', tag: 'border border-white/40 text-white', muted: 'text-white/60', rule: 'border-white/30' },
  },
  {
    no: '04',
    status: 'Coming soon',
    title: 'The next chapter is unfolding.',
    isName: false,
    Art: UnfoldingArt,
    dot: '',
    theme: { panel: 'bg-blue', text: 'text-white', art: 'bg-bone', tag: 'bg-white text-ink', muted: 'text-white/75', rule: 'border-white/40' },
  },
]

function VenturePanel({ v, horizontal }: { v: Venture; horizontal: boolean }) {
  const [hover, setHover] = useState(false)
  const { Art, theme } = v
  return (
    <article
      data-panel
      aria-labelledby={`venture-${v.no}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className={cn(
        'group relative grid shrink-0 overflow-hidden',
        theme.panel,
        theme.text,
        horizontal ? 'h-full w-[min(84vw,1320px)] grid-cols-12' : 'w-full grid-cols-1 md:grid-cols-12',
      )}
    >
      <div className={cn('relative z-10 flex flex-col justify-between gap-10 p-6 sm:p-9 lg:p-11', horizontal ? 'col-span-5' : 'md:col-span-6')}>
        <div className="flex items-start justify-between gap-4">
          <span className="display text-[clamp(4.5rem,11vw,10rem)] leading-[0.78] lg:text-[min(9vw,24vh)]" aria-hidden>
            {v.no}
          </span>
          <span className={cn('label-mono mt-2 inline-flex items-center gap-2 px-3 py-1.5', theme.tag)}>
            {v.status === 'Active' && <span className="size-1.5 rounded-full bg-current" aria-hidden />}
            {v.status}
          </span>
        </div>

        <div>
          <p className={cn('label-mono mb-4', theme.muted)}>
            Venture {v.no}
            {v.category && <> · {v.category}</>}
            <span className="sr-only"> — {v.status}</span>
          </p>
          <h3
            id={`venture-${v.no}`}
            className={cn(
              'font-display font-[860] uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:104%]',
              v.isName ? 'text-[clamp(2rem,7.4vw,4.6rem)] md:text-[clamp(2rem,3.9vw,3.4rem)] lg:text-[min(3.05vw,8vh)]' : 'text-[clamp(2rem,6vw,3.6rem)] md:text-[clamp(1.8rem,3.4vw,3rem)] lg:text-[min(2.9vw,7vh)]',
            )}
          >
            {v.isName ? (
              <>
                {v.title}
                <span className={v.dot}>.</span>
              </>
            ) : (
              v.title
            )}
          </h3>
          {v.tagline && (
            <p className="mt-4 font-mono text-[13px] font-medium uppercase tracking-[0.16em]">{v.tagline}</p>
          )}
          {v.description && <p className={cn('mt-4 max-w-sm text-[16px] leading-relaxed', theme.muted)}>{v.description}</p>}
          <div className={cn('mt-8 border-t pt-6', theme.rule)}>
            {v.cta ? (
              <DirButton href={v.cta.href} external variant={v.no === '02' ? 'solid' : 'outline'}>
                {v.cta.label} <Arrow />
              </DirButton>
            ) : (
              <p className={cn('label-mono', theme.muted)}>
                {v.isName ? 'Part of the NTHFOLD ecosystem' : v.no === '03' ? 'Currently in development' : 'Arriving in a future chapter'}
              </p>
            )}
          </div>
        </div>
      </div>

      <motion.div
        className={cn(
          'relative overflow-hidden',
          theme.art,
          horizontal ? 'col-span-7' : 'aspect-square md:col-span-6 md:aspect-auto md:min-h-[520px]',
        )}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className={cn('absolute inset-0', !v.logo && 'p-[6%]')}
          variants={{ hidden: { clipPath: 'inset(0% 0% 0% 100%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
          transition={{ duration: 1.2, ease: EASE_EXPO }}
        >
          {v.logo ? (
            <img
              src={v.logo.src}
              width={v.logo.size}
              height={v.logo.size}
              alt={v.logo.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={cn(
                'h-full w-full select-none object-cover transition-transform duration-1000 ease-out-expo',
                hover ? 'scale-[1.05] -rotate-2' : 'scale-100 rotate-0',
              )}
            />
          ) : (
            Art && <Art hover={hover} />
          )}
        </motion.div>
      </motion.div>
    </article>
  )
}

export function Ventures() {
  const horizontal = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  const section = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)

  useGSAP(
    () => {
      if (!horizontal || !track.current || !pin.current) return
      const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth)
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
            const idx = Math.min(VENTURES.length - 1, Math.round(self.progress * (VENTURES.length - 1)))
            setCurrent((c) => (c === idx ? c : idx))
          },
        },
      })

      // Scroll-linked parallax inside each panel's artwork.
      gsap.utils.toArray<HTMLElement>('[data-panel]').forEach((panel) => {
        panel.querySelectorAll<SVGElement>('[data-par]').forEach((el) => {
          const depth = parseFloat(el.dataset.par ?? '1')
          gsap.fromTo(
            el,
            { x: 60 * depth },
            {
              x: -30 * depth,
              ease: 'none',
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      })
      ScrollTrigger.refresh()
    },
    { scope: section, dependencies: [horizontal], revertOnUpdate: true },
  )

  return (
    <section ref={section} id="ventures" tabIndex={-1} aria-labelledby="ventures-title" className="relative bg-white">
      <div className="container-x grid gap-10 pb-16 pt-24 md:pt-32 lg:grid-cols-12 lg:pb-20 lg:pt-40">
        <div className="lg:col-span-8">
          <SectionLabel index="02" label="Our ventures" />
          <RevealLines
            id="ventures-title"
            label="Different ideas. One vision."
            className="display mt-8 text-[clamp(2.7rem,7.5vw,8rem)] lg:text-[min(6.6vw,8.5rem)]"
            lines={['Different ideas.', <span key="o">One vision<span className="text-blue">.</span></span>]}
          />
        </div>
        <BlurIn className="flex flex-col justify-end lg:col-span-4">
          <p className="max-w-sm text-lg leading-relaxed text-ink/75">
            NTHFOLD is building an expanding ecosystem of independent technology ventures — starting with two AI video
            ventures of our own.
          </p>
          <p className="label-mono mt-6 text-ink/50">2 AI video ventures live · 2 in the making</p>
        </BlurIn>
      </div>

      <div
        ref={pin}
        className={cn(horizontal ? 'relative flex h-[100svh] flex-col justify-center overflow-hidden pt-[72px]' : 'relative')}
      >
        <div
          ref={track}
          className={cn(
            horizontal ? 'flex h-[calc(100svh-72px-104px)] w-max items-stretch gap-6 px-12 will-change-transform' : 'container-x flex flex-col gap-6 pb-24',
          )}
        >
          {VENTURES.map((v) => (
            <VenturePanel key={v.no} v={v} horizontal={horizontal} />
          ))}
          {horizontal && (
            <div className="flex w-[22vw] shrink-0 flex-col justify-end pb-4" aria-hidden>
              <p className="display text-[min(5vw,9vh)] text-ink/90">
                More
                <br />
                to fold<span className="text-yellow">.</span>
              </p>
            </div>
          )}
        </div>

        {horizontal && (
          <div className="container-x mt-6 flex items-center gap-6" aria-hidden>
            <span className="label-mono w-20 tabular-nums">
              0{current + 1} <span className="text-ink/40">/ 0{VENTURES.length}</span>
            </span>
            <span className="relative h-[3px] flex-1 bg-ink/10">
              <span ref={bar} className="absolute inset-0 origin-left bg-ink" style={{ transform: 'scaleX(0)' }} />
            </span>
            <span className="label-mono text-ink/50">Scroll</span>
          </div>
        )}
      </div>
    </section>
  )
}
