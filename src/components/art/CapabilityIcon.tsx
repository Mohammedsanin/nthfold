/*
 * Geometric capability marks, built only from circles, squares and lines.
 * Each one animates on the parent card's hover (Tailwind `group`).
 */
const T = 'transition-transform duration-700 ease-out-expo svg-box'

export type CapabilityIconKind = 'product' | 'video' | 'saas' | 'software' | 'ml' | 'agents' | 'engineering'

export function CapabilityIcon({ kind, accent }: { kind: CapabilityIconKind; accent: string }) {
  const common = { viewBox: '0 0 80 80', className: 'size-16 md:size-20', 'aria-hidden': true as const, fill: 'none' }
  switch (kind) {
    case 'product': // AI product — a node inside a frame that leaves its frame
      return (
        <svg {...common}>
          <rect x="4" y="4" width="72" height="72" stroke="currentColor" strokeWidth="3" />
          <circle cx="40" cy="40" r="18" fill={accent} className={`${T} group-hover:translate-x-[18px] group-hover:-translate-y-[18px]`} />
          <rect x="4" y="58" width="18" height="18" fill="currentColor" />
        </svg>
      )
    case 'saas': // SaaS — stacked layers that spread
      return (
        <svg {...common}>
          <rect x="10" y="44" width="60" height="14" fill="currentColor" className={`${T} group-hover:translate-y-[12px]`} />
          <rect x="10" y="28" width="60" height="14" fill={accent} />
          <rect x="10" y="12" width="60" height="14" fill="currentColor" className={`${T} group-hover:-translate-y-[8px]`} />
        </svg>
      )
    case 'software': // Custom software — two half circles, an open bracket pair
      return (
        <svg {...common}>
          <path d="M34,8 A32,32 0 0 0 34,72 Z" fill="currentColor" className={`${T} group-hover:-translate-x-[6px]`} />
          <path d="M46,8 A32,32 0 0 1 46,72 Z" fill={accent} className={`${T} group-hover:translate-x-[6px]`} />
          <line x1="40" y1="0" x2="40" y2="80" stroke="currentColor" strokeWidth="3" />
        </svg>
      )
    case 'ml': // AI & ML — a 3×3 field where activation travels
      return (
        <svg {...common}>
          {[0, 1, 2].flatMap((r) =>
            [0, 1, 2].map((c) => {
              const lit = (r + c) % 2 === 0
              return (
                <circle
                  key={`${r}${c}`}
                  cx={14 + c * 26}
                  cy={14 + r * 26}
                  r="10"
                  fill={lit ? accent : 'currentColor'}
                  className={`${T} ${lit ? 'group-hover:scale-[0.5]' : 'group-hover:scale-[1.2]'}`}
                  style={{ transitionDelay: `${(r + c) * 50}ms` }}
                />
              )
            }),
          )}
        </svg>
      )
    case 'agents': // Agents & automation — a satellite orbiting a core
      return (
        <svg {...common}>
          <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
          <rect x="28" y="28" width="24" height="24" fill="currentColor" />
          <g className="transition-transform duration-[1200ms] ease-out-expo group-hover:rotate-[270deg]" style={{ transformOrigin: '40px 40px', transformBox: 'view-box' }}>
            <circle cx="40" cy="10" r="8" fill={accent} />
          </g>
        </svg>
      )
    case 'video': // AI video — a strip of frames advancing past a play mark
      return (
        <svg {...common}>
          <rect x="2" y="14" width="76" height="52" stroke="currentColor" strokeWidth="3" />
          <g className={`${T} group-hover:-translate-x-[22px]`}>
            <rect x="10" y="22" width="16" height="16" fill="currentColor" />
            <rect x="32" y="22" width="16" height="16" fill={accent} />
            <rect x="54" y="22" width="16" height="16" fill="currentColor" />
            <rect x="76" y="22" width="16" height="16" fill={accent} opacity="0" className="transition-opacity duration-700 group-hover:opacity-100" />
          </g>
          <polygon points="34,44 34,60 48,52" fill={accent} className={`${T} group-hover:translate-x-[6px]`} />
          <line x1="10" y1="52" x2="28" y2="52" stroke="currentColor" strokeWidth="3" />
        </svg>
      )
    default: // Digital product engineering — four quarters assembling a circle
      return (
        <svg {...common}>
          <path d="M38,38 L38,6 A32,32 0 0 0 6,38 Z" fill="currentColor" className={`${T} -translate-x-[4px] -translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0`} />
          <path d="M42,38 L42,6 A32,32 0 0 1 74,38 Z" fill={accent} className={`${T} translate-x-[4px] -translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0`} />
          <path d="M38,42 L38,74 A32,32 0 0 1 6,42 Z" fill={accent} className={`${T} -translate-x-[4px] translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0`} />
          <path d="M42,42 L42,74 A32,32 0 0 0 74,42 Z" fill="currentColor" className={`${T} translate-x-[4px] translate-y-[4px] group-hover:translate-x-0 group-hover:translate-y-0`} />
        </svg>
      )
  }
}
