import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const ssrDir = resolve(rootDir, 'dist-ssr');
const htmlPath = resolve(distDir, 'index.html');
const ssrEntryPath = resolve(ssrDir, 'entry-server.js');

const DEFAULT_SITE_URL = 'https://nzaikin085-cloud.github.io/yamal-school-of-diplomacy/';

function normalizeSiteUrl(raw) {
  const value = (raw || '').trim() || DEFAULT_SITE_URL;
  return value.endsWith('/') ? value : `${value}/`;
}

if (!existsSync(htmlPath)) {
  throw new Error(`Missing client build at ${htmlPath}`);
}
if (!existsSync(ssrEntryPath)) {
  throw new Error(`Missing SSR bundle at ${ssrEntryPath}`);
}

const rawEnvUrl = process.env.VITE_SITE_URL;
if (!rawEnvUrl) {
  console.warn(
    `[prerender] VITE_SITE_URL is not set; using fallback ${DEFAULT_SITE_URL} for canonical/OG URLs.`
  );
}
const siteUrl = normalizeSiteUrl(rawEnvUrl);

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

let html = readFileSync(htmlPath, 'utf8');
if (!html.includes('<!--ssr-outlet-->')) {
  throw new Error('Could not find <!--ssr-outlet--> placeholder in dist/index.html');
}

html = html.replace('<!--ssr-outlet-->', appHtml);
html = html.replaceAll('__SITE_URL__', siteUrl);

writeFileSync(htmlPath, html, 'utf8');
rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `[prerender] Injected ${Buffer.byteLength(appHtml, 'utf8')} bytes of SSR HTML into dist/index.html (SITE_URL=${siteUrl}) and cleaned dist-ssr/.`
);
