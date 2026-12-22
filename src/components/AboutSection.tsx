import { ABOUT_COPY } from '../data/siteContent';

const statToneClasses = {
  yellow: 'bg-yellow text-purple',
  pink: 'bg-pink text-white',
  green: 'bg-green text-white',
  purple: 'bg-purple text-paper',
} as const;

const barToneClasses = {
  pink: 'bg-pink',
  orange: 'bg-orange',
  green: 'bg-green',
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-paper text-purple py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3 text-sm font-semibold text-purple/80">
          <span className="font-mono-tabular inline-flex items-center rounded-md bg-purple px-2.5 py-0.5 text-xs font-semibold text-yellow">
            {ABOUT_COPY.index}
          </span>
          <span className="h-[2px] w-10 bg-purple/25" aria-hidden="true" />
          <span>{ABOUT_COPY.eyebrow}</span>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-8 lg:gap-14 items-end">
          <h2
            id="about-title"
            className="text-[clamp(34px,5.2vw,68px)] font-extrabold leading-[1.02] tracking-tight text-purple"
          >
            {ABOUT_COPY.titleStart}{' '}
            <span className="inline-block rounded-xl bg-pink px-3 py-1 text-white -rotate-[1deg] my-1">
              {ABOUT_COPY.titleHighlight}
            </span>
          </h2>

          <div className="space-y-4 max-w-[58ch] text-[16px] sm:text-[17px] font-medium leading-relaxed text-purple/95">
            {ABOUT_COPY.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* 4 vivid color bento stat cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {ABOUT_COPY.stats.map((stat) => (
            <div
              key={stat.value}
              className={`brand-shadow-lg flex min-h-[156px] sm:min-h-[184px] flex-col justify-between rounded-2xl p-5 sm:p-6 ${statToneClasses[stat.tone]}`}
            >
              <span className="font-mono-tabular text-[clamp(36px,4.8vw,60px)] font-semibold leading-none tracking-tight">
                {stat.value}
              </span>
              <span className="text-[14px] sm:text-[15px] font-bold leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Soft Cream Problem & Survey Horizontal Bar Chart */}
        <div className="mt-14 sm:mt-20 rounded-3xl border-2 border-purple bg-cream p-6 sm:p-10 lg:p-12 shadow-[6px_6px_0_#2E1D67]">
          <span className="inline-flex items-center rounded-full bg-green px-4 py-1.5 text-xs font-bold text-white">
            {ABOUT_COPY.problemPill}
          </span>

          <h3 className="mt-6 max-w-[26ch] text-[clamp(26px,3.8vw,48px)] font-extrabold leading-[1.08] tracking-tight text-purple">
            {ABOUT_COPY.problemTitleStart}{' '}
            <span className="inline-block rounded-lg bg-yellow px-2.5 py-0.5 text-purple">
              {ABOUT_COPY.problemTitleHighlight}
            </span>
          </h3>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-8 lg:gap-12 items-start">
            <p className="max-w-[44ch] text-[16px] sm:text-[17px] font-medium leading-relaxed text-purple">
              {ABOUT_COPY.problemText}
            </p>

            <div className="rounded-2xl border-2 border-purple bg-paper p-5 sm:p-6 shadow-[4px_4px_0_#2E1D67]">
              <p className="pb-4 border-b-2 border-purple/15 text-sm font-extrabold text-purple">
                {ABOUT_COPY.surveyTitle}
              </p>

              <ul className="mt-5 space-y-5 list-none p-0 m-0">
                {ABOUT_COPY.surveyRows.map((row) => (
                  <li key={row.label}>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="text-[15px] font-semibold text-purple leading-snug">
                        {row.label}
                      </span>
                      <span className="font-mono-tabular shrink-0 text-[22px] sm:text-[26px] font-semibold leading-none text-purple">
                        {row.percent}%
                      </span>
                    </div>
                    <div
                      className="h-3.5 w-full overflow-hidden rounded-full border-2 border-purple bg-cream"
                      role="img"
                      aria-label={`${row.percent}% — ${row.label}`}
                    >
                      <div
                        className={`h-full rounded-r-full ${barToneClasses[row.tone]}`}
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
