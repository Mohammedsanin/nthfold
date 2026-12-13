import { useRef } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { SectionHead } from './SectionHead'

const PARTS = [
  { en: 'Pitch', jp: 'Word one', note: 'The field of play' },
  { en: 'Origami', jp: 'Word two', note: 'The Japanese art of paper' },
  { en: 'Pitchgami', jp: 'The name', note: 'Football, made of paper' },
]

export function Name() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const ori = root.current!.querySelector<HTMLElement>('[data-ori]')!
        gsap
          .timeline({
            scrollTrigger: { trigger: '[data-morph]', start: 'top 80%', end: 'top 25%', scrub: 0.8, invalidateOnRefresh: true },
          })
          .fromTo('[data-strike]', { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'none' })
          .fromTo(
            ori,
            { maxWidth: () => ori.scrollWidth + 2, yPercent: 0, rotation: 0, autoAlpha: 1 },
            { maxWidth: 0, yPercent: 70, rotation: 14, autoAlpha: 0, duration: 0.5, ease: 'power2.in' },
            0.3,
          )
          .fromTo('[data-gap]', { width: '0.3em' }, { width: '0em', duration: 0.5, ease: 'power2.in' }, 0.3)
          .fromTo('[data-morph-jp]', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.8)
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-strike]', { scaleX: 1 })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="name" className="relative border-t border-sumi/10 py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead no="01" en="The name">
          Football, <span className="text-pitch-deep">meet paper.</span>
        </SectionHead>

        <ol className="mt-16 grid gap-px bg-sumi/15 md:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-label="Pitch plus origami equals Pitchgami">
          {PARTS.map((p, i) => (
            <li key={p.en} className="contents">
              <div data-reveal className={i === 2 ? 'bg-sumi p-8 text-washi' : 'bg-washi p-8'}>
                <p className={i === 2 ? 'label text-kin' : 'label text-shu'}>
                  {p.jp}
                </p>
                <p className="mt-6 font-mincho text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-none">{p.en}</p>
                <p className={i === 2 ? 'label mt-4 text-washi/60' : 'label mt-4 text-nezumi'}>{p.note}</p>
              </div>
              {i < 2 && (
                <div aria-hidden className="grid place-items-center bg-washi px-6 py-3 font-mincho text-4xl text-nezumi">
                  {i === 0 ? '+' : '='}
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* The two words merge into one */}
        <div className="mt-24 text-center">
          <p
            data-morph
            aria-label="Pitch, origami — Pitchgami"
            className="flex items-baseline justify-center whitespace-nowrap font-mincho text-[clamp(2.6rem,9.5vw,10rem)] font-extrabold leading-none tracking-[-0.02em]"
          >
            <span aria-hidden className="text-pitch-deep">PITCH</span>
            <span aria-hidden data-gap className="inline-block w-[0.3em]" />
            <span aria-hidden data-ori className="relative inline-block overflow-hidden text-nezumi/70">
              ORI
              <span
                data-strike
                className="absolute left-0 top-[52%] h-[0.07em] w-full origin-left bg-shu"
                style={{ transform: 'scaleX(0)' }}
              />
            </span>
            <span aria-hidden>GAMI</span>
          </p>
          <p data-morph-jp className="label mt-6 text-[clamp(0.8rem,1.4vw,1.1rem)] tracking-[0.5em] text-shu">
            Football, made of paper
          </p>
        </div>

        <div className="mx-auto mt-20 grid max-w-5xl gap-10 md:grid-cols-2">
          <p data-reveal className="font-mincho text-xl leading-relaxed">
            <span className="text-shu">Origami</span> is the Japanese art of paper — <em>kami</em> means paper, and in
            compounds it softens to <em>gami</em>.
          </p>
          <p data-reveal className="text-[1.05rem] leading-relaxed text-sumi/75">
            Pitchgami keeps the paper and puts the pitch in front of it. The name is the whole idea in one word: a football
            pitch, made of paper — cut, layered and brought to life.
          </p>
        </div>
      </div>
    </section>
  )
}
