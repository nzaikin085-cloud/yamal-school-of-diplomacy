import { Flag, Lightbulb, Rocket, Users } from 'lucide-react';
import { ROUTE_COPY } from '../data/siteContent';

const stepToneClasses = {
  orange: {
    card: 'bg-orange text-purple',
    tag: 'border-purple/40 bg-paper/25 text-purple',
    iconWrap: 'bg-purple/12 text-purple',
  },
  pink: {
    card: 'bg-pink text-white',
    tag: 'border-white/50 bg-white/15 text-white',
    iconWrap: 'bg-white/20 text-white',
  },
  green: {
    card: 'bg-green text-white',
    tag: 'border-white/50 bg-white/15 text-white',
    iconWrap: 'bg-white/20 text-white',
  },
  yellow: {
    card: 'bg-yellow text-purple',
    tag: 'border-purple/40 bg-paper/35 text-purple',
    iconWrap: 'bg-purple/12 text-purple',
  },
} as const;

const stepIcons = {
  flag: Flag,
  users: Users,
  lightbulb: Lightbulb,
  rocket: Rocket,
} as const;

export function RouteSection() {
  return (
    <section
      id="route"
      aria-labelledby="route-title"
      className="on-dark bg-purple text-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3 text-sm font-semibold text-paper/85">
          <span className="font-mono-tabular inline-flex items-center rounded-md bg-yellow px-2.5 py-0.5 text-xs font-semibold text-purple">
            {ROUTE_COPY.index}
          </span>
          <span className="h-[2px] w-10 bg-paper/30" aria-hidden="true" />
          <span>{ROUTE_COPY.eyebrow}</span>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <h2
            id="route-title"
            className="text-[clamp(36px,5.5vw,72px)] font-extrabold leading-[1.0] tracking-tight text-paper"
          >
            {ROUTE_COPY.titleStart}
            <br />
            <span className="text-yellow">{ROUTE_COPY.titleHighlight}</span>
          </h2>

          <p className="max-w-[40ch] text-[16px] sm:text-[17px] font-medium leading-relaxed text-paper/95">
            {ROUTE_COPY.intro}
          </p>
        </div>

        {/* Horizontal progress connector on desktop */}
        <div className="mt-12 hidden lg:flex items-center px-6" aria-hidden="true">
          <span className="h-3.5 w-3.5 rounded-full bg-orange border-2 border-paper" />
          <span className="h-1 flex-1 bg-yellow/80" />
          <span className="h-3.5 w-3.5 rounded-full bg-pink border-2 border-paper" />
          <span className="h-1 flex-1 bg-yellow/80" />
          <span className="h-3.5 w-3.5 rounded-full bg-green border-2 border-paper" />
          <span className="h-1 flex-1 bg-yellow/80" />
          <span className="h-3.5 w-3.5 rounded-full bg-yellow border-2 border-paper" />
        </div>

        <ol className="mt-8 lg:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 list-none p-0 m-0">
          {ROUTE_COPY.steps.map((step) => {
            const tone = stepToneClasses[step.tone];
            const Icon = stepIcons[step.icon];

            return (
              <li
                key={step.num}
                className={`brand-shadow-on-dark flex min-h-[270px] sm:min-h-[300px] flex-col rounded-2xl p-6 ${tone.card}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-base font-semibold">
                    {step.num}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${tone.tag}`}
                  >
                    {step.tag}
                  </span>
                </div>

                <div
                  className={`mt-6 inline-flex h-12 w-12 items-center justify-center rounded-xl ${tone.iconWrap}`}
                  aria-hidden="true"
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>

                <h3 className="mt-auto pt-6 text-[22px] sm:text-[24px] font-extrabold leading-tight tracking-tight">
                  {step.title}
                </h3>

                <p className="mt-3 text-[15px] font-medium leading-relaxed">
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
