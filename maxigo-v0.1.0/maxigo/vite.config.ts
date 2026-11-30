import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// base './' lets the same build run on a GitHub Pages sub-path.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt', // a new version waits until the app is reopened, never swaps mid-use
      manifest: {
        name: 'Maxigo', short_name: 'Maxigo', description: 'Label and tag designer for jewellers',
        display: 'standalone', start_url: './', scope: './',
        background_color: '#1F4A3F', theme_color: '#1F4A3F',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,woff2,json}'] },
    }),
  ],
});
