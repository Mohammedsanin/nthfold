import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../lib/gsap'

type Video = { id: string; title: string; published: string; short: boolean }

const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

function Card({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false)
  return (
    <li className="bg-white p-2 shadow-[0_24px_40px_-24px_rgba(28,27,24,.5)]">
      <div className="relative aspect-[9/16] overflow-hidden bg-sumi">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${video.title}`} className="group size-full cursor-pointer">
            <img
              // oar2 is the vertical frame YouTube keeps for Shorts
              src={`https://i.ytimg.com/vi/${video.id}/${video.short ? 'oar2' : 'hqdefault'}.jpg`}
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
              }}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-shu text-washi transition-transform group-hover:scale-110">
              ▶
            </span>
          </button>
        )}
      </div>
      <p className="label px-1 pt-3 text-[10px] text-nezumi">{date(video.published)}</p>
      <p className="line-clamp-2 px-1 pb-1 pt-2 text-sm font-bold leading-snug">{video.title}</p>
    </li>
  )
}

/** Newest YouTube uploads. Renders nothing if the feed can't be reached. */
export function LatestVideos() {
  const [videos, setVideos] = useState<Video[]>([])

  useEffect(() => {
    const ctrl = new AbortController()
    fetch('/api/latest-videos', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: { videos: Video[] }) => setVideos(data.videos))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  // The page gets taller once videos arrive, so scroll positions need recalculating.
  useEffect(() => {
    if (videos.length) ScrollTrigger.refresh()
  }, [videos])

  if (!videos.length) return null
  return (
    <div className="mt-16">
      <h3 className="font-mincho text-2xl font-bold">Latest videos</h3>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
        {videos.map((v) => (
          <Card key={v.id} video={v} />
        ))}
      </ul>
    </div>
  )
}
