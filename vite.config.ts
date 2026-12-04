import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const productionPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "media-src 'self' https:",
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-content-security-policy',
      apply: 'build',
      transformIndexHtml: () => [{
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: productionPolicy },
        injectTo: 'head-prepend',
      }],
    },
  ],
  base: process.env.VITE_BASE_PATH || '/',
  build: { target: 'es2022', sourcemap: false },
})
