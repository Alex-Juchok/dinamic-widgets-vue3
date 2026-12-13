import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: './', 
  build: {
      outDir: 'dist',
      emptyOutDir: true,
      rolldownOptions: {
      external: ['uibuilder'],
      output: {
        globals: {
          uibuilder: 'window.uibuilder'
        }
      }
    },
    // На всякий случай дублируем для старых версий rollup, если Vite переключится
    rollupOptions: {
      external: ['uibuilder'],
      output: {
        globals: {
          uibuilder: 'window.uibuilder'
        }
      }
    }
  },
  server: {
    port: 3000,
    cors: true
  }
})
