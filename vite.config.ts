import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const DEFAULT_SITE_URL = 'https://nzaikin085-cloud.github.io/yamal-school-of-diplomacy/';

function normalizeSiteUrl(raw?: string): string {
  const value = (raw || '').trim() || DEFAULT_SITE_URL;
  return value.endsWith('/') ? value : `${value}/`;
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || env.VITE_SITE_URL);

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-site-url',
        transformIndexHtml(html) {
          return html.replaceAll('__SITE_URL__', siteUrl);
        },
      },
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
