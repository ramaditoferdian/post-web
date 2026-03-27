import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'rewrite-middleware',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.startsWith('/kiosk') && !req.url.includes('.')) {
            req.url = '/kiosk.html'
          } else if (req.url?.startsWith('/kds') && !req.url.includes('.')) {
            req.url = '/kds.html'
          } else if (req.url?.startsWith('/cashier') && !req.url.includes('.')) {
            req.url = '/index.html'
          }
          next()
        })
      }
    }
  ],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, './src/shared'),
      '@cashier': path.resolve(__dirname, './src/cashier'),
      '@kiosk': path.resolve(__dirname, './src/kiosk'),
      '@kds': path.resolve(__dirname, './src/kds'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        cashier: path.resolve(__dirname, 'index.html'),
        kiosk: path.resolve(__dirname, 'kiosk.html'),
        kds: path.resolve(__dirname, 'kds.html'),
      },
    },
  },
})
