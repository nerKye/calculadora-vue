import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // caminhos relativos para funcionar no GitHub Pages
  base: './'
})
