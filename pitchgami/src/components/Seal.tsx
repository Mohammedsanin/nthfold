import { cnx } from '../lib/cnx'

/** A vermilion hanko-style seal. */
export function Seal({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cnx(
        'inline-grid aspect-square place-content-center text-center tracking-[0.04em] rounded-[6%] border-[3px] border-washi/70 bg-shu p-[8%] font-mincho font-extrabold leading-[1.02] text-washi outline outline-[3px] outline-shu',
        className,
      )}
      style={{ boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)' }}
    >
      <span className="block">PITCH</span>
      <span className="block">GAMI</span>
    </span>
  )
}
