import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: 'http://localhost:3000/',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log("sent request to", req.method, req.url)
          })
          proxy.on('proxyRes', (proxyRes, req, res) => {
            console.log("got result from", proxyRes.statusCode, req.url)
          })
        }
      }
    }
  },
  plugins: [react()],
})
