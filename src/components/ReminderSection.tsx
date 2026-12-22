import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CalendarPlus,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Send,
  Users,
} from 'lucide-react';
import {
  DEADLINE_MS,
  REMINDER_COPY,
  REMINDER_LEADS,
  type ReminderLeadKey,
} from '../data/siteContent';
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  buildReminderCopyText,
  triggerIcsDownload,
} from '../lib/ics';

const STORAGE_KEY = 'yamal_diplomacy_reminder_v1';

interface ReminderSectionProps {
  mounted: boolean;
  isExpired: boolean;
  nowMs: number;
}

const CHANNEL_ICONS = [Send, MessageCircle, Users] as const;

export function ReminderSection({ mounted, isExpired, nowMs }: ReminderSectionProps) {
  const [note, setNote] = useState('');
  const [leadKey, setLeadKey] = useState<ReminderLeadKey>('1d'); // Default: 31 Jan 2027 18:00 UTC+5
  const [submitted, setSubmitted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [icsStatus, setIcsStatus] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { note?: string; leadKey?: ReminderLeadKey };
        if (typeof parsed.note === 'string') setNote(parsed.note);
        if (parsed.leadKey && REMINDER_LEADS.some((item) => item.key === parsed.leadKey)) {
          setLeadKey(parsed.leadKey);
        }
      }
    } catch {
      // Ignore storage errors (private mode, blocked storage)
    }
  }, []);

  const isLeadPast = (offsetMs: number) => {
    if (!mounted) return false;
    return nowMs >= DEADLINE_MS - offsetMs;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setCopyStatus('idle');
    setIcsStatus('');

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ note: note.trim(), leadKey }));
      } catch {
        // Ignore storage write errors
      }
    }
  };

  const copyTextContent = buildReminderCopyText(note);
  const googleUrl = buildGoogleCalendarUrl(note);

  const handleDownloadIcs = () => {
    const ics = buildIcsContent({
      note,
      leadKey,
      dtStamp: mounted ? new Date(nowMs) : undefined,
    });
    const ok = triggerIcsDownload(ics);
    setIcsStatus(
      ok
        ? 'Файл .ics сформирован. Если загрузка не началась во встроенном браузере, используй Google Календарь или скопируй текст выше.'
        : 'Не удалось запустить загрузку файла. Используй Google Календарь или скопируй текст напоминания.'
    );
  };

  const handleCopy = async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(copyTextContent);
        setCopyStatus('copied');
        return;
      } catch {
        // Fall through to textarea fallback
      }
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = copyTextContent;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopyStatus(copied ? 'copied' : 'error');
    } catch {
      setCopyStatus('error');
    }
  };

  const selectedLead = REMINDER_LEADS.find((item) => item.key === leadKey) || REMINDER_LEADS[1];

  return (
    <section
      id="reminder"
      aria-labelledby="reminder-title"
      className="bg-paper py-12 md:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="max-w-[68ch]">
          <p className="tabular-figures font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
            {REMINDER_COPY.index} / {REMINDER_COPY.eyebrow}
          </p>
          <h2
            id="reminder-title"
            className="font-display-serif mt-2 text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-ink md:text-[32px] xl:text-[36px]"
          >
            {REMINDER_COPY.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-ink-secondary">
            {isExpired ? REMINDER_COPY.subtitleExpired : REMINDER_COPY.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Local Reminder Constructor */}
          <div className="rounded-[12px] border border-rule bg-card p-5 md:p-6 lg:col-span-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="reminder-note"
                    className="mb-1.5 flex items-baseline justify-between gap-2 text-[14px] font-medium text-ink"
                  >
                    <span>{REMINDER_COPY.noteLabel}</span>
                    <span className="text-[12px] font-normal text-ink-muted">
                      {REMINDER_COPY.noteOptional}
                    </span>
                  </label>
                  <input
                    id="reminder-note"
                    type="text"
                    value={note}
                    maxLength={120}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder={REMINDER_COPY.notePlaceholder}
                    className="min-h-[48px] w-full rounded-[4px] border border-border-control bg-surface px-3 py-2.5 text-[15px] text-ink placeholder:text-ink-muted focus:border-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reminder-lead"
                    className="mb-1.5 block text-[14px] font-medium text-ink"
                  >
                    {REMINDER_COPY.leadLabel}
                  </label>
                  <select
                    id="reminder-lead"
                    value={leadKey}
                    onChange={(event) => setLeadKey(event.target.value as ReminderLeadKey)}
                    className="min-h-[48px] w-full rounded-[4px] border border-border-control bg-surface px-3 py-2.5 text-[15px] text-ink focus:border-accent"
                  >
                    {REMINDER_LEADS.map((option) => {
                      const past = isLeadPast(option.triggerOffsetMs);
                      return (
                        <option key={option.key} value={option.key} disabled={past}>
                          {option.label}
                          {past ? ' (время прошло)' : ''}
                        </option>
                      );
                    })}
                  </select>
                  {isExpired && (
                    <p className="mt-2 text-[13px] leading-[1.45] text-warning">
                      {REMINDER_COPY.expiredLeadHint}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium text-inverse hover:bg-accent-hover active:bg-accent-active sm:w-auto"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{REMINDER_COPY.submitLabel}</span>
                  </button>
                </div>

                <p className="text-[13px] leading-[1.5] text-ink-muted">
                  {REMINDER_COPY.privacyHint}
                </p>
              </form>
            ) : (
              <div aria-live="polite">
                <div className="flex items-start gap-3 rounded-[4px] border border-success bg-success-bg p-4 text-success">
                  <Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <div>
                    <h3 className="text-[17px] font-semibold leading-[1.3]">
                      {REMINDER_COPY.thankYouTitle}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.5]">
                      Выбранное время: {selectedLead.whenText}.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[15px] leading-[1.55] text-ink-secondary">
                  {REMINDER_COPY.thankYouText}
                </p>

                {/* Graft #4: overflow-safe copyable <pre> */}
                <pre className="reminder-pre mt-4 rounded-[4px] border border-border-control bg-sunken p-4 font-mono text-[13px] leading-[1.55] text-ink">
                  {copyTextContent}
                </pre>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium text-inverse hover:bg-accent-hover sm:w-auto"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{REMINDER_COPY.downloadIcs}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-border-control bg-card px-5 py-3 text-[15px] font-medium text-ink hover:bg-raised sm:w-auto"
                  >
                    {copyStatus === 'copied' ? (
                      <Check className="h-4 w-4 shrink-0 text-success" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>
                      {copyStatus === 'copied' ? REMINDER_COPY.copiedText : REMINDER_COPY.copyText}
                    </span>
                  </button>
                </div>

                {icsStatus && (
                  <p role="status" className="mt-3 text-[13px] leading-[1.5] text-accent">
                    {icsStatus}
                  </p>
                )}

                {copyStatus === 'error' && (
                  <p role="status" className="mt-3 text-[13px] leading-[1.5] text-error">
                    {REMINDER_COPY.copyFailedText}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule pt-4 text-[14px]">
                  <a
                    href={googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 font-medium text-accent underline decoration-accent-border underline-offset-4 hover:text-accent-hover sm:min-h-0"
                  >
                    <span>{REMINDER_COPY.googleCalendar}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-ink-secondary hover:text-ink sm:min-h-0"
                  >
                    <Edit3 className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{REMINDER_COPY.editButton}</span>
                  </button>
                </div>

                <p className="mt-3 text-[12px] leading-[1.5] text-ink-muted">
                  {REMINDER_COPY.yandexNote}
                </p>
              </div>
            )}
          </div>

          {/* Right: 3 verified official channels */}
          <div id="channels" className="scroll-mt-24 space-y-4 lg:col-span-6">
            <h3 className="text-[18px] font-semibold leading-[1.3] text-ink md:text-[20px]">
              {REMINDER_COPY.channelsTitle}
            </h3>

            {REMINDER_COPY.channels.map((channel, idx) => {
              const Icon = CHANNEL_ICONS[idx];
              return (
                <article
                  key={channel.href}
                  className="editorial-card flex flex-col justify-between gap-4 rounded-[8px] border border-rule bg-card p-5 hover:border-rule-strong sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-accent-border bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-[16px] font-semibold leading-[1.35] text-ink">
                        {channel.name}
                      </h4>
                      <p className="mt-1 text-[14px] leading-[1.5] text-ink-secondary">
                        {channel.description}
                      </p>
                    </div>
                  </div>

                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-border-control bg-surface px-4 py-2 text-[14px] font-medium text-ink hover:bg-raised sm:w-auto"
                  >
                    <span>{channel.cta}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">, откроется в новой вкладке</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
