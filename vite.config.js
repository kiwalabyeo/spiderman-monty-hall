import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

/**
 * Vite configuration
 * @see https://vite.dev/config/
 */
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // @ maps to src/ for clean imports throughout the project
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
