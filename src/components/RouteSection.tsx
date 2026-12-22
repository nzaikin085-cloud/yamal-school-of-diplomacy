import { ArrowDown } from 'lucide-react';
import { ROUTE_COPY } from '../data/siteContent';

export function RouteSection() {
  return (
    <section
      id="route"
      aria-labelledby="route-title"
      className="bg-paper py-12 md:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="max-w-[68ch]">
          <p className="tabular-figures font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
            {ROUTE_COPY.index} / {ROUTE_COPY.eyebrow}
          </p>
          <h2
            id="route-title"
            className="font-display-serif mt-2 text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-ink md:text-[32px] xl:text-[36px]"
          >
            {ROUTE_COPY.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-ink-secondary">
            {ROUTE_COPY.subtitle}
          </p>
        </div>

        {/* Desktop horizontal timeline rail / mobile left rail */}
        <ol className="relative mt-8 grid list-none grid-cols-1 gap-6 pl-5 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-rule md:mt-10 md:grid-cols-2 md:gap-6 md:pl-0 md:before:hidden lg:grid-cols-4 lg:gap-6 lg:border-t lg:border-rule-strong lg:pt-8">
          {ROUTE_COPY.steps.map((step) => (
            <li key={step.index} className="relative flex flex-col">
              <span
                aria-hidden="true"
                className="absolute -left-[20px] top-1.5 h-3 w-3 rounded-[2px] border border-accent bg-surface md:hidden"
              />
              <span
                aria-hidden="true"
                className="hidden h-2.5 w-2.5 rounded-[2px] border border-accent bg-surface lg:absolute lg:-top-[37px] lg:left-0 lg:block"
              />

              <div className="editorial-card flex h-full flex-col rounded-[8px] border border-rule bg-card p-5 hover:border-rule-strong md:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-rule pb-3">
                  <span className="tabular-figures font-mono text-[20px] font-medium leading-none text-accent">
                    {step.index}
                  </span>
                  <span className="rounded-[4px] bg-raised px-2 py-0.5 text-[12px] font-medium leading-[1.3] text-ink-secondary">
                    {step.phase}
                  </span>
                </div>

                <h3 className="mt-4 text-[18px] font-semibold leading-[1.3] text-ink md:text-[20px]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.58] text-ink-secondary">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 md:mt-10">
          <a
            href="#quiz"
            className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium leading-[1.2] text-inverse hover:bg-accent-hover active:bg-accent-active sm:w-auto"
          >
            <span>{ROUTE_COPY.cta}</span>
            <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
