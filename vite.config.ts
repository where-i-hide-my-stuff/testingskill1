import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Source lives in /app. `npm run build` writes the finished site into the repo root,
// so GitHub Pages can serve it from main (Settings -> Pages -> main, / (root)).
// Project site: https://where-i-hide-my-stuff.github.io/testingskill1/
export default defineConfig({
  base: '/testingskill1/',
  plugins: [react()],
  root: 'app',
  build: { outDir: '..', emptyOutDir: false }
})
