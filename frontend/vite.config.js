import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { sharedUi } from '@onyks/shared-ui/vite'

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('onyks-')
        }
      }
    }),
    vueDevTools(),
    sharedUi(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8113',
        changeOrigin: true
      },
      '/files': {
        target: 'http://localhost:8113',
        changeOrigin: true
      }
    }
  }
})
