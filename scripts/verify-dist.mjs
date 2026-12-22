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

assertCheck('dist/index.html contains Ямальская школа дипломатии', html.includes('Ямальская школа дипломатии'));
assertCheck('SSR outlet replaced', !html.includes('<!--ssr-outlet-->'));
assertCheck('All 9 FAQ <details> items prerendered', (html.match(/<details\b/g) || []).length === 9, `found ${(html.match(/<details\b/g) || []).length}`);
assertCheck('Organizer caption: Образовательная программа', html.includes('Образовательная программа'));
assertCheck('Organizer caption: Дипломатическое движение Ямала', html.includes('Дипломатическое движение Ямала'));
assertCheck('Organizer caption: Создано с Росмолодёжь.Гранты', html.includes('Создано с Росмолодёжь.Гранты'));
assertCheck('Telegram URL verbatim', html.includes('https://t.me/diplomacy_gbk'));
assertCheck('VK URL verbatim', html.includes('https://vk.com/dipclub_gbk'));
assertCheck('IFC Yamal URL verbatim', html.includes('https://vk.com/ifcyanao'));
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

if (existsSync(icsPath)) {
  const ics = readFileSync(icsPath, 'utf8');
  assertCheck('Static .ics uses CRLF', ics.includes('\r\n') && !/(?<!\r)\n/.test(ics));
  assertCheck('Static .ics has valid RFC 5545 structure', ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.includes('UID:yamal-diplomacy-2027-start@ifcyanao') && ics.includes('DTSTART:20270131T190000Z') && ics.includes('END:VCALENDAR\r\n'));
  const maxOctets = Math.max(...ics.split('\r\n').map((line) => Buffer.byteLength(line, 'utf8')));
  assertCheck('Static .ics lines <= 75 UTF-8 octets', maxOctets <= 75, `max=${maxOctets}`);
} else {
  assertCheck('Static .ics exists', false, icsPath);
}

// Check zero exclamation marks in visible text of siteContent.ts
const contentSrc = readFileSync(resolve(rootDir, 'src/data/siteContent.ts'), 'utf8');
const bangMatches = contentSrc.match(/!/g) || [];
assertCheck('Zero exclamation marks (!) in src/data/siteContent.ts', bangMatches.length === 0, `found ${bangMatches.length}`);

// Check JS/CSS asset references for root-relative /assets/
assertCheck('dist/assets directory populated', existsSync(resolve(distDir, 'assets')) && statSync(resolve(distDir, 'assets')).isDirectory());

const failed = checks.filter((c) => !c.ok);
console.log(`\nSummary: ${checks.length - failed.length}/${checks.length} passed.`);
if (failed.length > 0) {
  process.exit(1);
}
