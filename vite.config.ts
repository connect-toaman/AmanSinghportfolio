import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-lib': ['three'],
          'r3f-ecosystem': ['@react-three/fiber', '@react-three/drei'],
          'animation': ['gsap', 'lenis'],
          'router': ['react-router-dom'],
        },
      },
    },
  },
});
