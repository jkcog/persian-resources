import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Static, mostly zero-build site. Vite's only job here is to give the
// dictionary search a clean ESM import of persian-core and to bundle three
// small vanilla-JS entry scripts; there is no framework and no JSX.
export default defineConfig({
  base: '/persian-resources/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        calendar: resolve(__dirname, 'calendar.html'),
        culture: resolve(__dirname, 'culture.html'),
      },
    },
  },
  test: {
    globals: true,
    environment: 'node',
  },
});
