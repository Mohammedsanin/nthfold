import { NTHFOLD_URL, SOCIAL } from '../lib/config'
import { HeroScene } from './HeroScene'
import { Seal } from './Seal'

export function Closing() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-sumi pt-[clamp(5rem,12vw,9rem)] text-washi">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="flex items-start gap-8 lg:col-span-5">
            <p className="tate font-mincho text-[clamp(1.8rem,3.2vw,3rem)] font-bold uppercase leading-[1.4] tracking-[0.12em]">
              <span className="text-kin">Cut. Layer.</span>
              <br />
              Play.
            </p>
            <div className="pt-2">
              <p data-reveal className="label text-washi/50">
                                Made of paper
              </p>
              <p data-reveal className="mt-5 font-mincho text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.1]">
                Football, unfolded<span className="text-shu">.</span>
              </p>
              <p data-reveal className="mt-6 max-w-sm leading-relaxed text-washi/70">
                Pitchgami is an AI video venture, independently developed within the NTHFOLD ecosystem.
              </p>
              <div data-reveal className="mt-8 flex flex-wrap gap-3">
                <a
                  href={NTHFOLD_URL}
                  target="_blank"
                  rel="noopener"
                  className="label inline-flex items-center gap-3 bg-kin px-5 py-4 text-sumi transition-colors hover:bg-washi"
                >
                  Visit NTHFOLD <span aria-hidden>↗</span>
                </a>
                <a
                  href={`${NTHFOLD_URL.replace(/\/$/, '')}/#contact`}
                  target="_blank"
                  rel="noopener"
                  className="label inline-flex items-center gap-3 border border-washi/40 px-5 py-4 transition-colors hover:border-washi hover:bg-washi hover:text-sumi"
                >
                  Get in touch <span aria-hidden>↗</span>
                </a>
              </div>
              {SOCIAL.length > 0 && (
                <ul data-reveal className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Follow Pitchgami">
                  {SOCIAL.map(([name, url]) => (
                    <li key={name}>
                      <a href={url} target="_blank" rel="noopener" className="label text-washi/70 underline-offset-4 hover:text-kin hover:underline">
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <HeroScene mode="scroll" className="w-full" />
          </div>
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)] flex flex-wrap items-center justify-between gap-6 border-t border-washi/15 py-8">
          <div className="flex items-center gap-4">
            <Seal className="w-12 text-[0.55rem]" />
            <p className="label text-[10px] text-washi/50">
              © {year} Pitchgami · An NTHFOLD venture
            </p>
          </div>
          <a href="#top" className="label flex items-center gap-2 text-[10px] text-washi/70 hover:text-kin">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
