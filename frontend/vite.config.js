import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Use this for Tailwind CSS integration

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    // 1. React Plugin for Fast Refresh
    react(), 
    // 2. Tailwind CSS Plugin
    tailwindcss(),
  ],
})