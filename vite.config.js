import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: 'hello_world',  // Replace with your actual repo name
  plugins: [react()],
})