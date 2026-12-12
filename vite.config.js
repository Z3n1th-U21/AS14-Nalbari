import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps every asset path relative, so the build works at
// https://<user>.github.io/<any-repo-name>/ without editing this file.
export default defineConfig({
  plugins: [react()],
  base: './',
})
