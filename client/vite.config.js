import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    // The .NET app serves these files
    outDir: '../MyConsoleApp/wwwroot',
    emptyOutDir: true,
  },
  server: {
    // While running "npm run dev", send API calls to the .NET app
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
