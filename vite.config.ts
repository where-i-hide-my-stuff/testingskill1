import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://where-i-hide-my-stuff.github.io/testingskill1/
// Built files go to /docs and are committed, so Pages can serve them from main.
export default defineConfig({ base: '/testingskill1/', plugins: [react()], build: { outDir: 'docs', emptyOutDir: true } })
