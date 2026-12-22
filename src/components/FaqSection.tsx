import { ChevronDown } from 'lucide-react';
import { FAQ_COPY } from '../data/siteContent';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-t border-rule bg-surface py-12 md:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="tabular-figures font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
              {FAQ_COPY.index} / {FAQ_COPY.eyebrow}
            </p>
            <h2
              id="faq-title"
              className="font-display-serif mt-2 text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-ink md:text-[32px] xl:text-[36px]"
            >
              {FAQ_COPY.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-ink-secondary md:text-[16px]">
              {FAQ_COPY.subtitle}
            </p>
          </div>

          <div className="overflow-hidden rounded-[8px] border border-rule bg-card lg:col-span-8">
            <div className="divide-y divide-rule">
              {FAQ_COPY.items.map((item) => (
                <details key={item.question} className="faq-item group">
                  <summary className="flex min-h-[56px] items-center justify-between gap-4 px-4 py-4 text-left text-[16px] font-semibold leading-[1.35] text-ink transition-colors duration-150 hover:bg-surface md:px-6">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="faq-chevron h-5 w-5 shrink-0 text-accent"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-4 pb-5 pt-0 text-[15px] leading-[1.62] text-ink-secondary md:px-6 md:pb-6">
                    <p className="max-w-[64ch]">{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
