import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'zod', 'lucide-react'],
          three: ['three', '@react-three/fiber'],
        },
      },
    },
  },
})
