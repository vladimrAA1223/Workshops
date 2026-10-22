import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// În dezvoltare, /api/check-image rulează aceeași funcție ca pe Vercel, cu cheia din .env.local.
// Cheia se recitește la fiecare cerere, ca să meargă imediat după ce e lipită în fișier, fără repornire.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/check-image', async (req, res) => {
        const key = loadEnv(server.config.mode, process.cwd(), '').ANTHROPIC_API_KEY
        if (key) process.env.ANTHROPIC_API_KEY = key.trim()
        const { default: handler } = await server.ssrLoadModule('/api/check-image.js')
        await handler(req, res)
      })
    },
  }
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localApi()],
    server: { port: 5173 },
  }
})
