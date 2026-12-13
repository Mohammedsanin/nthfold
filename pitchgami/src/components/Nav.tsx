import { useEffect, useState } from 'react'
import icon from '../assets/pitchgami-icon.webp'
import { NAV, NTHFOLD_URL } from '../lib/config'
import { cnx } from '../lib/cnx'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={cnx(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled ? 'border-b border-sumi/10 bg-washi/90 backdrop-blur-sm' : 'border-b border-transparent',
      )}
    >
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" aria-label="Pitchgami — back to top">
          <img src={icon} alt="" width={36} height={36} className="size-9" />
          <span className="flex flex-col leading-none">
            <span className="font-mincho text-lg font-extrabold tracking-wide">Pitchgami</span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-nezumi">Football, unfolded</span>
          </span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="group flex items-baseline gap-2 text-sm">
                <span className="font-mincho text-xs font-bold text-shu">{n.no}</span>
                <span className="font-mincho text-base font-bold transition-colors group-hover:text-shu">{n.en}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={NTHFOLD_URL}
          target="_blank"
          rel="noopener"
          className="label flex items-center gap-2 border border-sumi px-3 py-2 text-[10px] transition-colors hover:bg-sumi hover:text-washi"
        >
          NTHFOLD <span aria-hidden>↗</span>
        </a>
      </nav>
    </header>
  )
}
