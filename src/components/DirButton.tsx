import { useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { cn } from '../lib/cn'

type Side = 'left' | 'right' | 'top' | 'bottom'
type Variant = 'solid' | 'outline' | 'yellow' | 'light'

const VARIANT: Record<Variant, { base: string; fill: string; hoverText: string }> = {
  solid: { base: 'bg-ink text-white border-ink', fill: 'bg-yellow', hoverText: 'text-ink' },
  outline: { base: 'bg-transparent text-ink border-ink', fill: 'bg-yellow', hoverText: 'text-ink' },
  yellow: { base: 'bg-yellow text-ink border-yellow', fill: 'bg-ink', hoverText: 'text-yellow' },
  light: { base: 'bg-transparent text-white border-white', fill: 'bg-yellow', hoverText: 'text-ink' },
}

function nearestSide(e: ReactMouseEvent<HTMLElement>): Side {
  const r = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - r.left
  const y = e.clientY - r.top
  const d = { left: x, right: r.width - x, top: y, bottom: r.height - y }
  return (Object.keys(d) as Side[]).reduce((a, b) => (d[a] < d[b] ? a : b))
}

interface Props {
  children: ReactNode
  href?: string
  external?: boolean
  type?: 'button' | 'submit'
  variant?: Variant
  className?: string
  disabled?: boolean
  onClick?: (e: ReactMouseEvent<HTMLElement>) => void
  size?: 'md' | 'lg'
  ariaLabel?: string
}

/** Button/link whose fill enters from — and leaves toward — the pointer's side. */
export function DirButton({
  children,
  href,
  external,
  type = 'button',
  variant = 'solid',
  className,
  disabled,
  onClick,
  size = 'md',
  ariaLabel,
}: Props) {
  const [side, setSide] = useState<Side>('left')
  const [on, setOn] = useState(false)
  const ref = useRef<HTMLElement | null>(null)
  const v = VARIANT[variant]
  const horizontal = side === 'left' || side === 'right'

  const handlers = {
    onMouseEnter: (e: ReactMouseEvent<HTMLElement>) => {
      setSide(nearestSide(e))
      setOn(true)
    },
    onMouseLeave: (e: ReactMouseEvent<HTMLElement>) => {
      setSide(nearestSide(e))
      setOn(false)
    },
    onFocus: () => setOn(true),
    onBlur: () => setOn(false),
  }

  const cls = cn(
    'group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap border font-mono uppercase tracking-[0.14em] transition-colors duration-500 ease-out-expo',
    size === 'lg' ? 'h-14 px-7 text-[13px]' : 'h-11 px-5 text-[12px]',
    v.base,
    on && v.hoverText,
    disabled && 'pointer-events-none opacity-60',
    className,
  )

  const inner = (
    <>
      <span
        aria-hidden
        className={cn('absolute inset-0 -z-10 transition-transform duration-500 ease-out-expo', v.fill)}
        style={{
          transformOrigin: side,
          transform: on ? 'scale(1,1)' : horizontal ? 'scale(0,1)' : 'scale(1,0)',
        }}
      />
      {children}
    </>
  )

  if (href) {
    return (
      <a
        ref={(el) => {
          ref.current = el
        }}
        href={href}
        aria-label={ariaLabel}
        className={cls}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...handlers}
      >
        {inner}
      </a>
    )
  }
  return (
    <button
      ref={(el) => {
        ref.current = el
      }}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={cls}
      {...handlers}
    >
      {inner}
    </button>
  )
}

/** The arrow glyph used across CTAs; nudges diagonally on hover. */
export function Arrow({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5', className)}>
      ↗
    </span>
  )
}
