import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../public/assets/yamal-diplomacy-2027-start.ics');

const encoder = new TextEncoder();

function escapeIcsText(input) {
  return input
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replace(/\r?\n/g, '\\n');
}

function foldIcsLine(line) {
  const maxBytes = 75;
  if (encoder.encode(line).length <= maxBytes) {
    return line;
  }

  const lines = [];
  let current = '';
  let currentBytes = 0;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    const limit = lines.length === 0 ? maxBytes : maxBytes - 1;
    if (currentBytes + charBytes > limit) {
      lines.push(current);
      current = ` ${char}`;
      currentBytes = 1 + charBytes;
    } else {
      current += char;
      currentBytes += charBytes;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines.join('\r\n');
}

const summary = 'Ямальская школа дипломатии — старт приёма заявок';
const description = [
  'Открывается приём заявок в Ямальскую школу дипломатии (4 дня очного интенсива в Губкинском для молодёжи ЯНАО 14–18 лет).',
  'Время старта: 1 февраля 2027 года, 00:00 по времени ЯНАО (UTC+5), это 22:00 мск 31 января 2027 года.',
  'Telegram: https://t.me/diplomacy_gbk',
  'ВКонтакте: https://vk.com/dipclub_gbk',
  'Международный клуб дружбы: https://vk.com/ifcyanao',
].join('\n');

const rawLines = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Yamal School of Diplomacy//RU',
  'CALSCALE:GREGORIAN',
  'METHOD:PUBLISH',
  'BEGIN:VEVENT',
  'UID:yamal-diplomacy-2027-start@ifcyanao',
  'DTSTAMP:20261222T120000Z',
  'SEQUENCE:0',
  'DTSTART:20270131T190000Z',
  'DTEND:20270131T200000Z',
  `SUMMARY:${escapeIcsText(summary)}`,
  `DESCRIPTION:${escapeIcsText(description)}`,
  `LOCATION:${escapeIcsText('https://t.me/diplomacy_gbk')}`,
  'URL:https://t.me/diplomacy_gbk',
  'STATUS:CONFIRMED',
  'BEGIN:VALARM',
  'ACTION:DISPLAY',
  `DESCRIPTION:${escapeIcsText(`Напоминание: ${summary}`)}`,
  'TRIGGER:-PT6H',
  'END:VALARM',
  'END:VEVENT',
  'END:VCALENDAR',
];

const content = `${rawLines.map(foldIcsLine).join('\r\n')}\r\n`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, content, 'utf8');
console.log(`Generated static RFC 5545 ICS: ${outPath} (${Buffer.byteLength(content, 'utf8')} bytes)`);
