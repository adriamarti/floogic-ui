import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import stylex from '@stylexjs/unplugin';
import { resolve } from 'path';

// Standalone Vite config for the local development playground.
// Kept separate from vite.config.ts so playground code never enters dist/.
export default defineConfig({
  root: resolve(__dirname, 'playground'),
  plugins: [
    react(),
    stylex.vite({
      treeshakeCompensation: false,
      useCSSLayers: true,
      unstable_moduleResolution: {
        type: 'commonJS',
        rootDir: resolve(__dirname, '..'),
      },
    }),
  ],
  resolve: {
    alias: {
      '@floogic/ui': resolve(__dirname, 'src/index.ts'),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
