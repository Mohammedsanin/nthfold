import { useRef, useState } from 'react'
import icon from '../assets/pitchgami-icon.webp'
import banner from '../assets/pitchgami-banner.webp'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { SectionHead } from './SectionHead'
import { cnx } from '../lib/cnx'

const NOTES = [
  { no: '1', x: 32, y: 70, title: 'The P', text: 'Built from a strip of pitch — touchline, centre circle and goal area included.' },
  { no: '2', x: 44, y: 19, title: 'The paper', text: 'Cream paper laid over green. You always see the material.' },
  { no: '3', x: 58, y: 29, title: 'The ball', text: 'Sitting in the heart of the letter, ready to play.' },
  { no: '4', x: 36, y: 86, title: 'The corner', text: 'A curled-up corner — a reminder that it is all paper.' },
]

export function Mark() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '[data-icon]', start: 'top 75%', once: true } })
          .fromTo('[data-icon]', { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.4, ease: 'power4.inOut' })
          .fromTo('[data-icon] img', { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0)
          .fromTo('[data-dot]', { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2.5)', stagger: 0.15 }, 1.1)
        gsap.fromTo(
          '[data-banner] img',
          { yPercent: -8, scale: 1.15 },
          { yPercent: 8, scale: 1.15, ease: 'none', scrollTrigger: { trigger: '[data-banner]', start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="mark" className="relative border-t border-sumi/10 py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead no="05" en="The mark">
          A letter, <span className="text-pitch-deep">cut from the field.</span>
        </SectionHead>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-6">
            <div data-icon className="relative aspect-square w-full overflow-hidden">
              <img src={icon} alt="The Pitchgami mark: a paper letter P made from a strip of football pitch, with a ball inside" className="size-full" width={1024} height={1024} />
              {NOTES.map((n, i) => (
                <button
                  key={n.no}
                  type="button"
                  data-dot
                  aria-label={`${n.title}: ${n.text}`}
                  aria-pressed={active === i}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(active === i ? null : i)}
                  className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  <span className={cnx('animate-pulse-ring absolute inset-1 rounded-full border-2', active === i ? 'border-shu' : 'border-sumi/60')} />
                  <span
                                        className={cnx(
                      'relative grid size-8 place-items-center rounded-full font-mincho text-sm font-bold transition-colors',
                      active === i ? 'bg-shu text-washi' : 'bg-sumi text-washi',
                    )}
                  >
                    {n.no}
                  </span>
                </button>
              ))}
            </div>
          </figure>

          <ol className="lg:col-span-5 lg:col-start-8">
            {NOTES.map((n, i) => (
              <li
                key={n.no}
                data-reveal
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className={cnx(
                  'flex gap-6 border-t py-6 transition-colors duration-300',
                  active === i ? 'border-shu' : 'border-sumi/15',
                )}
              >
                <span className={cnx('font-mincho text-3xl font-bold transition-colors', active === i ? 'text-shu' : 'text-nezumi')}>
                  {n.no}
                </span>
                <div>
                  <h3 className="font-mincho text-xl font-bold">{n.title}</h3>
                  <p className="mt-2 leading-relaxed text-sumi/75">{n.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure data-banner className="mt-24 overflow-hidden">
          <img src={banner} alt="Pitchgami — Football, unfolded. The wordmark on a folded strip of pitch" className="w-full" width={2000} height={1125} loading="lazy" />
        </figure>
      </div>
    </section>
  )
}
