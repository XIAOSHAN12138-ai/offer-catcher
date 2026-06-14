import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 部署：base 设为仓库名
export default defineConfig({
  plugins: [react()],
  base: '/offer-catcher/',
})
