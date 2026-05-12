/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'AIAnimator',
      fileName: 'index'
    },
    rollupOptions: {
      external: ['react', 'react-dom']
    }
  }
});
