import type { CSSProperties, ReactNode } from 'react'
import { cnx } from '../lib/cnx'

/** A torn paper edge: a jittered line across the scene, closed to the bottom. */
function torn(y: number, amp: number, step: number, seed: number) {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  let d = `M0 ${y}`
  for (let x = step; x <= 1200 + step; x += step) d += ` L${x} ${(y + (rnd() - 0.5) * amp * 2).toFixed(1)}`
  return `${d} L1200 800 L0 800 Z`
}

const SCALLOPS = (() => {
  let d = 'M0 340'
  for (let x = 0; x < 1200; x += 80) d += ` Q${x + 40} 292 ${x + 80} 340`
  return `${d} L1200 800 L0 800 Z`
})()

const GRASS = (() => {
  let d = 'M0 800 L0 778'
  for (let x = 10; x <= 1200; x += 10) d += ` L${x} ${x % 20 ? 758 + ((x * 7) % 9) : 782}`
  return `${d} L1200 800 Z`
})()

const CROWD_COLORS = ['#C8371F', '#F7F2E7', '#FFBE27', '#1C1B18', '#F7F2E7']
const CROWD = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: 55 }, (_, k) => {
    const x = 14 + k * 22 + (row % 2) * 11
    const c = CROWD_COLORS[(k * 7 + row * 3) % CROWD_COLORS.length]
    return { x, c, skip: (k * 13 + row * 5) % 11 === 0 }
  }),
)

function Player({ x, y, kit, flip = false, bob }: { x: number; y: number; kit: string; flip?: boolean; bob: 'a' | 'b' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="0" cy="0" rx="40" ry="9" fill="rgba(28,27,24,.18)" />
      <g data-bob={bob}>
        <rect x="-15" y="-72" width="14" height="72" rx="7" fill="#1C1B18" transform="rotate(22 -8 -72)" />
        <rect x="1" y="-72" width="14" height="72" rx="7" fill="#1C1B18" transform="rotate(-28 8 -72)" />
        <rect x="-21" y="-92" width="42" height="28" rx="7" fill="#F7F2E7" />
        <rect x="-41" y="-150" width="14" height="54" rx="7" fill={kit} transform="rotate(32 -34 -150)" />
        <rect x="27" y="-150" width="14" height="54" rx="7" fill={kit} transform="rotate(-38 34 -150)" />
        <rect x="-25" y="-156" width="50" height="70" rx="15" fill={kit} />
        <circle cx="0" cy="-178" r="21" fill="#1C1B18" />
      </g>
    </g>
  )
}

/** Back to front. Each layer is one sheet of cut paper. */
const LAYERS: ReactNode[] = [
  // 0 · sky
  <>
    <rect width="1200" height="800" fill="#FFBE27" />
    <circle cx="880" cy="180" r="112" fill="#FFD25C" />
    <circle cx="880" cy="180" r="72" fill="#FFDD80" />
  </>,
  // 1 · floodlights
  <>
    {[138, 1062].map((x) => (
      <g key={x}>
        <rect x={x - 8} y="110" width="16" height="320" fill="#1C1B18" />
        <rect x={x - 50} y="64" width="100" height="58" rx="5" fill="#1C1B18" />
        {Array.from({ length: 8 }, (_, k) => (
          <rect key={k} x={x - 42 + (k % 4) * 22} y={72 + Math.floor(k / 4) * 24} width="16" height="16" rx="2" fill="#F7F2E7" />
        ))}
      </g>
    ))}
  </>,
  // 2 · far stands
  <path d={SCALLOPS} fill="#F3E9D2" />,
  // 3 · crowd
  <>
    <path
      d="M0 400 L190 400 L190 382 L390 382 L390 366 L810 366 L810 382 L1010 382 L1010 400 L1200 400 L1200 800 L0 800 Z"
      fill="#138A44"
    />
    {CROWD.map((row, r) => (
      <g key={r} data-crowd={String(r % 4)}>
        {row.map((p) => (p.skip ? null : <circle key={p.x} cx={p.x} cy={418 + r * 24} r="8" fill={p.c} />))}
      </g>
    ))}
  </>,
  // 4 · pitch
  <>
    <path d={torn(540, 4, 30, 7)} fill="#1FAF5A" />
    {Array.from({ length: 6 }, (_, k) => (
      <rect key={k} x={k * 200 + 100} y="552" width="100" height="248" fill="#25BB63" />
    ))}
    <g fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.92">
      <line x1="40" y1="566" x2="1160" y2="566" />
      <line x1="600" y1="566" x2="600" y2="800" />
      <ellipse cx="600" cy="690" rx="170" ry="62" />
      <path d="M0 600 L170 600 L138 800" />
      <path d="M1200 600 L1030 600 L1062 800" />
    </g>
  </>,
  // 5 · players and ball
  <>
    <Player x={455} y={772} kit="#C8371F" bob="a" />
    <Player x={800} y={736} kit="#1C1B18" flip bob="b" />
    <ellipse cx="626" cy="760" rx="22" ry="6" fill="rgba(28,27,24,.2)" />
    <g data-hop>
      <circle cx="626" cy="736" r="22" fill="#FFFFFF" stroke="#1C1B18" strokeWidth="3" />
      <path d="M626 726 L635.5 733 L632 744 L620 744 L616.5 733 Z" fill="#1C1B18" />
    </g>
  </>,
  // 6 · torn foreground and cut grass
  <>
    <path d={torn(756, 7, 24, 3)} fill="#F7F2E7" />
    <path d={GRASS} fill="#138A44" />
  </>,
]

export const LAYER_COUNT = LAYERS.length

/**
 * A football stadium made of cut paper, one sheet per layer.
 * Parents move it by targeting [data-tilt], [data-stage] and [data-layer].
 */
export function PaperScene({
  className,
  playing = true,
  stageStyle,
  stageClass,
  layerStyle,
  children,
}: {
  className?: string
  playing?: boolean
  stageStyle?: CSSProperties
  stageClass?: string
  layerStyle?: (i: number) => CSSProperties
  children?: ReactNode
}) {
  return (
    <div className={cnx('relative', className, playing && 'paper-playing')} style={{ perspective: '1800px' }}>
      <div data-tilt className="relative" style={{ transformStyle: 'preserve-3d' }}>
        <div data-stage className={cnx('relative aspect-[3/2] w-full', stageClass)} style={{ transformStyle: 'preserve-3d', ...stageStyle }}>
          {LAYERS.map((layer, i) => (
            <div key={i} data-layer={i} className="absolute inset-0" style={layerStyle?.(i)}>
              <svg
                viewBox="0 0 1200 800"
                preserveAspectRatio="xMidYMid slice"
                className={cnx('size-full overflow-visible', i > 0 && 'paper-shadow')}
                aria-hidden
              >
                {layer}
              </svg>
            </div>
          ))}
          {children}
        </div>
      </div>
    </div>
  )
}
