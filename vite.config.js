import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { VITE_API_DOMAIN = '127.0.0.1' } = loadEnv(mode, process.cwd())
  const target = new URL(/^https?:\/\//i.test(VITE_API_DOMAIN)
    ? VITE_API_DOMAIN
    : 'http://' + VITE_API_DOMAIN)
  if (!target.port && !VITE_API_DOMAIN.includes('://')) target.port = '8888'

  return {
    plugins: [react()],
    server: {
      host: true,
      port: 3000,
      proxy: { '/api': { target: target.origin, changeOrigin: true } }
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            utils: ['axios', 'lucide-react']
          }
        }
      }
    }
  }
})
