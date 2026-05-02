import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import nodeStdlibBrowser from 'node-stdlib-browser'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Vite 8 / Rolldown resolves axios to dist/browser/axios.cjs, which mixes ESM
// syntax with a .cjs extension and breaks the bundle. Force the ESM build.
//
// Node polyfills: use node-stdlib-browser aliases directly instead of
// vite-plugin-node-polyfills, which sets deprecated `esbuild` /
// `optimizeDeps.esbuildOptions` and spams warnings under Rolldown-based Vite 8.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      ...nodeStdlibBrowser,
      axios: path.resolve(__dirname, 'node_modules/axios/dist/esm/axios.js'),
    },
  },
  define: {
    global: 'globalThis',
  },
})
