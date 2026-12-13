import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap'
import { SectionHead } from './SectionHead'

/* ── Shadow-box art: each array item is one sheet, back to front ── */

function tornBand(y: number, seed: number, fill: string) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280), s / 233280)
  let d = `M0 ${y}`
  for (let x = 16; x <= 416; x += 16) d += ` L${x} ${(y + (rnd() - 0.5) * 14).toFixed(1)}`
  return <path d={`${d} L400 300 L0 300 Z`} fill={fill} />
}

function arch(i: number, fill: string) {
  const r = (400 - 2 * i) / 2
  const top = r + 30 + i * 0.5
  return <path d={`M0 0 H400 V300 H${400 - i} V${top} A${r} ${r} 0 0 0 ${i} ${top} V300 H0 Z`} fill={fill} />
}

function rosette(R: number, bumps: number, amp: number, fill: string) {
  const pts = Array.from({ length: 180 }, (_, k) => {
    const t = (k / 180) * Math.PI * 2
    const r = R + amp * Math.cos(bumps * t)
    return `${(200 + r * Math.cos(t)).toFixed(1)},${(140 + r * Math.sin(t)).toFixed(1)}`
  })
  return <polygon points={pts.join(' ')} fill={fill} />
}

const BALL = (cx: number, cy: number, r: number) => (
  <>
    <circle cx={cx} cy={cy} r={r} fill="#fff" stroke="#1C1B18" strokeWidth="3" />
    <circle cx={cx} cy={cy} r={r * 0.38} fill="#1C1B18" />
  </>
)

const ART: Record<string, ReactNode[]> = {
  craft: [
    <rect width="400" height="300" fill="#FFBE27" />,
    tornBand(118, 11, '#F7F2E7'),
    tornBand(170, 5, '#1FAF5A'),
    tornBand(224, 17, '#138A44'),
    <>
      <line x1="24" y1="64" x2="376" y2="64" stroke="#1C1B18" strokeWidth="3" strokeDasharray="12 9" />
      <text x="40" y="52" fontSize="34" fill="#1C1B18">✂</text>
    </>,
  ],
  depth: [
    <>
      <rect width="400" height="300" fill="#1FAF5A" />
      <rect x="0" y="190" width="400" height="110" fill="#25BB63" />
      {BALL(200, 215, 16)}
    </>,
    arch(150, '#138A44'),
    arch(110, '#C8371F'),
    arch(70, '#FFBE27'),
    arch(30, '#F7F2E7'),
  ],
  story: [
    <rect width="400" height="300" fill="#FFBE27" />,
    <>
      <path d="M150 170 L120 300 L160 280 L185 300 L200 180 Z" fill="#138A44" />
      <path d="M250 170 L280 300 L240 280 L215 300 L200 180 Z" fill="#1FAF5A" />
    </>,
    rosette(112, 16, 9, '#F7F2E7'),
    rosette(86, 12, 7, '#C8371F'),
    <circle cx="200" cy="140" r="62" fill="#F7F2E7" />,
    BALL(200, 140, 34),
  ],
}

const CARDS = [
  {
    key: 'craft',
    word: 'Craft',
    kicker: 'Made to look made',
    text: 'Hand-cut edges, visible grain, a little imperfection. Nothing in a Pitchgami frame pretends to be anything but paper.',
  },
  {
    key: 'depth',
    word: 'Depth',
    kicker: 'Paper on paper',
    text: 'Layers cast real shadows, so every scene reads like a shadow box: a stadium you feel you could reach into.',
  },
  {
    key: 'story',
    word: 'Story',
    kicker: 'Moments, not stats',
    text: 'Football told as stories — the goals, rivalries and characters people remember, rebuilt in paper.',
  },
]

export function Spirit() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-box]').forEach((box, i) => {
          gsap.fromTo(
            box.querySelectorAll('[data-sheet]'),
            { y: -60, rotation: (k: number) => (k % 2 ? 4 : -4), autoAlpha: 0 },
            {
              y: 0,
              rotation: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: 'back.out(1.5)',
              stagger: 0.12,
              delay: i * 0.15,
              scrollTrigger: { trigger: box, start: 'top 82%', once: true },
            },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="spirit" className="relative py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead no="04" en="The spirit">
          Three ideas, <span className="text-shu">cut into every frame.</span>
        </SectionHead>

        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          {CARDS.map((c, i) => (
            <article key={c.key} className="group">
              <div data-box className="relative aspect-[4/3] overflow-hidden bg-sumi shadow-[0_30px_50px_-30px_rgba(28,27,24,.5)]">
                {ART[c.key].map((sheet, k) => (
                  <div key={k} data-sheet className="absolute inset-0">
                    <svg
                      viewBox="0 0 400 300"
                      preserveAspectRatio="xMidYMid slice"
                      className={k > 0 ? 'box-layer paper-shadow size-full overflow-visible' : 'box-layer size-full'}
                      style={{ '--d': k } as React.CSSProperties}
                      aria-hidden
                    >
                      {sheet}
                    </svg>
                  </div>
                ))}
              </div>
              <p className="label mt-8 text-nezumi">
                {String(i + 1).padStart(2, '0')} · {c.kicker}
              </p>
              <h3 className="mt-3 font-mincho text-[clamp(2.4rem,3.6vw,3.4rem)] font-extrabold leading-none transition-colors group-hover:text-shu">
                {c.word}
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-sumi/75">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
