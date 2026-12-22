import { ChevronDown } from 'lucide-react';
import { FAQ_COPY } from '../data/siteContent';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-cream text-purple border-t-2 border-purple/15 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-4 sm:px-6">
        <div className="mb-10">
          <span className="inline-flex items-center rounded-full bg-purple px-3.5 py-1 text-xs font-bold text-yellow">
            {FAQ_COPY.eyebrow}
          </span>
          <h2
            id="faq-title"
            className="mt-4 text-[clamp(32px,4.8vw,54px)] font-extrabold leading-[1.05] tracking-tight text-purple"
          >
            {FAQ_COPY.title}
          </h2>
          <p className="mt-3 max-w-[52ch] text-[16px] sm:text-[17px] font-medium text-purple/90">
            {FAQ_COPY.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_COPY.items.map((item) => (
            <details
              key={item.question}
              className="faq-item group rounded-2xl border-2 border-purple bg-white shadow-[4px_4px_0_#2E1D67] transition-shadow open:shadow-[6px_6px_0_#2E1D67]"
            >
              <summary className="flex min-h-[60px] items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-[16px] sm:text-[18px] font-bold leading-snug text-purple select-none">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="faq-chevron inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-purple bg-yellow text-purple"
                >
                  <ChevronDown className="h-5 w-5" strokeWidth={2} />
                </span>
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-purple/12">
                <p className="pt-3 text-[15px] sm:text-[16px] font-medium leading-relaxed text-purple/95 max-w-[65ch]">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
