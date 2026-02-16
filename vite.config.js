import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const require = createRequire(import.meta.url);
const pkg = require('./package.json');

const pwaPlugin = VitePWA({
  registerType: 'autoUpdate',
  disable: process.env.CAPACITOR === '1',
  manifest: {
    name: 'Good News',
    short_name: 'Good News',
    description: 'Feel-good positive news',
    theme_color: '#0d9488',
    background_color: '#f0fdfa',
    display: 'standalone',
    start_url: '/',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  },
});

export default defineConfig({
  plugins: [react(), pwaPlugin],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version || '0.0.0'),
    __CAPACITOR_BUILD__: JSON.stringify(process.env.CAPACITOR === '1'),
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
