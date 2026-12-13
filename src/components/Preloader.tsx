import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useIntro } from '../hooks/useIntro'
import { EASE_FOLD } from '../lib/gsap'
import { SymbolUnfold } from './SymbolUnfold'

/**
 * A short (~1.5s) first-visit intro: the official symbol unfolds module by module,
 * then the white sheet folds away upward. Skipped for reduced motion and repeat visits.
 */
export function Preloader() {
  const { showIntro, finish } = useIntro()
  const [visible, setVisible] = useState(showIntro)

  useEffect(() => {
    if (!showIntro) return
    const t = window.setTimeout(() => {
      setVisible(false)
      finish()
    }, 1450)
    return () => window.clearTimeout(t)
  }, [showIntro, finish])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading NTHFOLD"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-white"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.9, ease: EASE_FOLD }}
        >
          <motion.div exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.6, ease: EASE_FOLD }}>
            <SymbolUnfold variant="light" className="w-20 md:w-24" delay={0.1} />
          </motion.div>
          <motion.p
            className="label-mono text-ink/70"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Vision beyond reality
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
