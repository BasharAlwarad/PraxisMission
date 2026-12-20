import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base so the built app works from any subfolder (e.g. GitHub Pages project sites).
  base: './',
  plugins: [react(), tailwindcss()],
})
