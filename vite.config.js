import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
base: '/kids-points-tracker/', // ← リポジトリ名に合わせて変更。先頭・末尾のスラッシュ必須
})


