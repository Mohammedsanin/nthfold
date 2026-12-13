import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import { PaperScene } from './PaperScene'
import { SectionHead } from './SectionHead'
import { cnx } from '../lib/cnx'

const STEPS = [
  {
    word: 'Cut',
    kicker: 'Step one',
    title: 'Every scene starts as paper.',
    text: 'Sky, floodlights, stands, pitch, players. Each one is a separate cut-out, with its own edge and its own texture.',
  },
  {
    word: 'Layer',
    kicker: 'Step two',
    title: 'Stack it into a stadium.',
    text: 'Put the sheets on top of each other and the scene gets depth. Shadows fall between the layers, like a shadow box you could reach into.',
  },
  {
    word: 'Play',
    kicker: 'Step three',
    title: 'Then press play.',
    text: 'AI video sets the paper world in motion: the crowd rises, the players run, the ball moves. Football stories, frame by frame.',
  },
]

const STAGE = [
  'rotateX(58deg) rotateZ(-30deg) scale(0.74)',
  'rotateX(24deg) rotateZ(-8deg) scale(0.9)',
  'rotateX(0deg) rotateZ(0deg) scale(1)',
]
const GAP = [70, 26, 4]

function Timecode({ running }: { running: boolean }) {
  const [f, setF] = useState(0)
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setF((v) => v + 1), 1000 / 24)
    return () => window.clearInterval(id)
  }, [running])
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <span className="tabular-nums">
      00:{pad(Math.floor(f / 1440) % 60)}:{pad(Math.floor(f / 24) % 60)}:{pad(f % 24)}
    </span>
  )
}

export function Concept() {
  const root = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)

  useGSAP(
    () => {
      root.current!.querySelectorAll<HTMLElement>('[data-step]').forEach((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => self.isActive && setStep(i),
        }),
      )
    },
    { scope: root },
  )

  const playing = step === 2
  // Small screens have less headroom, so the sheets sit closer together.
  const spread = window.matchMedia('(max-width: 1023px)').matches ? 0.4 : 1

  return (
    <section ref={root} id="concept" className="relative bg-kinari/60 py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead no="02" en="The concept">
          Football, rebuilt in <span className="text-pitch-deep">cut paper.</span>
        </SectionHead>

        <div className="mt-16 lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Scene */}
          <div className="sticky top-16 z-10 -mx-5 h-[44svh] bg-[#ece4d3] px-5 py-4 lg:order-2 lg:top-[14vh] lg:mx-0 lg:h-[72vh] lg:bg-transparent lg:p-0">
            <div className="relative grid h-full place-items-center">
              <div className="relative w-[min(100%,560px)]">
                <PaperScene
                  playing={playing}
                  stageClass="scene-3d"
                  stageStyle={{ transform: STAGE[step] }}
                  layerStyle={(i) => ({ transform: `translateZ(${i * GAP[step] * spread}px)`, transition: 'transform 1.3s var(--ease-fold)' })}
                />

                {/* Viewfinder */}
                <div className={cnx('scene-fade pointer-events-none absolute -inset-4', playing ? 'opacity-100' : 'opacity-0')}>
                  {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((c) => (
                    <span key={c} className={cnx('absolute size-6 border-sumi', c)} />
                  ))}
                  <span className="label absolute -top-7 left-0 flex items-center gap-2 text-[10px]">
                    <span className="animate-blink size-2 rounded-full bg-shu" /> Rec
                  </span>
                  <span className="label absolute -top-7 right-0 text-[10px]">
                    <Timecode running={playing} />
                  </span>
                </div>
              </div>

              <p className="label absolute bottom-0 left-0 flex items-center gap-3 text-[10px] text-nezumi lg:bottom-4">
                <span className="font-mincho text-base normal-case tracking-normal text-shu">{STEPS[step].word}</span>
                {String(step + 1).padStart(2, '0')} / 03
              </p>
            </div>
          </div>

          {/* Steps */}
          <ol className="relative lg:order-1">
            {STEPS.map((s, i) => (
              <li
                key={s.word}
                data-step
                className={cnx(
                  'flex min-h-[70svh] items-center border-l py-16 pl-8 transition-colors duration-500 lg:min-h-[80vh]',
                  step === i ? 'border-shu' : 'border-sumi/15',
                )}
              >
                <div className={cnx('transition-opacity duration-500', step === i ? 'opacity-100' : 'opacity-35')}>
                  <p className="flex items-baseline gap-4">
                    <span className="font-mincho text-[clamp(3.2rem,6vw,5.5rem)] font-extrabold leading-none text-shu">{s.word}</span>
                    <span className="label text-nezumi">{s.kicker}</span>
                  </p>
                  <h3 className="mt-6 font-mincho text-[clamp(1.8rem,3vw,2.6rem)] font-bold">{s.title}</h3>
                  <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-sumi/75">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
