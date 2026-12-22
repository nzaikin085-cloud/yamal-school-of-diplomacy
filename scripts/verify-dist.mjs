import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const htmlPath = resolve(distDir, 'index.html');
const icsPath = resolve(distDir, 'assets/yamal-diplomacy-2027-start.ics');

const checks = [];
function assertCheck(name, condition, detail = '') {
  checks.push({ name, ok: Boolean(condition), detail });
  if (!condition) {
    console.error(`FAIL: ${name}${detail ? ` — ${detail}` : ''}`);
  } else {
    console.log(`PASS: ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

const html = readFileSync(htmlPath, 'utf8');
const contentSrc = readFileSync(resolve(rootDir, 'src/data/siteContent.ts'), 'utf8');

// Core SSR & brand checks
assertCheck('dist/index.html contains Ямальская школа дипломатии', html.includes('Ямальская школа дипломатии'));
assertCheck('SSR outlet replaced', !html.includes('<!--ssr-outlet-->'));
assertCheck('v2 Onest font loaded (no Source Serif 4)', html.includes('Onest') && !html.includes('Source+Serif+4'));
assertCheck('v2 theme-color is #2E1D67', html.includes('content="#2E1D67"'));
assertCheck('No blocking preloader markup', !html.includes('id="preloader"'));

// Exact v2 sections & copy checks
assertCheck('Hero 3-strip title prerendered', html.includes('Ямальская') && html.includes('школа') && html.includes('дипломатии'));
assertCheck('About section + 94 activists survey prerendered', html.includes('Опрос 94 активистов ЯНАО') && html.includes('53%') && html.includes('67%') && html.includes('77%'));
assertCheck('Route 4 steps prerendered', html.includes('Отбор') && html.includes('Очная школа') && html.includes('Своя идея') && html.includes('Продолжение'));
assertCheck('Who section + 14–18 card + quote band prerendered', html.includes('Готов выйти за привычные') && html.includes('14–18') && html.includes('Важно быть готовым включиться'));
assertCheck('Mini-check 3-click quiz prerendered', html.includes('Подойдёт ли тебе школа?'));
assertCheck('All 6 FAQ <details> items prerendered', (html.match(/<details\b/g) || []).length === 6, `found ${(html.match(/<details\b/g) || []).length}`);

// Partner captions & social URLs
assertCheck('Organizer caption: Образовательная программа', html.includes('Образовательная программа'));
assertCheck('Organizer caption: Дипломатическое движение Ямала', html.includes('Дипломатическое движение Ямала'));
assertCheck('Organizer caption: Создано с Росмолодёжь.Гранты', html.includes('Создано с Росмолодёжь.Гранты'));
assertCheck('Telegram URL verbatim', html.includes('https://t.me/diplomacy_gbk'));
assertCheck('VK URL verbatim', html.includes('https://vk.com/dipclub_gbk'));
assertCheck('IFC Yamal URL verbatim', html.includes('https://vk.com/ifcyanao'));

// Banned developer-jargon strings check
const bannedPhrases = [
  'статически без серверной части',
  'локально в браузере',
  'Информационная справка',
  'досье',
];
for (const phrase of bannedPhrases) {
  const inHtml = html.toLowerCase().includes(phrase.toLowerCase());
  const inSrc = contentSrc.toLowerCase().includes(phrase.toLowerCase());
  assertCheck(`Zero banned jargon "${phrase}"`, !inHtml && !inSrc, inHtml || inSrc ? 'found!' : '');
}

// Zero fabricated "Бесплатно" claim
assertCheck('Zero fabricated "Бесплатно" in siteContent.ts or HTML', !contentSrc.toLowerCase().includes('бесплатно') && !html.toLowerCase().includes('бесплатно'));

// Zero exclamation marks in siteContent.ts
const bangMatches = contentSrc.match(/!/g) || [];
assertCheck('Zero exclamation marks (!) in src/data/siteContent.ts', bangMatches.length === 0, `found ${bangMatches.length}`);

// SEO, URL & artifact hygiene
assertCheck('JSON-LD @graph present', html.includes('application/ld+json') && html.includes('"@graph"') && html.includes('OnlineEventAttendanceMode'));
assertCheck('Absolute canonical/og:url', /rel="canonical" href="https:\/\//.test(html) && /property="og:url" content="https:\/\//.test(html));
assertCheck('No __SITE_URL__ leftovers', !html.includes('__SITE_URL__'));
assertCheck('No root-relative /assets/ links in dist/index.html', !/(?:href|src)="\/assets\//.test(html));
assertCheck('No CNAME in project root or dist', !existsSync(resolve(rootDir, 'CNAME')) && !existsSync(resolve(distDir, 'CNAME')) && !existsSync(resolve(rootDir, 'public/CNAME')));
assertCheck('No duplicate logo.png or partner.png in dist/assets', !existsSync(resolve(distDir, 'assets/logo.png')) && !existsSync(resolve(distDir, 'assets/partner.png')));
assertCheck('dist-ssr cleaned up', !existsSync(resolve(rootDir, 'dist-ssr')));
assertCheck('favicon.svg exists', existsSync(resolve(distDir, 'assets/favicon.svg')));
assertCheck('og-image.png exists', existsSync(resolve(distDir, 'assets/og-image.png')));
assertCheck('apple-touch-icon.png exists', existsSync(resolve(distDir, 'assets/apple-touch-icon.png')));
assertCheck('dist/assets directory populated', existsSync(resolve(distDir, 'assets')) && statSync(resolve(distDir, 'assets')).isDirectory());

// Static RFC 5545 .ics verification
if (existsSync(icsPath)) {
  const ics = readFileSync(icsPath, 'utf8');
  assertCheck('Static .ics uses CRLF', ics.includes('\r\n') && !/(?<!\r)\n/.test(ics));
  assertCheck('Static .ics has valid RFC 5545 structure', ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.includes('UID:yamal-diplomacy-2027-start@ifcyanao') && ics.includes('DTSTART:20270131T190000Z') && ics.includes('END:VCALENDAR\r\n'));
  const maxOctets = Math.max(...ics.split('\r\n').map((line) => Buffer.byteLength(line, 'utf8')));
  assertCheck('Static .ics lines <= 75 UTF-8 octets', maxOctets <= 75, `max=${maxOctets}`);
} else {
  assertCheck('Static .ics exists', false, icsPath);
}

const failed = checks.filter((c) => !c.ok);
console.log(`\nSummary: ${checks.length - failed.length}/${checks.length} passed.`);
if (failed.length > 0) {
  process.exit(1);
}
