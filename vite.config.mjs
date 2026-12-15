import { defineConfig } from 'vite'
import { readFile } from 'node:fs/promises'

// Serve the built HTML intact. Vite normally extracts inline modules and
// injects a development client, which would break the file when offline.
export default defineConfig({
  server: { watch: { ignored: ['**/.check/**'] } },
  plugins: [{
    name: 'standalone-rose',
    configureServer(server) {
      server.middlewares.use('/Rosa-Eterna.html', async (_request, response, next) => {
        try {
          const html = await readFile(new URL('./dist/Rosa-Eterna.html', import.meta.url))
          response.setHeader('Content-Type','text/html; charset=utf-8')
          response.setHeader('Cache-Control','no-store')
          response.end(html)
        } catch(error) {
          next(error)
        }
      })
    }
  }]
})
