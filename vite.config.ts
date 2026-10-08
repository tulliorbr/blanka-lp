/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { visualizer } from 'rollup-plugin-visualizer';
import { perfPlugin } from './perf.plugin.ts';
import { seoPlugin } from './seo.plugin.ts';

export default defineConfig(({ mode }) => {
  // URL pública do site (canonical, Open Graph, sitemap). Trocar via VITE_SITE_URL quando houver domínio.
  const siteUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL || 'https://blankapsico.com';
  return {
    plugins: [
      react(),
      tailwindcss(),
      seoPlugin(siteUrl),
      perfPlugin(),
      mode === 'analyze' && visualizer({ filename: 'dist/stats.html', gzipSize: true }),
    ],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      css: false,
    },
  };
});
