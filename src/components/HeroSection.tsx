import { ArrowDown, ArrowUpRight, CalendarPlus } from 'lucide-react';
import { HERO_COPY, STATIC_ICS_PATH } from '../data/siteContent';

interface HeroSectionProps {
  isExpired: boolean;
}

const stripStyles = {
  yellow: 'bg-yellow text-purple -rotate-[1.4deg] ml-0',
  pink: 'bg-pink text-white rotate-[1deg] ml-[6%] sm:ml-[10%]',
  green: 'bg-green text-white -rotate-[0.6deg] ml-[1.5%] sm:ml-[3%]',
} as const;

export function HeroSection({ isExpired }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="on-dark relative overflow-hidden bg-purple text-paper"
    >
      <div
        className="hero-grid-texture pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] text-xs font-semibold tracking-[0.18em] text-paper/70"
      >
        {HERO_COPY.verticalMotto}
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_310px] gap-10 lg:gap-12 items-center">
          <div className="min-w-0">
            <h1
              id="hero-title"
              className="m-0 flex flex-col items-start gap-2 sm:gap-2.5 font-extrabold tracking-tight"
            >
              {HERO_COPY.strips.map((strip) => (
                <span
                  key={strip.text}
                  className={`hero-strip-text inline-block max-w-full rounded-lg border-2 border-purple-deep px-3.5 py-2 sm:px-5 sm:py-2.5 shadow-[5px_5px_0_#22144F] sm:shadow-[7px_7px_0_#22144F] ${stripStyles[strip.tone]}`}
                >
                  {strip.text}
                </span>
              ))}
            </h1>

            <p className="mt-8 sm:mt-10 max-w-[46ch] text-[17px] sm:text-[19px] font-medium leading-relaxed text-paper">
              {HERO_COPY.lead}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5 list-none p-0 m-0" aria-label="Ключевые факты">
              {HERO_COPY.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center rounded-full border border-paper/30 bg-purple-deep px-3.5 py-1.5 text-[13px] sm:text-[14px] font-semibold text-paper"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {isExpired ? (
                <a
                  href="#news"
                  className="brand-shadow-on-dark inline-flex items-center gap-2 rounded-xl bg-yellow px-5 py-3.5 text-[15px] font-bold text-purple"
                >
                  <span>{HERO_COPY.primaryCtaExpired}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={STATIC_ICS_PATH}
                  download="yamal-diplomacy-2027-start.ics"
                  className="brand-shadow-on-dark inline-flex items-center gap-2 rounded-xl bg-yellow px-5 py-3.5 text-[15px] font-bold text-purple"
                >
                  <CalendarPlus className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{HERO_COPY.primaryCta}</span>
                </a>
              )}

              <a
                href="#route"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-paper/45 bg-transparent px-5 py-3.5 text-[15px] font-semibold text-paper hover:bg-paper/10 hover:border-paper transition-colors"
              >
                <span>{HERO_COPY.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Crisp static graphic poster stamp on desktop */}
          <div className="hidden lg:flex justify-end pr-2 xl:pr-8">
            <div className="w-full max-w-[270px] rotate-[2deg] rounded-3xl border-2 border-purple-deep bg-paper p-6 text-purple shadow-[8px_8px_0_#22144F]">
              <div className="flex items-center justify-between gap-2 pb-4 border-b-2 border-purple/15">
                <span className="inline-flex items-center rounded-full bg-pink px-3 py-1 text-xs font-bold text-white">
                  {isExpired ? HERO_COPY.stampEyebrowExpired : HERO_COPY.stampEyebrow}
                </span>
                <span className="font-mono-tabular text-xs font-semibold text-purple/70">ЯНАО</span>
              </div>

              <div className="py-5">
                <div className="font-mono-tabular text-[32px] font-semibold leading-none tracking-tight text-purple">
                  {HERO_COPY.stampDate}
                </div>
                <p className="mt-2.5 text-sm font-semibold text-purple/80">
                  {isExpired ? HERO_COPY.stampCaptionExpired : HERO_COPY.stampCaption}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl bg-yellow px-4 py-3 border-2 border-purple">
                <span className="text-sm font-bold leading-snug text-purple">
                  {HERO_COPY.stampNote}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-purple" strokeWidth={2} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
