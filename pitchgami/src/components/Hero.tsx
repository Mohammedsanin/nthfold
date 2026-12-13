import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK, INTRO_S } from '../lib/gsap'
import { HeroScene } from './HeroScene'
import { Seal } from './Seal'

const VERT = 'Cut from paper.'

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const d = INTRO_S
        gsap.fromTo('[data-line] > span', { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: d })
        gsap.fromTo('[data-jp-char]', { autoAlpha: 0, y: -18 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.07, delay: d + 0.3 })
        gsap.fromTo('[data-fade]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1, delay: d + 0.5 })
        gsap.fromTo('[data-hero-seal]', { scale: 2, rotation: -30, autoAlpha: 0 }, { scale: 1, rotation: -6, autoAlpha: 1, duration: 0.45, ease: 'power4.in', delay: d + 1.6 })
        gsap.fromTo('[data-rule]', { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: 'expo.inOut', delay: d + 0.2 })
        gsap.to('[data-bg-pitch]', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-16">
      {/* Faint pitch markings, like the banner */}
      <svg
        data-bg-pitch
        aria-hidden
        viewBox="0 0 1000 1000"
        className="pointer-events-none absolute left-1/2 top-[8%] w-[min(120vw,1300px)] -translate-x-1/2 text-sumi/[0.06]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="500" cy="500" r="190" />
        <line x1="0" y1="500" x2="1000" y2="500" />
        <rect x="260" y="-2" width="480" height="170" />
        <rect x="260" y="832" width="480" height="170" />
      </svg>

      <div className="wrap relative grid min-h-[calc(100svh-4rem)] grid-cols-12 items-center gap-y-10 py-10 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-5">
          <p data-fade className="label flex items-center gap-3 text-nezumi">
            <span className="inline-block h-px w-8 bg-shu" />
            An AI video venture · by NTHFOLD
          </p>
          <h1 className="mt-6 font-mincho text-[clamp(3.2rem,8.2vw,8.4rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
            <span data-line className="block overflow-hidden pb-[0.08em]">
              <span className="block">Football,</span>
            </span>
            <span data-line className="block overflow-hidden pb-[0.08em]">
              <span className="block text-pitch-deep">
                unfolded<span className="text-shu">.</span>
              </span>
            </span>
          </h1>
          <div data-rule className="mt-6 h-px w-full origin-left bg-sumi/25" />
          <p data-fade className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-sumi/80">
            Pitchgami tells football stories in a paper-craft style — every stadium, player and moment cut from paper,
            layered, and set in motion with AI video.
          </p>
          <div data-fade className="mt-8 flex flex-wrap gap-3">
            <a
              href="#name"
              className="label inline-flex items-center gap-3 bg-sumi px-5 py-4 text-washi transition-colors hover:bg-pitch-deep"
            >
              Explore the idea <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div className="relative col-span-12 sm:col-span-10 lg:col-span-6">
          <HeroScene mode="intro" className="w-full" />
          <div aria-hidden className="mx-auto mt-6 h-4 w-[80%] rounded-[50%] bg-sumi/15 blur-md" />
          <p data-fade className="label mt-4 flex justify-between text-[10px] text-nezumi">
            <span>Seven sheets of paper</span>
            <span>One stadium</span>
          </p>
        </div>

        <div className="col-span-12 flex items-start justify-end gap-6 max-sm:hidden sm:col-span-2 sm:flex-col sm:items-end lg:col-span-1">
          <p aria-label={VERT} className="tate font-mincho text-[clamp(1.6rem,2.6vw,2.6rem)] font-bold uppercase leading-none tracking-[0.12em]">
            {Array.from(VERT).map((c, i) => (
              <span key={i} data-jp-char aria-hidden className="inline-block">
                {c === ' ' ? '\u00a0' : c}
              </span>
            ))}
          </p>
          <span data-hero-seal className="block w-16">
            <Seal className="w-full text-[0.8rem]" />
          </span>
        </div>
      </div>
    </section>
  )
}
