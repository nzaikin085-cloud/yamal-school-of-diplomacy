import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { HEADER_COPY, HEADER_NAV } from '../data/siteContent';

interface HeaderProps {
  isExpired: boolean;
}

export function Header({ isExpired }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = drawerRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeDrawer = () => {
    setMenuOpen(false);
  };

  const ctaHref = isExpired ? '#news' : '#countdown';
  const ctaFull = isExpired ? HEADER_COPY.ctaExpired : HEADER_COPY.ctaFull;
  const ctaShort = isExpired ? HEADER_COPY.ctaExpiredShort : HEADER_COPY.ctaShort;

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к основному содержанию
      </a>

      <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b-2 border-purple/15">
        <div className="mx-auto flex h-[72px] md:h-[80px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <a
            href="#top"
            aria-label={HEADER_COPY.logoAria}
            className="shrink-0 inline-flex items-center rounded-lg focus-visible:outline-offset-4"
          >
            <img
              src="./assets/logo-yamdiplomacy.png"
              alt={HEADER_COPY.logoAlt}
              width={96}
              height={51}
              className="header-logo-img h-[46px] w-[88px] sm:h-[51px] sm:w-[96px] object-contain"
            />
          </a>

          <nav
            aria-label="Главная навигация"
            className="hidden md:flex items-center gap-6 lg:gap-8 ml-auto mr-4 lg:mr-6"
          >
            {HEADER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-semibold text-purple hover:text-pink transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={ctaHref}
              className="brand-shadow inline-flex items-center gap-1.5 rounded-xl bg-yellow px-3 py-2 sm:px-4 sm:py-2.5 text-[13px] sm:text-[14px] font-bold text-purple whitespace-nowrap"
            >
              <span className="header-cta-full">{ctaFull}</span>
              <span className="header-cta-short">{ctaShort}</span>
              {isExpired ? (
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              ) : (
                <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              )}
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? HEADER_COPY.menuCloseLabel : HEADER_COPY.menuOpenLabel}
              className="brand-shadow md:hidden inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-pink text-white"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={HEADER_COPY.drawerTitle}
          id="mobile-drawer"
        >
          <button
            type="button"
            aria-label={HEADER_COPY.menuCloseLabel}
            onClick={closeDrawer}
            className="absolute inset-0 bg-purple/55 backdrop-blur-[2px] cursor-pointer"
          />
          <div
            ref={drawerRef}
            className="relative z-10 flex w-full max-w-[360px] ml-auto h-full flex-col bg-paper border-l-2 border-purple p-6 shadow-[-8px_0_0_rgba(46,29,103,0.18)]"
          >
            <div className="flex items-center justify-between pb-5 border-b-2 border-purple/15">
              <span className="text-sm font-bold text-purple/80">{HEADER_COPY.drawerTitle}</span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={HEADER_COPY.menuCloseLabel}
                className="brand-shadow inline-flex h-11 w-11 items-center justify-center rounded-full bg-yellow text-purple"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-6" aria-label="Мобильная навигация">
              {HEADER_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeDrawer}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-bold text-purple hover:bg-cream transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-pink" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-5 border-t-2 border-purple/15">
              <a
                href={ctaHref}
                onClick={closeDrawer}
                className="brand-shadow flex w-full items-center justify-center gap-2 rounded-xl bg-yellow px-5 py-3.5 text-[15px] font-bold text-purple"
              >
                <span>{ctaFull}</span>
                <ArrowDownRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
