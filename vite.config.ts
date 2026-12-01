import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        partners: resolve(__dirname, 'partners/index.html'),
        reviews: resolve(__dirname, 'reviews/index.html'),
        services: resolve(__dirname, 'services/index.html'),
        pricing: resolve(__dirname, 'pricing/index.html'),
        portfolio: resolve(__dirname, 'portfolio/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
      },
    },
  },
});
