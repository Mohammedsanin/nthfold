import { motion } from 'framer-motion'
import { NAV_ITEMS, siteConfig } from '../lib/config'
import { EASE_EXPO } from '../lib/gsap'
import { Shape } from './GeometricShapes'
import { Wordmark } from './Logo'
import { SplitChars } from './motion/SplitChars'
import { FoldBand } from './FoldBand'
import { useSmoothScroll } from './SmoothScroll'

export function Footer() {
  const { scrollTo } = useSmoothScroll()
  return (
    <footer className="relative overflow-hidden bg-ink-logo text-white">
      <FoldBand inverted />
      <div className="container-x pb-10 pt-20 md:pt-28">
        <p className="display text-[clamp(3rem,12.5vw,15rem)] leading-[0.84]">
          <SplitChars text="Vision" className="block" />
          <SplitChars text="beyond" className="block text-yellow" delay={0.1} />
          <span className="block">
            <SplitChars text="reality" delay={0.2} />
            <span className="text-red">.</span>
          </span>
        </p>

        <div className="mt-20 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark variant="dark" lazy className="w-[200px]" />
            <p className="label-mono mt-6 text-white/60">Vision beyond reality.</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label-mono mb-5 text-white/45">Index</p>
            <ul className="grid gap-2.5">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="group inline-flex items-center gap-2 text-lg font-semibold">
                    <span aria-hidden className="size-1.5 scale-0 bg-yellow transition-transform duration-500 ease-out-expo group-hover:scale-100" />
                    <span className="-translate-x-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            {siteConfig.social.length > 0 && (
              <>
                <p className="label-mono mb-5 text-white/45">Follow</p>
                <ul className="grid gap-2.5">
                  {siteConfig.social.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line text-lg font-semibold">
                        {s.label} <span aria-hidden>↗</span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="flex md:col-span-2 md:justify-end">
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="group relative grid size-24 place-items-center overflow-hidden border-2 border-white/80 transition-colors duration-500 hover:border-yellow"
              aria-label="Back to top"
            >
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-yellow transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
              <span aria-hidden className="relative w-12 transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
                <Shape kind="half-top" color="white" className="w-full transition-colors duration-500 group-hover:bg-ink" />
                <span className="mx-auto block h-5 w-[3px] bg-white transition-colors duration-500 group-hover:bg-ink" />
              </span>
            </button>
          </div>
        </div>

        <motion.div
          className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE_EXPO }}
        >
          <p className="label-mono text-white/55">© 2026 NTHFOLD. All rights reserved.</p>
          <p className="label-mono text-white/40">AI · Video · SaaS · Software · Ventures</p>
        </motion.div>
      </div>
    </footer>
  )
}
