import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from './lib/gsap'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Name } from './components/Name'
import { Concept } from './components/Concept'
import { Gallery } from './components/Gallery'
import { Spirit } from './components/Spirit'
import { Mark } from './components/Mark'
import { Closing } from './components/Closing'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: { offset: -64 } })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 36 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
      })
    })
  })

  return (
    <>
      <a href="#main" className="skip-link label">
        Skip to content
      </a>
      <Intro />
      <Nav />
      <main id="main">
        <Hero />
        <Name />
        <Concept />
        <Gallery />
        <Spirit />
        <Mark />
      </main>
      <Closing />
    </>
  )
}
