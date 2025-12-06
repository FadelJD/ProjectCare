import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  optimizeDeps: {
    exclude: ['convex/_generated']
  },
  esbuild: {
    loader: 'tsx',
    include: /.*\.(jsx?|tsx?)$/,
    exclude: [],
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true
    }
  }
})

