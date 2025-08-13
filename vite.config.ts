import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
base: '/app-Quit-sex/',// ← 與 GitHub repo 名相同
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    hmr: {
      protocol: 'ws',
      host: '127.0.0.1',
      port: 5173
    },
    overlay: false, // 關閉錯誤覆蓋層
  }
})
