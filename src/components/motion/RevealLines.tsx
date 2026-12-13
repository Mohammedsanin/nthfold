import { motion } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { EASE_EXPO } from '../../lib/gsap'

interface Props {
  lines: ReactNode[]
  as?: ElementType
  id?: string
  className?: string
  lineClassName?: string
  delay?: number
  /** Accessible text for the whole heading. */
  label?: string
}

/** Mask-based, line-by-line heading reveal. */
export function RevealLines({ lines, as: Tag = 'h2', id, className, lineClassName, delay = 0, label }: Props) {
  return (
    <Tag id={id} className={className}>
      {label && <span className="sr-only">{label}</span>}
      <motion.span
        aria-hidden={label ? true : undefined}
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
      >
        {lines.map((line, i) => (
          <span key={i} className={cn('block overflow-hidden pb-[0.06em] -mb-[0.06em]', lineClassName)}>
            <motion.span
              className="block will-change-transform"
              variants={{ hidden: { y: '108%', rotate: 2 }, show: { y: '0%', rotate: 0 } }}
              transition={{ duration: 1, ease: EASE_EXPO, delay: delay + i * 0.09 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
