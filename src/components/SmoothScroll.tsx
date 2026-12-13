import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { NAV_HEIGHT } from '../lib/config'
import { useIntro } from '../hooks/useIntro'

type Target = HTMLElement | number | string

interface ScrollApi {
  scrollTo: (target: Target) => void
  /** Pause/resume scrolling under a named lock (menu, intro…). */
  setLock: (key: string, locked: boolean) => void
}

const ScrollContext = createContext<ScrollApi>({ scrollTo: () => {}, setLock: () => {} })
export const useSmoothScroll = () => useContext(ScrollContext)

function resolve(target: Target): HTMLElement | number | null {
  if (typeof target === 'number') return target
  if (typeof target === 'string') {
    if (target === '#top' || target === 'top') return 0
    return document.querySelector<HTMLElement>(target)
  }
  return target
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const locks = useRef(new Set<string>())
  const [, force] = useState(0)
  const { ready } = useIntro()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    if (locks.current.size) lenis.stop()
    force((n) => n + 1)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const setLock = useCallback((key: string, locked: boolean) => {
    if (locked) locks.current.add(key)
    else locks.current.delete(key)
    const lenis = lenisRef.current
    if (!lenis) return
    if (locks.current.size) lenis.stop()
    else lenis.start()
  }, [])

  useEffect(() => {
    setLock('intro', !ready)
    document.documentElement.classList.toggle('is-loading', !ready)
    if (ready) requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [ready, setLock])

  const scrollTo = useCallback((target: Target) => {
    const el = resolve(target)
    if (el === null) return
    const lenis = lenisRef.current
    const isTop = el === 0
    const focusTarget = () => {
      if (typeof el === 'number') return
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
    if (lenis) {
      lenis.scrollTo(el, { offset: isTop ? 0 : -NAV_HEIGHT, duration: 1.4, force: true, onComplete: focusTarget })
    } else {
      const top = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
      focusTarget()
    }
  }, [])

  // Route every in-page anchor through the smooth scroller.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const hash = a.getAttribute('href') ?? ''
      if (hash.length < 2) return
      if (hash !== '#top' && !document.querySelector(hash)) return
      e.preventDefault()
      scrollTo(hash)
      if (hash === '#top') history.replaceState(null, '', window.location.pathname)
      else history.replaceState(null, '', hash)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [scrollTo])

  // Refresh trigger positions once web fonts settle (avoids pin offsets).
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  const api = useMemo(() => ({ scrollTo, setLock }), [scrollTo, setLock])
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>
}
