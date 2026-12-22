import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { FOOTER_COPY } from '../data/siteContent';
import { YamalDatumBar } from './YamalDatumBar';

export function FooterSection() {
  return (
    <footer className="border-t border-rule bg-card">
      {/* Zone A: Pure #FFFFFF Official Organizers & Grants Colophon (mandatory light backdrop for Rosmolodezh logo) */}
      <div
        aria-label={FOOTER_COPY.colophonTitle}
        className="relative border-b border-rule bg-card py-10 md:py-12"
      >
        {/* Subtle 4px Yamal 3-strip top accent trim bridging official logo palette (Graft #5) */}
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <YamalDatumBar />
            <p className="font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
              {FOOTER_COPY.colophonTitle}
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3 md:gap-6">
            {/* 1. Yamal School of Diplomacy emblem on crisp #0F1B2D plate */}
            <div className="flex flex-col items-center gap-3 text-center">
              <a
                href={FOOTER_COPY.logos.school.href}
                className="inline-flex items-center justify-center rounded-[4px] bg-ink p-3 transition-opacity duration-150 hover:opacity-95"
              >
                <img
                  src={FOOTER_COPY.logos.school.src}
                  alt={FOOTER_COPY.logos.school.alt}
                  width={FOOTER_COPY.logos.school.width}
                  height={FOOTER_COPY.logos.school.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-[56px] w-[106px] object-contain md:h-[72px] md:w-[136px]"
                />
              </a>
              <span className="text-[12px] leading-[1.4] text-ink-muted md:text-[13px]">
                {FOOTER_COPY.logos.school.caption}
              </span>
            </div>

            {/* 2. Diplomatic Movement of Yamal (corrected alt & caption!) */}
            <div className="flex flex-col items-center gap-3 text-center">
              <a
                href={FOOTER_COPY.logos.movement.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-[4px] p-1 transition-opacity duration-150 hover:opacity-90"
              >
                <img
                  src={FOOTER_COPY.logos.movement.src}
                  alt={FOOTER_COPY.logos.movement.alt}
                  width={FOOTER_COPY.logos.movement.width}
                  height={FOOTER_COPY.logos.movement.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-[96px] w-[96px] object-contain md:h-[112px] md:w-[112px]"
                />
                <span className="sr-only"> (откроется в новой вкладке)</span>
              </a>
              <span className="text-[12px] leading-[1.4] text-ink-muted md:text-[13px]">
                {FOOTER_COPY.logos.movement.caption}
              </span>
            </div>

            {/* 3. Rosmolodezh.Grants (strictly on pure #FFFFFF for black text legibility) */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="inline-flex items-center justify-center p-2">
                <img
                  src={FOOTER_COPY.logos.rosmolodezh.src}
                  alt={FOOTER_COPY.logos.rosmolodezh.alt}
                  width={FOOTER_COPY.logos.rosmolodezh.width}
                  height={FOOTER_COPY.logos.rosmolodezh.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-[52px] w-[184px] object-contain md:h-[64px] md:w-[227px]"
                />
              </div>
              <span className="text-[12px] leading-[1.4] text-ink-muted md:text-[13px]">
                {FOOTER_COPY.logos.rosmolodezh.caption}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Zone B: Footer bar on #E6E1D5 */}
      <div className="bg-raised py-6 md:py-8">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="text-[14px] font-medium leading-[1.4] text-ink">
              {FOOTER_COPY.barLeft}
            </p>

            <nav aria-label="Официальные сообщества" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {FOOTER_COPY.barLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-ink-secondary hover:text-accent md:min-h-0"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only"> (откроется в новой вкладке)</span>
                </a>
              ))}
            </nav>

            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-[14px] font-medium text-accent hover:text-accent-hover md:min-h-0 md:self-auto"
            >
              <span>{FOOTER_COPY.backToTop}</span>
              <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 max-w-[82ch] border-t border-rule pt-4 text-[12px] leading-[1.55] text-ink-muted md:text-[13px]">
            {FOOTER_COPY.privacyNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
