import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 5175 para no chocar con los proyectos Dossier (5173 y 5174)
  server: { port: 5175 },
})
