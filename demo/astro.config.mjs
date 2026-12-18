import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
})
