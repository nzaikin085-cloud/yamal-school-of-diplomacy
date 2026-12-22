import { ArrowUpRight, CalendarPlus, Clock } from 'lucide-react';
import {
  COUNTDOWN_COPY,
  OFFICIAL_URLS,
  STATIC_ICS_PATH,
} from '../data/siteContent';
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

export function CountdownBand({
  mounted,
  isExpired,
  nowMs,
  reducedMotion,
}: CountdownBandProps) {
  const parts = mounted && !isExpired ? getCountdownParts(nowMs) : null;
  const googleUrl = buildGoogleCalendarUrl();
  const marqueeLabel = isExpired
    ? COUNTDOWN_COPY.marqueeTextExpired
    : COUNTDOWN_COPY.marqueeText;

  const tiles = [
    {
      value: parts ? String(parts.days).padStart(2, '0') : '--',
      label: parts ? pluralRu(parts.days, DAY_FORMS) : 'дней',
    },
    {
      value: parts ? pad2(parts.hours) : '--',
      label: parts ? pluralRu(parts.hours, HOUR_FORMS) : 'часов',
    },
    {
      value: parts ? pad2(parts.minutes) : '--',
      label: parts ? pluralRu(parts.minutes, MINUTE_FORMS) : 'минут',
    },
    ...(!reducedMotion
      ? [
          {
            value: parts ? pad2(parts.seconds) : '--',
            label: parts ? pluralRu(parts.seconds, SECOND_FORMS) : 'секунд',
          },
        ]
      : []),
  ];

  return (
    <section
      id="countdown"
      aria-labelledby="count-title"
      className="bg-yellow text-purple border-y-2 border-purple overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 lg:gap-14 items-center">
          <div>
            <span className="inline-flex items-center rounded-full border-2 border-purple bg-paper px-3.5 py-1 text-xs font-bold text-purple">
              {COUNTDOWN_COPY.eyebrow}
            </span>

            <h2
              id="count-title"
              className="mt-5 font-extrabold tracking-tight text-purple leading-[0.95] text-[clamp(44px,6.5vw,84px)]"
            >
              <span className="font-mono-tabular">{COUNTDOWN_COPY.day}</span>{' '}
              <span className="text-[0.52em] align-middle font-bold">{COUNTDOWN_COPY.month}</span>
              <br />
              <span className="font-mono-tabular">{COUNTDOWN_COPY.year}</span>
            </h2>

            <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple px-3.5 py-2 text-sm font-semibold text-paper">
              <Clock className="h-4 w-4 shrink-0 text-yellow" strokeWidth={1.75} aria-hidden="true" />
              <span>{COUNTDOWN_COPY.timezone}</span>
            </p>
          </div>

          <div className="min-w-0">
            <span className="text-sm font-bold text-purple/85">
              {isExpired ? COUNTDOWN_COPY.expiredEyebrow : COUNTDOWN_COPY.rightEyebrow}
            </span>

            <h3 className="mt-2 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-tight text-purple">
              {isExpired ? COUNTDOWN_COPY.expiredHeading : COUNTDOWN_COPY.heading}
            </h3>

            {isExpired ? (
              <>
                <p className="mt-4 max-w-[52ch] text-[16px] sm:text-[17px] font-medium leading-relaxed text-purple">
                  {COUNTDOWN_COPY.expiredText}
                </p>
                <div className="mt-6 flex flex-wrap lg:flex-nowrap items-center gap-3">
                  <a
                    href={OFFICIAL_URLS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-shadow inline-flex items-center justify-center gap-2 rounded-xl bg-purple px-5 py-3 text-[14px] sm:text-[15px] font-bold text-paper whitespace-nowrap"
                  >
                    <span>{COUNTDOWN_COPY.telegram}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                  <a
                    href={OFFICIAL_URLS.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-shadow inline-flex items-center justify-center gap-2 rounded-xl bg-paper px-5 py-3 text-[14px] sm:text-[15px] font-bold text-purple whitespace-nowrap"
                  >
                    <span>{COUNTDOWN_COPY.vk}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                </div>
              </>
            ) : (
              <>
                <p className="mt-4 text-[15px] font-semibold text-purple">
                  {COUNTDOWN_COPY.timerPrompt}
                </p>

                <div
                  role="timer"
                  aria-label={COUNTDOWN_COPY.timerAria}
                  className="mt-3 grid grid-flow-col auto-cols-fr gap-2.5 sm:gap-3.5 max-w-[540px]"
                >
                  {tiles.map((tile) => (
                    <div
                      key={tile.label}
                      className="flex flex-col items-center justify-center rounded-2xl border-2 border-purple bg-paper px-2.5 py-3.5 sm:px-4 sm:py-4 shadow-[4px_4px_0_#2E1D67]"
                    >
                      <span className="font-mono-tabular text-[clamp(26px,4.5vw,48px)] font-semibold leading-none text-purple">
                        {tile.value}
                      </span>
                      <span className="mt-2 text-xs font-bold text-purple/80">
                        {tile.label}
                      </span>
                    </div>
                  ))}
                </div>

                {reducedMotion && (
                  <p className="mt-3 text-xs font-semibold text-purple/85">
                    {COUNTDOWN_COPY.reducedMotionNote}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap lg:flex-nowrap items-center gap-3">
                  <a
                    href={STATIC_ICS_PATH}
                    download="yamal-diplomacy-2027-start.ics"
                    className="brand-shadow inline-flex items-center justify-center gap-2 rounded-xl bg-purple px-5 py-3 text-[14px] sm:text-[15px] font-bold text-paper whitespace-nowrap"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{COUNTDOWN_COPY.addToCalendar}</span>
                  </a>

                  <a
                    href={googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-shadow inline-flex items-center justify-center gap-1.5 rounded-xl bg-paper px-4 py-3 text-[14px] sm:text-[15px] font-bold text-purple whitespace-nowrap"
                  >
                    <span>{COUNTDOWN_COPY.googleCalendar}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>

                  <a
                    href={OFFICIAL_URLS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-shadow inline-flex items-center justify-center gap-1.5 rounded-xl bg-paper px-4 py-3 text-[14px] sm:text-[15px] font-bold text-purple whitespace-nowrap"
                  >
                    <span>{COUNTDOWN_COPY.telegram}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>
                </div>

                <p className="mt-4 max-w-[54ch] text-sm font-medium text-purple/90">
                  {COUNTDOWN_COPY.footNote}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Seamless marquee ribbon */}
      <div
        className="overflow-hidden border-t-2 border-purple bg-purple py-3 text-yellow"
        aria-hidden="true"
      >
        <div className="marquee-track">
          <div className="flex shrink-0 items-center gap-8 pr-8 text-xs sm:text-sm font-bold tracking-[0.06em]">
            <span>{marqueeLabel}</span>
            <span className="text-pink-display">•</span>
            <span>{marqueeLabel}</span>
            <span className="text-green-display">•</span>
            <span>{marqueeLabel}</span>
            <span className="text-pink-display">•</span>
            <span>{marqueeLabel}</span>
            <span className="text-green-display">•</span>
          </div>
          <div className="flex shrink-0 items-center gap-8 pr-8 text-xs sm:text-sm font-bold tracking-[0.06em]">
            <span>{marqueeLabel}</span>
            <span className="text-pink-display">•</span>
            <span>{marqueeLabel}</span>
            <span className="text-green-display">•</span>
            <span>{marqueeLabel}</span>
            <span className="text-pink-display">•</span>
            <span>{marqueeLabel}</span>
            <span className="text-green-display">•</span>
          </div>
        </div>
      </div>
    </section>
  );
}
