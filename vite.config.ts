import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Hver udgivelse får et id. Det skrives både ind i koden og i version.json,
// så en åben side kan se, at der er kommet en ny version (se src/lib/update.ts).
const BUILD_ID = process.env.GITHUB_SHA ?? String(Date.now())

function versionFile(): Plugin {
  return {
    name: 'version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ id: BUILD_ID }) })
    },
  }
}

// BASE_PATH sættes af GitHub Actions til "/<repo-navn>/" ved udgivelse på GitHub Pages.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  plugins: [react(), versionFile()],
})
