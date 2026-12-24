import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// A static site of five plain pages. Vite bundles persian-core into them.
export default defineConfig({
  base: '/persian-resources/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        calendar: resolve(__dirname, 'calendar.html'),
        about: resolve(__dirname, 'about.html'),
        words: resolve(__dirname, 'words.html'),
        sounds: resolve(__dirname, 'sounds.html'),
      },
    },
  },
  test: {
    globals: true,
    environment: 'node',
  },
});
