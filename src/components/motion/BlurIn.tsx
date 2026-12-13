import { motion, type HTMLMotionProps } from 'framer-motion'
import { EASE_EXPO } from '../../lib/gsap'

interface Props extends HTMLMotionProps<'div'> {
  delay?: number
  y?: number
}

/** Blur-to-focus entrance used for supporting copy. */
export function BlurIn({ delay = 0, y = 24, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: EASE_EXPO, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
