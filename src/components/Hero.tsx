import { useRef } from 'react'
import { useIntro } from '../hooks/useIntro'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { Arrow, DirButton } from './DirButton'
import { Shape } from './GeometricShapes'

const HEADING = ['Vision', 'Beyond', 'Reality.']

/** The halving sequence that hangs from the navigation: 1/2 → 1/4 → 1/8 → 1/16. */
const FOLD_SEQUENCE = [
  { label: '1/2', node: <Shape kind="half-bottom" color="blue" className="w-[15vh]" /> },
  { label: '1/4', node: <Shape kind="square" color="red" className="w-[7.5vh]" /> },
  { label: '1/8', node: <Shape kind="circle" color="ink" className="w-[3.75vh]" /> },
  { label: '1/16', node: <Shape kind="square" color="white" className="w-[1.9vh]" /> },
]

export function Hero() {
  const { ready } = useIntro()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.1 } })
        tl.from('[data-hero-canvas]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' }, 0)
          .from('[data-char]', { yPercent: 115, stagger: 0.028, duration: 1.1 }, 0.45)
          .from('[data-module]', { clipPath: (_i: number, el: HTMLElement) => el.dataset.from ?? 'inset(0 0 100% 0)', stagger: 0.13, duration: 1.1, ease: 'expo.inOut' }, 0.2)
          .from('[data-pop]', { scale: 0, stagger: 0.09, ease: 'back.out(1.5)', duration: 1 }, 0.85)
          .from('[data-sweep]', { rotate: -90, duration: 1.4, ease: 'expo.out' }, 0.75)
          .from('[data-strip-item]', { yPercent: -140, stagger: 0.09, duration: 1.2 }, 0.5)
          .from('[data-hero-fade]', { autoAlpha: 0, y: 24, filter: 'blur(8px)', stagger: 0.1, duration: 1 }, 0.95)

        // Composition responds to the cursor.
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]').map((el) => ({
          x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3.out' }),
          y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3.out' }),
          d: parseFloat(el.dataset.depth ?? '0'),
        }))
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          layers.forEach((l) => {
            l.x(nx * l.d)
            l.y(ny * l.d)
          })
        }
        const el = root.current
        el?.addEventListener('pointermove', onMove)

        // Scroll-linked parallax as the hero leaves.
        gsap.to('[data-hero-art]', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-canvas]', {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        })
        return () => el?.removeEventListener('pointermove', onMove)
      })
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-yellow pt-[72px]">
      {/* Upper-right anchor shape */}
      <div aria-hidden data-depth="-14" className="pointer-events-none absolute right-0 top-[72px] hidden lg:block">
        <Shape data-pop kind="quarter-bl" color="ink" className="w-[19vh] origin-top-right" />
      </div>

      {/* Fold sequence hanging from the navigation */}
      <div aria-hidden className="pointer-events-none absolute left-6 top-[72px] hidden items-start gap-[3vh] lg:flex xl:left-6">
        {FOLD_SEQUENCE.map((s) => (
          <div key={s.label} data-strip-item className="flex flex-col items-center gap-2">
            {s.node}
            <span className="label-mono text-[10px] text-ink/70">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="relative grid min-h-[calc(100svh-72px)] grid-cols-1 lg:grid-cols-12">
        {/* White content canvas */}
        <div
          data-hero-canvas
          className="relative z-10 mx-3 mt-3 flex flex-col justify-between gap-8 bg-white p-6 sm:mx-5 sm:mt-5 sm:p-10 lg:col-span-7 lg:mb-6 lg:ml-6 lg:mr-0 lg:mt-[13vh] lg:p-10 xl:p-12"
        >
          <div data-hero-fade className="label-mono flex items-center justify-between gap-4">
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="size-2 bg-ink" />
              AI-driven technology company
            </span>
            <span className="hidden text-ink/60 xl:block">Products · Software · Ventures</span>
          </div>

          <h1 id="hero-title" className="display text-[clamp(3rem,15vw,7.5rem)] lg:text-[min(8.2vw,12.5vh,13rem)]">
            <span className="sr-only">Vision beyond reality.</span>
            <span aria-hidden className="block">
              {HEADING.map((line) => (
                <span key={line} className="-mb-[0.04em] block overflow-hidden pb-[0.04em]">
                  {Array.from(line).map((ch, i) => (
                    <span key={i} data-char className={ch === '.' ? 'inline-block text-red' : 'inline-block'}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>

          <div className="grid gap-8 2xl:grid-cols-[minmax(0,1fr)_auto] 2xl:items-end 2xl:gap-10">
            <div data-hero-fade className="max-w-md">
              <p className="font-display text-xl font-extrabold uppercase tracking-tight md:text-2xl">We build what&apos;s next.</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/70 md:text-base">
                An AI-driven technology company building intelligent products, ambitious ventures, and software beyond
                conventional possibilities.
              </p>
            </div>
            <div data-hero-fade className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <DirButton href="#about" variant="solid" size="lg">
                Explore our world <Arrow />
              </DirButton>
              <a href="#capabilities" className="link-line font-mono text-[12px] uppercase tracking-[0.14em]">
                What we build
              </a>
            </div>
          </div>
        </div>

        {/* Fold composition: a square subdivided by successive halving */}
        <div
          data-hero-art
          aria-hidden
          className="relative mx-3 my-3 aspect-square sm:mx-5 sm:my-5 lg:absolute lg:bottom-6 lg:right-6 lg:m-0 lg:w-[min(38vw,calc(100svh-72px-13vh-24px))]"
        >
          <div data-module data-from="inset(0% 0% 100% 0%)" className="absolute left-0 top-0 h-full w-1/2 overflow-hidden bg-ink">
            <div data-depth="22" className="absolute left-[8%] top-[5%] w-[84%]">
              <Shape data-pop kind="circle" color="white" className="w-full" />
            </div>
            <div data-depth="40" className="absolute bottom-[7%] left-[8%] w-[22%]">
              <Shape data-pop kind="square" color="red" className="w-full" />
            </div>
            <span className="label-mono absolute bottom-[7%] right-[8%] text-[10px] text-white/60">N / 1</span>
          </div>

          <div data-module data-from="inset(0% 100% 0% 0%)" className="absolute left-1/2 top-0 h-1/2 w-1/2 overflow-hidden bg-white">
            <Shape data-sweep kind="quarter-tr" color="blue" className="absolute bottom-0 left-0 w-full origin-bottom-left" />
          </div>

          <div data-module data-from="inset(0% 0% 100% 0%)" className="absolute left-1/2 top-1/2 h-1/2 w-1/4 overflow-hidden bg-red">
            <div data-depth="-18" className="absolute bottom-0 left-0 w-full">
              <Shape data-pop kind="half-top" color="ink" className="w-full origin-bottom" />
            </div>
          </div>

          <div data-module data-from="inset(0% 100% 0% 0%)" className="absolute left-3/4 top-1/2 h-1/4 w-1/4 overflow-hidden bg-blue">
            <div data-depth="30" className="absolute left-[20%] top-[20%] w-[60%]">
              <Shape data-pop kind="circle" color="yellow" className="w-full" />
            </div>
          </div>

          <div data-module data-from="inset(0% 0% 100% 0%)" className="absolute left-3/4 top-3/4 h-1/4 w-1/4 overflow-hidden bg-grey">
            <Shape data-sweep kind="quarter-bl" color="white" className="absolute right-0 top-0 w-full origin-top-right" />
          </div>
        </div>
      </div>
    </section>
  )
}
