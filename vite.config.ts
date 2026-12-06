import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://where-i-hide-my-stuff.github.io/testingskill1/
export default defineConfig({ base: '/testingskill1/', plugins: [react()] })
