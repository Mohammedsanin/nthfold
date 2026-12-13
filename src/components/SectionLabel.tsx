import { motion } from 'framer-motion'
import { cn } from '../lib/cn'
import { EASE_EXPO } from '../lib/gsap'

export function SectionLabel({ index, label, className, tone = 'dark' }: { index: string; label: string; className?: string; tone?: 'dark' | 'light' }) {
  return (
    <motion.p
      className={cn('label-mono flex items-center gap-3', tone === 'light' ? 'text-white' : 'text-ink', className)}
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.8, ease: EASE_EXPO }}
    >
      <span aria-hidden className="inline-block size-2.5 bg-yellow" />
      <span>
        {index} <span className="opacity-50">/</span> {label}
      </span>
    </motion.p>
  )
}
