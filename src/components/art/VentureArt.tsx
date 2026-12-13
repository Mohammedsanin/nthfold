import { motion } from 'framer-motion'
import { useState } from 'react'
import { EASE_EXPO } from '../../lib/gsap'

/*
 * Abstract identity panels for each venture. They express a mood through
 * geometry only — no product features are implied.
 */

const C = {
  yellow: '#FFD21F',
  red: '#E92E2B',
  blue: '#304BFF',
  ink: '#0B0B0B',
  white: '#FFFFFF',
  grey: '#A3A6AA',
  coral: '#FF7B5C',
}

const spring = { duration: 0.9, ease: EASE_EXPO }

/** Venture 03 — construction lines and a form that is still being drawn. */
export function TakingShapeArt({ hover }: { hover: boolean }) {
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <g stroke="rgba(255,255,255,0.14)" strokeWidth="1">
        {[120, 210, 300, 390, 480].map((v) => (
          <g key={v}>
            <line x1={v} y1="60" x2={v} y2="540" />
            <line x1="60" y1={v} x2="540" y2={v} />
          </g>
        ))}
      </g>
      <rect
        x="120"
        y="120"
        width="360"
        height="360"
        fill="none"
        stroke={C.grey}
        strokeWidth="2"
        strokeDasharray="12 10"
        className="animate-dash"
      />
      <circle cx="300" cy="300" r="180" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      <g data-par="1.2">
        <g className="animate-spin-slow svg-box" style={{ transformOrigin: '300px 300px', transformBox: 'view-box' }}>
          <path d="M300,120 A180,180 0 0 1 300,480 Z" fill={C.yellow} />
        </g>
      </g>
      <motion.rect
        data-par="2"
        x="120"
        y="390"
        width="90"
        height="90"
        fill={C.blue}
        initial={false}
        animate={{ x: hover ? 210 : 120, y: hover ? 300 : 390 }}
        transition={spring}
      />
      <circle cx="480" cy="120" r="16" fill={C.red} />
      <text x="126" y="108" fill="rgba(255,255,255,0.5)" fontFamily="JetBrains Mono, monospace" fontSize="12" letterSpacing="2">
        03 — DRAFT
      </text>
    </svg>
  )
}

/** Venture 04 — a 4×4 field of quarter circles that turn, like pages unfolding. */
const GRID = [
  [0, 1, 3, 2],
  [3, 2, 0, 1],
  [1, 0, 2, 3],
  [2, 3, 1, 0],
]
const GRID_COLORS = [C.yellow, C.ink, C.red, C.white, C.ink, C.yellow, C.white, C.red, C.red, C.white, C.ink, C.yellow, C.white, C.red, C.yellow, C.ink]

export function UnfoldingArt({ hover }: { hover: boolean }) {
  const [seen, setSeen] = useState(false)
  const s = 120
  const o = 60
  return (
    <motion.svg
      viewBox="0 0 600 600"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      onViewportEnter={() => setSeen(true)}
      viewport={{ once: true, amount: 0.3 }}
    >
      <g data-par="1">
        {GRID.flatMap((row, r) =>
          row.map((rot, c) => {
            const x = o + c * s
            const y = o + r * s
            const i = r * 4 + c
            return (
              <path
                key={i}
                d={`M${x},${y} L${x + s},${y} A${s},${s} 0 0 1 ${x},${y + s} Z`}
                fill={GRID_COLORS[i]}
                className="svg-box"
                style={{
                  transform: `rotate(${seen ? rot * 90 + (hover ? 90 : 0) : rot * 90 - 90}deg)`,
                  opacity: seen ? 1 : 0,
                  transition: `transform 1s cubic-bezier(0.16,1,0.3,1) ${(r + c) * (hover ? 30 : 60)}ms, opacity 0.6s ease ${(r + c) * 60}ms`,
                }}
              />
            )
          }),
        )}
      </g>
    </motion.svg>
  )
}
