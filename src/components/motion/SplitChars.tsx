import { motion } from 'framer-motion'
import { EASE_EXPO } from '../../lib/gsap'

/** Character-by-character rise, triggered when it scrolls into view. */
export function SplitChars({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {Array.from(text).map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block whitespace-pre"
            variants={{ hidden: { y: '110%' }, show: { y: '0%' } }}
            transition={{ duration: 0.9, ease: EASE_EXPO, delay: delay + i * 0.025 }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.span>
    </span>
  )
}
