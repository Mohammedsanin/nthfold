import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../lib/gsap'
import { POSTS } from '../lib/posts'
import { INSTAGRAM_URL, YOUTUBE_URL } from '../lib/config'
import { SectionHead } from './SectionHead'
import { LatestVideos } from './LatestVideos'

const FIRST = 6
const TILT = ['-rotate-1', 'rotate-1', '-rotate-[0.5deg]']
const TAPE = ['bg-kin/90', 'bg-pitch/80', 'bg-shu/80']

export function Gallery() {
  const [all, setAll] = useState(false)
  const posts = all ? POSTS : POSTS.slice(0, FIRST)

  // The page gets taller when more posts appear, so scroll positions need recalculating.
  useEffect(() => {
    if (all) ScrollTrigger.refresh()
  }, [all])

  return (
    <section id="gallery" className="relative border-t border-sumi/10 py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead no="03" en="The gallery">
          Fresh from <span className="text-pitch-deep">@pitchgami.</span>
        </SectionHead>
        <p data-reveal className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-sumi/75">
          Players, clubs, tactics and transfers. The newest videos from YouTube, plus highlights from Instagram.
        </p>

        <LatestVideos />

        <h3 className="mt-20 font-mincho text-2xl font-bold">From Instagram</h3>
        <ul className="mt-10 grid grid-cols-[minmax(0,400px)] justify-center gap-x-8 gap-y-14 sm:grid-cols-[repeat(2,minmax(0,400px))] xl:grid-cols-[repeat(3,minmax(0,400px))]">
          {posts.map((p, i) => {
            const url = `https://www.instagram.com/${p.kind}/${p.code}/`
            const label = `${p.kind === 'reel' ? 'Reel' : 'Post'} · ${p.date}`
            return (
              <li key={p.code} className={`mx-auto w-full max-w-[400px] transition-transform duration-500 hover:rotate-0 ${TILT[i % 3]}`}>
                <div className="relative bg-white p-2 shadow-[0_24px_40px_-24px_rgba(28,27,24,.5)]">
                  <span aria-hidden className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 ${TAPE[i % 3]}`} />
                  {/* header (54px) + 4:5 media; the likes and comments area is cropped off */}
                  <div className="@container">
                    <div className="h-[calc(54px+125cqw)] overflow-hidden">
                      <iframe
                        src={`${url}embed/`}
                        title={`Pitchgami on Instagram, ${label}`}
                        loading="lazy"
                        scrolling="no"
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        className="h-[calc(100%+260px)] w-full border-0"
                      />
                    </div>
                  </div>
                  <a href={url} target="_blank" rel="noopener" className="label flex items-center justify-between px-2 pb-2 pt-4 text-[10px] hover:text-shu">
                    <span className="text-nezumi">{label}</span>
                    <span>
                      Open <span aria-hidden>↗</span>
                    </span>
                  </a>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {!all && POSTS.length > FIRST && (
            <button type="button" onClick={() => setAll(true)} className="label cursor-pointer bg-sumi px-5 py-4 text-washi transition-colors hover:bg-pitch-deep">
              Show all {POSTS.length} posts
            </button>
          )}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="label border border-sumi px-5 py-4 transition-colors hover:bg-sumi hover:text-washi">
            Follow on Instagram <span aria-hidden>↗</span>
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener" className="label border border-sumi px-5 py-4 transition-colors hover:bg-sumi hover:text-washi">
            Watch on YouTube <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
