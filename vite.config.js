import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'braise-bot.svg',
        'apple-touch-icon.png',
        'braise-bot-favicon.png',
        'braise-bot-icon-192.png',
        'braise-bot-icon-152.png',
        'braise-bot-iphone-icon.png'
      ],
      manifest: {
        name: 'Braise & Bot',
        short_name: 'Braise & Bot',
        description: 'Family heirloom recipes, event meal planner, and AI Sous-Chef with dietary guardrails.',
        theme_color: '#C85A32',
        background_color: '#FAF6F0',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: '/braise-bot-icon-152.png',
            sizes: '152x152',
            type: 'image/png'
          },
          {
            src: '/apple-touch-icon.png',
            sizes: '180x180',
            type: 'image/png'
          },
          {
            src: '/braise-bot-iphone-icon.png',
            sizes: '180x180',
            type: 'image/png'
          },
          {
            src: '/braise-bot-icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
});
