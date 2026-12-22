import { ArrowUpRight, CalendarPlus } from 'lucide-react';
import { FINALE_COPY, STATIC_ICS_PATH } from '../data/siteContent';

interface FinaleSectionProps {
  isExpired: boolean;
}

const socialToneClasses = {
  tg: 'bg-tg text-white',
  vk: 'bg-purple text-white',
  friendship: 'bg-green text-white',
} as const;

export function FinaleSection({ isExpired }: FinaleSectionProps) {
  return (
    <>
      {/* Yellow Finale Band */}
      <section
        aria-labelledby="finale-title"
        className="relative overflow-hidden border-y-2 border-purple bg-yellow text-purple py-20 sm:py-28"
      >
        {/* Clean geometric circle accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-28 sm:-right-16 sm:-bottom-32 h-[300px] w-[300px] sm:h-[460px] sm:w-[460px] rounded-full border-[22px] sm:border-[30px] border-orange bg-pink-display"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="max-w-[700px]">
              <span className="inline-flex items-center rounded-full border-2 border-purple bg-paper px-3.5 py-1 text-xs font-bold text-purple">
                {FINALE_COPY.eyebrow}
              </span>

              <h2
                id="finale-title"
                className="mt-5 text-[clamp(42px,8vw,96px)] font-extrabold leading-[0.94] tracking-tight text-purple"
              >
                {FINALE_COPY.titleStart}
                <br />
                <span>{FINALE_COPY.titleEnd}</span>
              </h2>

              <p className="mt-6 max-w-[44ch] text-[16px] sm:text-[18px] font-semibold leading-relaxed text-purple">
                {isExpired ? FINALE_COPY.textExpired : FINALE_COPY.text}
              </p>

              <div className="mt-8">
                {isExpired ? (
                  <a
                    href="#news"
                    className="brand-shadow inline-flex items-center gap-2 rounded-xl bg-purple px-6 py-4 text-[15px] sm:text-[16px] font-bold text-paper"
                  >
                    <span>{FINALE_COPY.ctaExpired}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={STATIC_ICS_PATH}
                    download="yamal-diplomacy-2027-start.ics"
                    className="brand-shadow inline-flex items-center gap-2 rounded-xl bg-purple px-6 py-4 text-[15px] sm:text-[16px] font-bold text-paper"
                  >
                    <CalendarPlus className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{FINALE_COPY.cta}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Static tilted purple badge */}
            <div className="hidden lg:flex pr-8 xl:pr-20">
              <div className="rotate-[6deg] rounded-2xl border-2 border-purple bg-purple px-7 py-6 text-paper shadow-[6px_6px_0_rgba(46,29,103,0.3)]">
                <div className="text-[32px] font-extrabold leading-[0.98] tracking-tight">
                  {FINALE_COPY.badgeTop}
                  <br />
                  {FINALE_COPY.badgeBottom}
                </div>
                <ArrowUpRight
                  className="mt-3 h-8 w-8 text-yellow"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vibrant Social Buttons Band */}
      <section
        id="news"
        aria-labelledby="news-title"
        className="bg-paper text-purple py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-sm font-bold text-purple/80">
                {FINALE_COPY.socialEyebrow}
              </span>
              <h2
                id="news-title"
                className="mt-3 text-[clamp(36px,5.5vw,68px)] font-extrabold leading-[1.0] tracking-tight text-purple"
              >
                {FINALE_COPY.socialTitleStart}
                <br />
                <span className="text-pink">{FINALE_COPY.socialTitleHighlight}</span>
              </h2>
              <p className="mt-5 max-w-[40ch] text-[16px] sm:text-[17px] font-medium leading-relaxed text-purple/90">
                {FINALE_COPY.socialText}
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              {FINALE_COPY.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`brand-shadow flex min-h-[72px] items-center justify-between gap-4 rounded-2xl px-6 py-4 ${socialToneClasses[social.tone]}`}
                >
                  <div className="min-w-0">
                    <div className="text-[17px] sm:text-[19px] font-extrabold leading-tight">
                      {social.name}
                    </div>
                    <div className="mt-0.5 text-sm font-medium opacity-90">
                      {social.sub}
                    </div>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="sr-only"> (откроется в новой вкладке)</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
