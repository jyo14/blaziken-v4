import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  publicDir: 'public',
  base: '/blaziken-v4/',
  build: {
    outDir: 'dist',
  },
})
