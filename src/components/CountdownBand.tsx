import { ArrowUpRight, CalendarPlus, Clock } from 'lucide-react';
import { COUNTDOWN_COPY, OFFICIAL_URLS, STATIC_ICS_PATH } from '../data/siteContent';
import {
  DAY_FORMS,
  getCountdownParts,
  HOUR_FORMS,
  MINUTE_FORMS,
  pad2,
  pluralRu,
  SECOND_FORMS,
} from '../lib/countdown';
import { buildGoogleCalendarUrl } from '../lib/ics';

interface CountdownBandProps {
  mounted: boolean;
  isExpired: boolean;
  nowMs: number;
  reducedMotion: boolean;
}

export function CountdownBand({ mounted, isExpired, nowMs, reducedMotion }: CountdownBandProps) {
  const parts = mounted ? getCountdownParts(nowMs) : null;
  const googleUrl = buildGoogleCalendarUrl();

  const timerCells = parts
    ? [
        {
          value: String(parts.days).padStart(3, '0'),
          label: pluralRu(parts.days, DAY_FORMS),
        },
        {
          value: pad2(parts.hours),
          label: pluralRu(parts.hours, HOUR_FORMS),
        },
        {
          value: pad2(parts.minutes),
          label: pluralRu(parts.minutes, MINUTE_FORMS),
        },
        // Graft #2: hide ticking seconds column under prefers-reduced-motion: reduce
        ...(!reducedMotion
          ? [
              {
                value: pad2(parts.seconds),
                label: pluralRu(parts.seconds, SECOND_FORMS),
              },
            ]
          : []),
      ]
    : [];

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-title"
      className="bg-paper px-4 pb-12 pt-2 md:px-6 md:pb-16 lg:px-8"
    >
      <div className="on-ink-band mx-auto max-w-[1200px] overflow-hidden rounded-[12px] bg-ink-band text-inverse">
        <div className="h-1 w-full bg-accent" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-8 p-5 md:p-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-8">
          {/* Left narrative column */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[12px] font-medium tracking-[0.02em] text-ink-band-muted sm:text-[13px]">
              <Clock className="h-4 w-4 shrink-0 text-ink-band-accent" strokeWidth={1.5} aria-hidden="true" />
              <span>{COUNTDOWN_COPY.eyebrow}</span>
            </div>

            <h2
              id="countdown-title"
              className="font-display-serif text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-inverse md:text-[32px] lg:text-[36px]"
            >
              {isExpired ? COUNTDOWN_COPY.expiredTitle : COUNTDOWN_COPY.title}
            </h2>

            <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.55] text-ink-band-muted md:text-[16px]">
              {isExpired ? COUNTDOWN_COPY.expiredText : COUNTDOWN_COPY.timezoneNote}
            </p>
          </div>

          {/* Right live timer / post-deadline actions */}
          <div className="lg:col-span-7">
            {isExpired ? (
              <div className="rounded-[8px] border border-ink-band-rule bg-ink-band-raised p-5 md:p-6">
                <p className="mb-4 text-[15px] font-medium leading-[1.5] text-inverse">
                  {COUNTDOWN_COPY.staticFallbackText}
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={OFFICIAL_URLS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-ink-band-accent px-5 py-3 text-[15px] font-medium text-ink-band hover:bg-ink-band-accent-hover sm:w-auto"
                  >
                    <span>{COUNTDOWN_COPY.expiredTelegram}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                  <a
                    href={OFFICIAL_URLS.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-ink-band-accent px-5 py-3 text-[15px] font-medium text-ink-band-accent hover:bg-ink-band sm:w-auto"
                  >
                    <span>{COUNTDOWN_COPY.expiredVk}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <p className="mb-3 font-mono text-[12px] font-medium tracking-[0.02em] text-ink-band-muted sm:text-[13px]">
                  {COUNTDOWN_COPY.remainingLabel}
                </p>

                {!mounted ? (
                  /* SSR and initial hydration emit identical static readout (zero #418/#423 mismatch) */
                  <div className="rounded-[4px] border border-ink-band-rule bg-ink-band-raised px-5 py-6">
                    <p className="tabular-figures font-mono text-[20px] font-medium leading-[1.3] text-inverse md:text-[24px]">
                      {COUNTDOWN_COPY.staticFallbackText}
                    </p>
                  </div>
                ) : (
                  <div
                    role="timer"
                    aria-label="Обратный отсчёт до начала подачи заявок"
                    className={`grid gap-3 md:gap-4 ${
                      reducedMotion ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
                    }`}
                  >
                    {timerCells.map((cell) => (
                      <div
                        key={cell.label}
                        className="rounded-[4px] border border-ink-band-rule bg-ink-band-raised px-3 py-4 text-center md:px-4 md:py-5"
                      >
                        <div className="tabular-figures font-mono text-[28px] font-medium leading-none tracking-[-0.02em] text-inverse md:text-[40px] xl:text-[48px]">
                          {cell.value}
                        </div>
                        <div className="mt-2 text-[12px] font-medium leading-[1.3] tracking-[0.01em] text-ink-band-muted sm:text-[13px]">
                          {cell.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {mounted && reducedMotion && (
                  <p className="mt-3 text-[13px] leading-[1.5] text-ink-band-muted">
                    {COUNTDOWN_COPY.reducedMotionNote}
                  </p>
                )}

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={STATIC_ICS_PATH}
                    download="yamal-diplomacy-2027-start.ics"
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-ink-band-accent px-5 py-3 text-[15px] font-medium text-ink-band hover:bg-ink-band-accent-hover sm:w-auto"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{COUNTDOWN_COPY.ctaPrimary}</span>
                  </a>

                  <a
                    href={OFFICIAL_URLS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-ink-band-accent px-5 py-3 text-[15px] font-medium text-ink-band-accent hover:bg-ink-band-raised sm:w-auto"
                  >
                    <span>{COUNTDOWN_COPY.ctaTelegram}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>

                  <a
                    href={googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1 px-1 text-[14px] font-medium text-ink-band-accent underline decoration-ink-band-rule underline-offset-4 hover:text-ink-band-accent-hover sm:justify-start"
                  >
                    <span>Google Календарь</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                </div>

                <p className="mt-4 max-w-[60ch] text-[13px] leading-[1.5] text-ink-band-muted">
                  {COUNTDOWN_COPY.footNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
