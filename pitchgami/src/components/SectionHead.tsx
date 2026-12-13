import type { ReactNode } from 'react'
import { cnx } from '../lib/cnx'

export function SectionHead({
  no,
  en,
  children,
  dark = false,
}: {
  no: string
  en: string
  children: ReactNode
  dark?: boolean
}) {
  return (
    <div className="flex items-start gap-6 md:gap-10">
      <span
        data-reveal
        className={cnx('font-mincho text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-none', dark ? 'text-kin' : 'text-shu')}
      >
        {no}
      </span>
      <div>
        <p data-reveal className={cnx('label', dark ? 'text-washi/60' : 'text-nezumi')}>
          {en}
        </p>
        <h2 data-reveal className="mt-4 max-w-3xl font-mincho text-[clamp(2rem,4.6vw,4.2rem)] font-bold leading-[1.08] tracking-[-0.01em]">
          {children}
        </h2>
      </div>
    </div>
  )
}
