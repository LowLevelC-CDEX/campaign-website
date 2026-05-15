import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use base: './' when deploying to GitHub Pages (subpath or static host).
// For Vercel/Netlify at domain root, you can set base: '/' instead.
export default defineConfig({
  plugins: [react()],
  base: './',
})
