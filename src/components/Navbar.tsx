import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { NAV_ITEMS } from '../lib/config'
import { cn } from '../lib/cn'
import { EASE_EXPO, EASE_FOLD } from '../lib/gsap'
import { Arrow, DirButton } from './DirButton'
import { Shape } from './GeometricShapes'
import { Wordmark } from './Logo'
import { useSmoothScroll } from './SmoothScroll'

const ids = NAV_ITEMS.map((n) => n.id)

export function Navbar() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { setLock, scrollTo } = useSmoothScroll()

  // Close the menu first, then scroll once the scroll lock has been released.
  const goFromMenu = (e: MouseEvent<HTMLElement>, hash: string) => {
    e.preventDefault()
    setOpen(false)
    window.setTimeout(() => {
      scrollTo(hash)
      history.replaceState(null, '', hash)
    }, 60)
  }
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setLock('menu', open)
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const first = menuRef.current?.querySelector<HTMLElement>('a')
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a, button'))
        const all = [toggleRef.current!, ...items]
        const idx = all.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && idx <= 0) {
          e.preventDefault()
          all[all.length - 1].focus()
        } else if (!e.shiftKey && idx === all.length - 1) {
          e.preventDefault()
          all[0].focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setLock])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 h-[72px] bg-white transition-[border-color] duration-500',
        'border-b',
        scrolled || open ? 'border-ink/10' : 'border-transparent',
      )}
    >
      <nav aria-label="Primary" className="container-x flex h-full items-center justify-between gap-6">
        <a href="#top" className="shrink-0" aria-label="NTHFOLD — back to top" onClick={() => setOpen(false)}>
          <Wordmark className="w-[136px] md:w-[150px]" />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="group relative flex items-center gap-2 py-2 text-[13px] font-semibold uppercase tracking-[0.08em]"
                >
                  <span
                    aria-hidden
                    className={cn(
                      'size-1.5 bg-yellow transition-transform duration-500 ease-out-expo',
                      isActive ? 'scale-100' : 'scale-0 group-hover:scale-100',
                    )}
                  />
                  <span className={cn('transition-transform duration-500 ease-out-expo', isActive ? 'translate-x-0' : '-translate-x-3.5 group-hover:translate-x-0')}>
                    {item.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <DirButton href="#contact" variant="outline" className="max-md:hidden">
            Let&apos;s Talk <Arrow />
          </DirButton>
          <button
            ref={toggleRef}
            type="button"
            className="relative grid size-11 place-items-center border border-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={cn(
                  'absolute left-0 h-[2px] w-full bg-ink transition-all duration-500 ease-out-expo',
                  open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-[2px] bg-ink transition-all duration-500 ease-out-expo',
                  open ? 'top-1/2 w-full -translate-y-1/2 -rotate-45' : 'bottom-0 top-auto w-3',
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col justify-between overflow-y-auto bg-white lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: EASE_FOLD }}
          >
            <ul className="container-x pt-8">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id} className="overflow-hidden border-b border-ink/10">
                  <motion.a
                    href={`#${item.id}`}
                    onClick={(e) => goFromMenu(e, `#${item.id}`)}
                    className="flex items-baseline justify-between gap-4 py-4"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 + i * 0.06 }}
                  >
                    <span className="display text-[clamp(2.1rem,10vw,4.5rem)]">{item.label}</span>
                    <span className="label-mono text-ink/50">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="container-x pb-8 pt-10">
              <DirButton href="#contact" variant="yellow" size="lg" className="w-full" onClick={(e) => goFromMenu(e, '#contact')}>
                Let&apos;s Talk <Arrow />
              </DirButton>
              <div aria-hidden className="mt-8 grid h-20 grid-cols-[2fr_1fr_1fr] items-end gap-0">
                {[
                  <Shape key="a" kind="half-top" color="blue" className="w-full" />,
                  <Shape key="b" kind="square" color="red" className="w-full" />,
                  <Shape key="c" kind="quarter-tl" color="yellow" className="w-full" />,
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.4 + i * 0.08 }}
                  >
                    {s}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
