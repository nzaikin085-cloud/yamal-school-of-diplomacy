import { ArrowDown, Compass, Lightbulb, MapPin, Users } from 'lucide-react';
import { WHO_COPY } from '../data/siteContent';

const ICONS = {
  compass: Compass,
  mapPin: MapPin,
  lightbulb: Lightbulb,
  users: Users,
} as const;

export function WhoSection() {
  return (
    <section
      id="who"
      aria-labelledby="who-title"
      className="bg-paper py-12 md:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="max-w-[68ch]">
          <p className="tabular-figures font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
            {WHO_COPY.index} / {WHO_COPY.eyebrow}
          </p>
          <h2
            id="who-title"
            className="font-display-serif mt-2 text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-ink md:text-[32px] xl:text-[36px]"
          >
            {WHO_COPY.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-ink-secondary">
            {WHO_COPY.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-6 lg:gap-8">
          {WHO_COPY.cards.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <article
                key={card.title}
                className="editorial-card rounded-[8px] border border-rule bg-card p-5 hover:border-rule-strong md:p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-accent-border bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.005em] text-ink md:text-[20px]">
                  {card.title}
                </h3>
                <p className="mt-2.5 max-w-[54ch] text-[16px] leading-[1.6] text-ink-secondary">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-rule bg-raised p-5 md:flex-row md:items-center md:p-6">
          <p className="font-display-serif max-w-[56ch] text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-ink md:text-[24px]">
            {WHO_COPY.summary}
          </p>
          <a
            href="#quiz"
            className="press-btn inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium leading-[1.2] text-inverse hover:bg-accent-hover active:bg-accent-active md:w-auto"
          >
            <span>{WHO_COPY.cta}</span>
            <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
