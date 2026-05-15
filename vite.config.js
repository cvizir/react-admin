import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // 在這裡設定你想要的 Port 號
    strictPort: true, // 如果 3000 被佔用，直接報錯而不是自動切換到下一個 Port
  },
})
