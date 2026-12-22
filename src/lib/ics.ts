import { OFFICIAL_URLS, REMINDER_LEADS, type ReminderLeadKey } from '../data/siteContent';

const encoder = new TextEncoder();

export function escapeIcsText(input: string): string {
  return input
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Fold an RFC 5545 content line to at most 75 UTF-8 octets per physical line
 * without ever splitting a multibyte UTF-8 character (e.g. Cyrillic letters).
 */
export function foldIcsLine(line: string): string {
  const maxBytes = 75;
  if (encoder.encode(line).length <= maxBytes) {
    return line;
  }

  const lines: string[] = [];
  let current = '';
  let currentBytes = 0;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    const limit = lines.length === 0 ? maxBytes : maxBytes - 1; // continuation line starts with single space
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

function formatUtcStamp(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const h = String(date.getUTCHours()).padStart(2, '0');
  const min = String(date.getUTCMinutes()).padStart(2, '0');
  const s = String(date.getUTCSeconds()).padStart(2, '0');
  return `${y}${m}${d}T${h}${min}${s}Z`;
}

export function buildReminderCopyText(note?: string): string {
  const trimmed = (note || '').trim();
  const lines = [];
  if (trimmed) {
    lines.push(`Заметка: ${trimmed}`);
  }
  lines.push(
    '1 февраля 2027 года в 00:00 по времени ЯНАО (UTC+5) открывается приём заявок в Ямальскую школу дипломатии (очный интенсив на 4 дня в Губкинском для молодёжи 14–18 лет).'
  );
  lines.push('Официальные каналы:');
  lines.push(`Telegram: ${OFFICIAL_URLS.telegram}`);
  lines.push(`ВКонтакте: ${OFFICIAL_URLS.vk}`);
  lines.push(`Международный клуб дружбы: ${OFFICIAL_URLS.ifcYamal}`);
  return lines.join('\n');
}

export function buildIcsContent(options?: {
  note?: string;
  leadKey?: ReminderLeadKey;
  dtStamp?: Date;
}): string {
  const note = (options?.note || '').trim();
  const leadKey: ReminderLeadKey = options?.leadKey || '1d';
  const lead = REMINDER_LEADS.find((item) => item.key === leadKey) || REMINDER_LEADS[1];
  const dtStamp = formatUtcStamp(options?.dtStamp || new Date('2026-12-22T12:00:00Z'));

  const summary = note
    ? `Ямальская школа дипломатии — ${note}`
    : 'Ямальская школа дипломатии — старт приёма заявок';

  const descriptionLines = [
    'Открывается приём заявок в Ямальскую школу дипломатии (4 дня очного интенсива в Губкинском для молодёжи ЯНАО 14–18 лет).',
    'Время старта: 1 февраля 2027 года, 00:00 по времени ЯНАО (UTC+5), это 22:00 мск 31 января 2027 года.',
  ];
  if (note) {
    descriptionLines.push(`Заметка: ${note}`);
  }
  descriptionLines.push(
    `Telegram: ${OFFICIAL_URLS.telegram}`,
    `ВКонтакте: ${OFFICIAL_URLS.vk}`,
    `Международный клуб дружбы: ${OFFICIAL_URLS.ifcYamal}`
  );

  const rawLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Yamal School of Diplomacy//RU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:yamal-diplomacy-2027-start@ifcyanao',
    `DTSTAMP:${dtStamp}`,
    'SEQUENCE:0',
    'DTSTART:20270131T190000Z',
    'DTEND:20270131T200000Z',
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join('\n'))}`,
    `LOCATION:${escapeIcsText(OFFICIAL_URLS.telegram)}`,
    `URL:${OFFICIAL_URLS.telegram}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`Напоминание: ${summary}`)}`,
    `TRIGGER:${lead.icsTrigger}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${rawLines.map(foldIcsLine).join('\r\n')}\r\n`;
}

export function buildGoogleCalendarUrl(note?: string): string {
  const trimmed = (note || '').trim();
  const title = trimmed
    ? `Ямальская школа дипломатии — ${trimmed}`
    : 'Ямальская школа дипломатии — старт приёма заявок';

  const details = buildReminderCopyText(trimmed);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    // Wall-clock time without trailing Z per Google Calendar ctz specification
    dates: '20270201T000000/20270201T010000',
    ctz: 'Asia/Yekaterinburg',
    details,
    location: OFFICIAL_URLS.telegram,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function triggerIcsDownload(icsContent: string, filename = 'yamal-diplomacy-2027-start.ics'): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
