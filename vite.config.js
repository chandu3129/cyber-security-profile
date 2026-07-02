import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = 'cyber-security-profile'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: `/${repoName}/`,
})
