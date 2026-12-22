import { WHO_COPY } from '../data/siteContent';

export function WhoSection() {
  return (
    <section
      id="who"
      aria-labelledby="who-title"
      className="on-dark bg-pink text-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24 pb-16 sm:pb-20">
        <div className="flex items-center gap-3 text-sm font-semibold text-white">
          <span className="font-mono-tabular inline-flex items-center rounded-md bg-paper px-2.5 py-0.5 text-xs font-semibold text-purple">
            {WHO_COPY.index}
          </span>
          <span className="h-[2px] w-10 bg-white/50" aria-hidden="true" />
          <span>{WHO_COPY.eyebrow}</span>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-10 lg:gap-16 items-center">
          <div>
            <h2
              id="who-title"
              className="text-[clamp(34px,5.2vw,66px)] font-extrabold leading-[1.03] tracking-tight text-white"
            >
              {WHO_COPY.titleStart}{' '}
              <span className="inline-block rounded-xl bg-yellow px-3 py-1 text-purple -rotate-[1.5deg] mt-1">
                {WHO_COPY.titleHighlight}
              </span>
            </h2>

            <p className="mt-6 max-w-[46ch] text-[16px] sm:text-[18px] font-medium leading-relaxed text-white">
              {WHO_COPY.lead}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5 list-none p-0 m-0" aria-label="Темы и интересы">
              {WHO_COPY.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center rounded-full border-2 border-white/70 bg-white/10 px-4 py-1.5 text-sm font-bold text-white"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Iconic tilted Yellow 14–18 showcase card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] rotate-[1.6deg] overflow-hidden rounded-3xl border-2 border-purple bg-yellow p-6 sm:p-8 text-purple shadow-[8px_8px_0_#2E1D67]">
              <p className="relative z-10 text-xs sm:text-sm font-extrabold text-purple">
                {WHO_COPY.cardTop}
              </p>

              <div className="relative z-10 my-7 sm:my-10 font-mono-tabular text-[clamp(64px,11vw,116px)] font-semibold leading-[0.9] tracking-tight text-purple">
                {WHO_COPY.cardRange}
              </div>

              <div className="relative z-10 max-w-[26ch] pr-10 sm:pr-14">
                <p className="text-base font-extrabold text-purple">
                  {WHO_COPY.cardSub}
                </p>
                <p className="mt-2 text-[15px] font-semibold leading-relaxed text-purple">
                  {WHO_COPY.cardText}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -bottom-16 h-36 w-36 rounded-full border-[12px] border-pink bg-green"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed Emerald Quote Band */}
      <div className="border-y-2 border-purple bg-green text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-2 sm:gap-6 px-4 sm:px-6 lg:px-10 py-5 sm:py-6">
          <span className="text-sm font-semibold text-white/95">
            {WHO_COPY.quoteLeft}
          </span>
          <strong className="text-[clamp(18px,2.2vw,26px)] font-extrabold tracking-tight text-white">
            {WHO_COPY.quoteCenter}
          </strong>
          <span className="text-sm font-semibold text-white/95">
            {WHO_COPY.quoteRight}
          </span>
        </div>
      </div>
    </section>
  );
}
