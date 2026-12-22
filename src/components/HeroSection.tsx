import { useState } from 'react';
import { ArrowDown, ArrowUpRight, CalendarPlus, Check } from 'lucide-react';
import { HERO_COPY, STATIC_ICS_PATH } from '../data/siteContent';
import { buildGoogleCalendarUrl } from '../lib/ics';
import { YamalDatumBar } from './YamalDatumBar';

interface HeroSectionProps {
  isExpired: boolean;
}

export function HeroSection({ isExpired }: HeroSectionProps) {
  const [downloadedNotice, setDownloadedNotice] = useState(false);
  const googleUrl = buildGoogleCalendarUrl();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-paper pb-10 pt-8 md:pb-12 md:pt-12 xl:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 px-4 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8">
        {/* Left column (7/12) */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <YamalDatumBar />
            <span className="inline-flex items-center rounded-[4px] border border-rule-strong bg-surface px-3 py-1 font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
              {HERO_COPY.badge}
            </span>
          </div>

          <h1
            id="hero-title"
            className="font-display-serif max-w-[20ch] text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink md:text-[44px] xl:text-[52px]"
          >
            {HERO_COPY.title}
          </h1>

          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.55] text-ink-secondary md:mt-5 md:text-[17px] xl:text-[18px]">
            {isExpired ? HERO_COPY.subtitleExpired : HERO_COPY.subtitle}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {isExpired ? (
              <a
                href="#channels"
                className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium leading-[1.2] text-inverse hover:bg-accent-hover active:bg-accent-active sm:w-auto"
              >
                <span>{HERO_COPY.ctaPrimaryExpired}</span>
                <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <a
                href={STATIC_ICS_PATH}
                download="yamal-diplomacy-2027-start.ics"
                onClick={() => setDownloadedNotice(true)}
                className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium leading-[1.2] text-inverse hover:bg-accent-hover active:bg-accent-active sm:w-auto"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>{HERO_COPY.ctaPrimary}</span>
              </a>
            )}

            <a
              href="#route"
              className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-border-control bg-card px-5 py-3 text-[15px] font-medium leading-[1.2] text-ink hover:bg-raised sm:w-auto"
            >
              <span>{HERO_COPY.ctaSecondary}</span>
              <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          {!isExpired && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] leading-[1.5] text-ink-muted">
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 font-medium text-accent underline decoration-accent-border underline-offset-4 hover:text-accent-hover sm:min-h-0"
              >
                <span>{HERO_COPY.googleCalendarLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only"> (откроется в новой вкладке)</span>
              </a>
            </div>
          )}

          {downloadedNotice && !isExpired && (
            <p
              role="status"
              aria-live="polite"
              className="mt-3 rounded-[4px] border border-accent-border bg-accent-soft px-3 py-2 text-[13px] leading-[1.5] text-accent"
            >
              {HERO_COPY.icsDownloadNotice}
            </p>
          )}

          <p className="mt-3 max-w-[60ch] text-[13px] leading-[1.5] text-ink-muted">
            {isExpired ? HERO_COPY.barrierNoteExpired : HERO_COPY.barrierNote}
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-rule pt-5 sm:gap-3">
            {HERO_COPY.proofs.map((proof) => (
              <li key={proof} className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-ink">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{proof}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column (5/12): Streamlined code-built Diplomatic Dossier (no duplicated survey bars) */}
        <aside
          aria-label={HERO_COPY.dossierTitle}
          className="rounded-[12px] border border-rule-strong bg-raised p-1 lg:col-span-5"
        >
          <div className="rounded-[8px] border border-rule bg-surface p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold leading-[1.3] text-ink">
                  {HERO_COPY.dossierTitle}
                </span>
              </div>
              <span className="tabular-figures rounded-[4px] border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[12px] font-medium tracking-[0.02em] text-accent sm:text-[13px]">
                {HERO_COPY.dossierStamp}
              </span>
            </div>

            <dl className="divide-y divide-rule">
              {HERO_COPY.dossierRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[120px_1fr] sm:gap-3"
                >
                  <dt className="font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
                    {row.label}
                  </dt>
                  <dd className="tabular-figures text-[15px] font-medium leading-[1.4] text-ink">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-2 border-t border-rule pt-4">
              <a
                href="#program"
                className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-hover sm:min-h-0"
              >
                <span>{HERO_COPY.dossierFooterLink}</span>
                <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
