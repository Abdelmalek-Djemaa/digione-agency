import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The client build produces `dist/` (with a manifest used by the prerender
// step to preload the right language chunk); the SSR build produces
// `dist-ssr/`, which `scripts/prerender.ts` uses to render every page to HTML.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? { outDir: 'dist-ssr', emptyOutDir: true, copyPublicDir: false }
    : { outDir: 'dist', emptyOutDir: true, manifest: true },
  server: { port: 5173 },
  preview: { port: 4173 },
}));
