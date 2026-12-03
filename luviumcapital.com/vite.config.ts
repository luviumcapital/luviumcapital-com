import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

// Same pattern as luvium.co.za: the site stays a plain static site (every
// .html file at its own root-relative path, served as-is). This build step
// only compiles the React portfolio-carousel island into one fixed-name
// JS+CSS pair, written straight into the existing js/ and css/ folders.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    outDir: '.',
    emptyOutDir: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: 'src/main.tsx',
      output: {
        entryFileNames: 'js/portfolio-carousel.js',
        chunkFileNames: 'js/portfolio-carousel-[hash].js',
        assetFileNames: 'css/portfolio-carousel[extname]',
      },
    },
  },
});
