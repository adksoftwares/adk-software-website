import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

const spaRoutes = [
  'about',
  'services',
  'products',
  'smartpos',
  'portfolio',
  'technology',
  'process',
  'faq',
  'contact',
  'privacy-policy',
  'terms-and-conditions',
  'terms',
  'refund-policy',
]

function copySpaRouteShells() {
  return {
    name: 'copy-spa-route-shells',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const indexHtml = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtml)) return

      const html = fs.readFileSync(indexHtml, 'utf8')
      for (const route of spaRoutes) {
        fs.writeFileSync(path.join(distDir, `${route}.html`), html, 'utf8')
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    copySpaRouteShells(),
  ],
})
