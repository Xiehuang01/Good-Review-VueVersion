import path from 'path';
import fs from 'fs';
import type { Plugin } from 'vite';
import { WALLPAPERS } from './src/constants/wallpapers';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';


const wallpaperPreload: Plugin = {
  name: 'preload-current-wallpaper',
  transformIndexHtml() {
    return [{
      tag: 'script',
      children: fs.readFileSync(path.resolve(__dirname, 'wallpaper-preload.js'), 'utf8').trim().replace('__FILES__', JSON.stringify(WALLPAPERS.map(w => w.file))),
      injectTo: 'head-prepend',
    }];
  },
};

export default defineConfig(({ mode }) => {
    const isProduction = mode === 'production';
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [vue(), wallpaperPreload],
      base: '/Good-Review-VueVersion/',
      resolve: {
        alias: {
          '@': path.resolve(__dirname, './src'),
        }
      },
      // 支持SPA路由
      build: {
        rollupOptions: {
          output: {
            manualChunks: {
              vendor: ['vue', 'vue-router']
            }
          }
        }
      }
    };
});
