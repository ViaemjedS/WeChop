import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {
  viteMockServe
} from 'vite-plugin-mock'
import path from 'path'


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    viteMockServe({
      mockPath: 'mock',
      localEnabled: true,
    }),
    {
      name: 'fix-js-content-type',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript')
          }
          next()
        })
      }
    }
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      'imgs': path.resolve(__dirname, 'public/imgs') // 添加图片目录别名
      
    }
  },
  css: {
    postcss: {
      config: true, // 启用PostCSS配置
    },
  },
  server: {
    port: 5173,
    host: true,
    headers: {
      'X-Content-Type-Options': 'nosniff',
    },
  }
})