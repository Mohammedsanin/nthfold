import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, MOTION_OK, INTRO_S } from '../lib/gsap'
import { PaperScene } from './PaperScene'

/**
 * The paper stadium, animated.
 * `intro`: the sheets drop in one by one, the exploded stack settles into a scene, then spreads as you scroll past.
 * `scroll`: assembles from an exploded stack as it scrolls into view.
 */
export function HeroScene({ mode, className }: { mode: 'intro' | 'scroll'; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = root.current!
      const stage = el.querySelector<HTMLElement>('[data-stage]')!
      const tilt = el.querySelector<HTMLElement>('[data-tilt]')!
      const layers = gsap.utils.toArray<HTMLElement>('[data-layer]', el)
      const st = { a: 0, s: 0 } // a: assembled-ness inverted (1 = exploded); s: scroll spread

      const render = () => {
        gsap.set(stage, {
          rotationX: 56 * st.a + 18 * st.s,
          rotationZ: -26 * st.a - 4 * st.s,
          scale: 1 - 0.2 * st.a - 0.06 * st.s,
        })
        layers.forEach((l, i) => gsap.set(l, { z: i * (10 + 75 * st.a + 40 * st.s) }))
      }
      render()

      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        st.a = 1
        render()
        if (mode === 'intro') {
          const d = INTRO_S + 0.1
          gsap.fromTo(layers, { y: -90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.13, delay: d })
          gsap.to(st, { a: 0, duration: 1.8, ease: 'power3.inOut', delay: d + 1.1, onUpdate: render })
          ScrollTrigger.create({
            trigger: el,
            start: 'center 45%',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              st.s = self.progress
              render()
            },
          })
        } else {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 95%',
            end: 'center 50%',
            scrub: 0.6,
            onUpdate: (self) => {
              st.a = 1 - self.progress
              render()
            },
          })
        }
        if (window.matchMedia('(hover: hover)').matches) {
          const rx = gsap.quickTo(tilt, 'rotationX', { duration: 1, ease: 'power3.out' })
          const ry = gsap.quickTo(tilt, 'rotationY', { duration: 1, ease: 'power3.out' })
          const move = (e: PointerEvent) => {
            ry((e.clientX / window.innerWidth - 0.5) * 12)
            rx(-(e.clientY / window.innerHeight - 0.5) * 8)
          }
          window.addEventListener('pointermove', move)
          return () => window.removeEventListener('pointermove', move)
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      <PaperScene />
    </div>
  )
}
