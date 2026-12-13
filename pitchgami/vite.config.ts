import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// @ts-expect-error plain JavaScript Vercel function
import latestVideos from './api/latest-videos.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Serve the Vercel function locally too
    { name: 'local-api', configureServer: (server) => void server.middlewares.use('/api/latest-videos', latestVideos) },
  ],
})
