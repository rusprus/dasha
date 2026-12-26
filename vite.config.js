import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        offer: fileURLToPath(new URL('./offer.html', import.meta.url)),
        segments: fileURLToPath(new URL('./segments.html', import.meta.url)),
      },
    },
  },
})
