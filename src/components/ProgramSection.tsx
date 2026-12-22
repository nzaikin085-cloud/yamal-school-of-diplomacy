import { useEffect, useRef, useState } from 'react';
import { ClipboardCheck, Globe, MessageSquare, Users } from 'lucide-react';
import { PROGRAM_COPY } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';

const OUTCOME_ICONS = {
  globe: Globe,
  messageSquare: MessageSquare,
  users: Users,
  clipboardCheck: ClipboardCheck,
} as const;

export function ProgramSection() {
  const chartRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [barScaleReady, setBarScaleReady] = useState(true);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !chartRef.current) {
      setBarScaleReady(true);
      return;
    }

    const rect = chartRef.current.getBoundingClientRect();
    // Only animate scaleX if the chart actually begins below the initial viewport fold
    if (rect.top <= window.innerHeight * 0.95) {
      setBarScaleReady(true);
      return;
    }

    setBarScaleReady(false);

    if (typeof IntersectionObserver === 'undefined') {
      setBarScaleReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBarScaleReady(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(chartRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      id="program"
      aria-labelledby="program-title"
      className="border-y border-rule bg-surface py-12 md:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left column (5/12) */}
          <div className="lg:col-span-5">
            <p className="tabular-figures font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
              {PROGRAM_COPY.index} / {PROGRAM_COPY.eyebrow}
            </p>
            <h2
              id="program-title"
              className="font-display-serif mt-2 text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-ink md:text-[32px] xl:text-[36px]"
            >
              {PROGRAM_COPY.title}
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.62] text-ink-secondary">
              {PROGRAM_COPY.intro}
            </p>
          </div>

          {/* Right column (7/12): Singular authoritative 94-activist survey bar chart */}
          <figure
            ref={chartRef}
            aria-labelledby="survey-title"
            className="m-0 rounded-[8px] border border-rule bg-card p-5 md:p-6 lg:col-span-7"
          >
            <figcaption id="survey-title" className="text-[18px] font-semibold leading-[1.3] text-ink md:text-[20px]">
              {PROGRAM_COPY.surveyTitle}
            </figcaption>

            <ul className="mt-6 space-y-5" role="list">
              {PROGRAM_COPY.surveyItems.map((item) => (
                <li key={item.label}>
                  <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <span className="tabular-figures font-mono text-[20px] font-medium leading-[1.1] text-accent md:text-[24px]">
                      {item.percent}%
                    </span>
                    <span className="text-[15px] leading-[1.4] text-ink sm:text-right">
                      {item.label}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-3 w-full overflow-hidden rounded-[4px] border border-border-control bg-sunken"
                  >
                    <div
                      className="survey-bar-fill h-full rounded-[2px] bg-accent"
                      style={{
                        width: `${item.percent}%`,
                        transform: barScaleReady ? 'scaleX(1)' : 'scaleX(0.08)',
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-t border-rule pt-4 text-[13px] leading-[1.5] text-ink-muted">
              {PROGRAM_COPY.surveyCaption}
            </p>
          </figure>
        </div>

        {/* Outcomes */}
        <div className="mt-12 border-t border-rule pt-10 md:mt-16 md:pt-12">
          <h3 className="font-display-serif text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-ink md:text-[28px]">
            {PROGRAM_COPY.outcomesTitle}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROGRAM_COPY.outcomes.map((item) => {
              const Icon = OUTCOME_ICONS[item.icon];
              return (
                <article
                  key={item.title}
                  className="editorial-card rounded-[8px] border border-rule bg-card p-5 hover:border-rule-strong"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-accent-border bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h4 className="text-[17px] font-semibold leading-[1.3] text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[15px] leading-[1.58] text-ink-secondary">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Plain typographic program targets strip */}
        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-rule pt-8 md:mt-12 md:pt-10 lg:grid-cols-4 lg:gap-8">
          {PROGRAM_COPY.metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-1.5">
              <dt className="tabular-figures font-mono text-[32px] font-medium leading-[1.05] tracking-[-0.02em] text-ink md:text-[36px] xl:text-[40px]">
                {metric.value}
              </dt>
              <dd className="max-w-[24ch] text-[14px] leading-[1.45] text-ink-secondary md:text-[15px]">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
