import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Async-only Three.js chunk (`vendor-three`) is ~538 kB minified (~133 kB gzip) and never blocks LCP
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)/,
              priority: 30,
            },
            {
              name: 'vendor-motion',
              test: /node_modules[\\/](motion|framer-motion|gsap|@gsap|lenis)/,
              priority: 25,
            },
            {
              name: 'vendor-three',
              test: /node_modules[\\/]three/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
});
