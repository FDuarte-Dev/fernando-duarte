import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// The site is served from https://fduarte-dev.github.io/fernando-duarte/,
// so every asset URL needs the repository name as its base path.
export default defineConfig({
  base: '/fernando-duarte/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
