import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

export default defineConfig({
  plugins: [
    vue(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      // ③ 配置图标存放的文件夹
      symbolId: 'icon-[name]'
    })
  ],
  resolve: {
    alias: {
      // ② 配置别名：@ 指向 src 文件夹
      '@': path.resolve(process.cwd(), './src')
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:10086',
        changeOrigin: true,
        // 关键：把开头 /api 删掉
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  //scss全局变量配置
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/variable.scss" as *;`
      }
    }
  }
})
