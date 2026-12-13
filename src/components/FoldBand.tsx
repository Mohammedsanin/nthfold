import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { cn } from '../lib/cn'
import { FoldStrip } from './GeometricShapes'

/** Section transition: the fold strip unfolds module by module as it scrolls in. */
export function FoldBand({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from('[data-fold]', {
          scaleX: 0,
          transformOrigin: 'left center',
          ease: 'none',
          stagger: 0.15,
          scrollTrigger: { trigger: ref.current, start: 'top 98%', end: 'top 60%', scrub: 0.6 },
        })
      })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className={cn('w-full', className)}>
      <FoldStrip inverted={inverted} className="h-3 md:h-4" />
    </div>
  )
}
