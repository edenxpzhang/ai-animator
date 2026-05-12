/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'AIAnimatorReact',
      fileName: 'index'
    },
    rollupOptions: {
      external: ['react', 'react-dom', '@ai-animator/core']
    }
  },
  plugins: [
    react(),
    dts()
  ],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
