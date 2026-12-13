import { motion } from 'framer-motion'
import { cn } from '../lib/cn'
import { EASE_EXPO } from '../lib/gsap'
import { SYMBOL_SRC } from './Logo'

/**
 * Animates the official symbol by revealing its five modules in sequence, each one
 * "unfolding" from its fold line. Every layer is the original image file, clipped —
 * the mark itself is never redrawn.
 */
const MODULES = [
  { from: 'inset(0% 50% 100% 0%)', to: 'inset(0% 50% 0% 0%)' }, // large half
  { from: 'inset(0% 50% 50% 50%)', to: 'inset(0% 0% 50% 50%)' }, // yellow quarter
  { from: 'inset(50% 25% 100% 50%)', to: 'inset(50% 25% 0% 50%)' }, // red eighth
  { from: 'inset(50% 25% 25% 75%)', to: 'inset(50% 0% 25% 75%)' }, // blue
  { from: 'inset(75% 0% 100% 75%)', to: 'inset(75% 0% 0% 75%)' }, // grey
]

interface Props {
  variant?: 'light' | 'dark'
  play?: boolean
  delay?: number
  stagger?: number
  duration?: number
  className?: string
  label?: string
  /** Replay on every viewport entry instead of on mount. */
  inView?: boolean
}

export function SymbolUnfold({
  variant = 'light',
  play = true,
  delay = 0,
  stagger = 0.14,
  duration = 0.55,
  className,
  label,
  inView = false,
}: Props) {
  const src = SYMBOL_SRC[variant]
  const total = delay + stagger * (MODULES.length - 1) + duration
  const trigger = inView ? { whileInView: 'on', viewport: { once: true, amount: 0.6 } } : { animate: play ? 'on' : 'off' }

  return (
    <motion.div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('relative aspect-square', className)}
      initial="off"
      {...trigger}
    >
      {MODULES.map((m, i) => (
        <motion.img
          key={i}
          src={src}
          alt=""
          width={640}
          height={640}
          draggable={false}
          className="absolute inset-0 h-full w-full select-none"
          variants={{ off: { clipPath: m.from }, on: { clipPath: m.to } }}
          transition={{ duration, ease: EASE_EXPO, delay: delay + i * stagger }}
        />
      ))}
      {/* Seamless final frame once every module has landed. */}
      <motion.img
        src={src}
        alt=""
        width={640}
        height={640}
        draggable={false}
        className="absolute inset-0 h-full w-full select-none"
        variants={{ off: { opacity: 0 }, on: { opacity: 1 } }}
        transition={{ duration: 0.01, delay: total }}
      />
    </motion.div>
  )
}
