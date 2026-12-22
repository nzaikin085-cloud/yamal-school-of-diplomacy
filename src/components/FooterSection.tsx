import { ArrowUp } from 'lucide-react';
import { FOOTER_COPY } from '../data/siteContent';

export function FooterSection() {
  return (
    <footer className="bg-white text-purple border-t-2 border-purple/15">
      {/* Pure white partner logo strip with uniform-height boxes so captions align on one baseline */}
      <div
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14"
        aria-label={FOOTER_COPY.partnersAria}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 items-start">
          {FOOTER_COPY.partners.map((partner) => {
            const inner = (
              <div className="flex flex-col items-center text-center">
                <div className="flex h-28 w-full items-center justify-center px-2">
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    width={partner.width}
                    height={partner.height}
                    loading="lazy"
                    className={`h-auto w-auto object-contain ${partner.maxClass}`}
                  />
                </div>
                <span className="mt-3 text-sm font-semibold text-purple/85">
                  {partner.caption}
                </span>
              </div>
            );

            if ('href' in partner && partner.href) {
              if (partner.href.startsWith('#')) {
                return (
                  <a
                    key={partner.caption}
                    href={partner.href}
                    className="block rounded-2xl transition-opacity hover:opacity-80"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <a
                  key={partner.caption}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl transition-opacity hover:opacity-80"
                >
                  {inner}
                  <span className="sr-only"> (откроется в новой вкладке)</span>
                </a>
              );
            }

            return (
              <div key={partner.caption} className="block">
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-width bottom hairline bar */}
      <div className="w-full border-t border-purple/15 bg-white">
        <div className="mx-auto flex max-w-[1320px] flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 py-5">
          <p className="text-sm font-semibold text-purple/85">
            {FOOTER_COPY.copyright}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-bold text-purple hover:text-pink transition-colors"
          >
            <span>{FOOTER_COPY.backToTop}</span>
            <ArrowUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
