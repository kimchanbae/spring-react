import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/,
    exclude: []
  },

  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx'
      }
    }
  },
  server: {
    port: 3000,
    host: '127.0.0.1',
    proxy: {
      '/frontend': {
        // docker 환경
        target: 'http://127.0.0.1:9000',
        
        // 로컬 환경
        // target: 'http://127.0.0.1:9001',
        changeOrigin: true,
        // secure: false
      }
    }
  }
})
