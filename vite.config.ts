import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { slideFolders } from './vite/slideFolders.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), slideFolders()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
