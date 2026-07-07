import { defineConfig } from 'vite'
import { createHtmlPlugin } from 'vite-plugin-html'
import { fileURLToPath } from 'url'
import { resolve } from 'path'
import { copyFileSync, cpSync } from 'fs'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// CHAT_BOT_STD: apenas a home page com o chatbot (+ painel admin).
export default defineConfig({
  plugins: [
    createHtmlPlugin({
      minify: true,
      pages: [
        { filename: 'index.html', template: 'index.html' },
      ]
    }),
    {
      name: 'copy-static',
      closeBundle() {
        cpSync(resolve(__dirname, 'js'), resolve(__dirname, 'dist/js'), { recursive: true })
        copyFileSync(resolve(__dirname, 'admin.html'), resolve(__dirname, 'dist/admin.html'))
        copyFileSync(resolve(__dirname, 'robots.txt'), resolve(__dirname, 'dist/robots.txt'))
      }
    }
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    open: true
  }
})
