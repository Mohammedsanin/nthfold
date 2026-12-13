import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReduced } from '../lib/gsap'
import { Seal } from './Seal'

/** Opening: a seal is pressed onto the paper, then the sheet lifts away. */
export function Intro() {
  const [done, setDone] = useState(() => prefersReduced())
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (done) return
      gsap
        .timeline({ onComplete: () => setDone(true) })
        .fromTo('[data-seal]', { scale: 2.6, rotation: -24, autoAlpha: 0 }, { scale: 1, rotation: -5, autoAlpha: 1, duration: 0.42, ease: 'power4.in' })
        .fromTo(root.current, { y: 0 }, { y: 4, duration: 0.05, yoyo: true, repeat: 1 })
        .fromTo('[data-intro-word]', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.05')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.75, ease: 'power4.inOut' }, '+=0.25')
    },
    { scope: root },
  )

  if (done) return null
  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[70] grid place-items-center bg-washi"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="flex flex-col items-center gap-6">
        <span data-seal className="block w-28 opacity-0">
          <Seal className="w-full text-[1.4rem]" />
        </span>
        <span data-intro-word className="label text-sumi opacity-0">
          Pitchgami · Football, unfolded
        </span>
      </div>
    </div>
  )
}
