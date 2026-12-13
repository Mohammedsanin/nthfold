// Latest uploads from the Pitchgami YouTube channel, read from its public feed (no API key).
// Runs as a Vercel function; vite.config.ts serves the same handler during local development.
const CHANNEL_ID = 'UCnlyeSblREi7_o2lRzmHrXA'
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" }
const decode = (s) => s.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, k) => ENTITIES[k])

export default async function handler(_req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  try {
    const feed = await fetch(FEED, { signal: AbortSignal.timeout(8000) })
    if (!feed.ok) throw new Error(`feed ${feed.status}`)
    const xml = await feed.text()
    const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 4).flatMap(([, entry]) => {
      const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1]
      if (!id) return []
      return {
        id,
        // Drop the trailing hashtags from the upload title
        title: decode(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '').replace(/\s*#\p{L}[\p{L}\p{N}_]*/gu, '').trim(),
        published: entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? '',
        short: entry.includes('/shorts/'),
      }
    })
    // Cached at the edge for 10 minutes, then refreshed in the background
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400')
    res.statusCode = 200
    res.end(JSON.stringify({ videos }))
  } catch {
    res.statusCode = 502
    res.end(JSON.stringify({ videos: [] }))
  }
}
