/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'AIAnimatorCore',
      fileName: 'index'
    },
    rollupOptions: {
      external: ['nanoid']
    }
  },
  plugins: [dts()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
