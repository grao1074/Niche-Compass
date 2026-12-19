import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Absolute base so nested pages (/matches/, /compare/ …) load their assets correctly.
// Keep in step with BASE_PATH in src/seo.ts.
export default defineConfig({
  base: '/Niche-Compass/',
  plugins: [react()]
})
