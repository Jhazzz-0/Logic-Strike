import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitLab Pages under subpath, set env VITE_BASE='/<project>/' in CI/CD.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/'
})
