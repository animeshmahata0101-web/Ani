import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use './' for portable static hosting (GitHub Pages + Netlify).
// If deploying to GitHub Pages under a repo subpath and you prefer an absolute base,
// set base to '/<repo-name>/' instead.
export default defineConfig({
  plugins: [react()],
  base: './',
})
