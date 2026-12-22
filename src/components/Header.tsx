import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, ExternalLink, Menu, X } from 'lucide-react';
import { HEADER_NAV } from '../data/siteContent';

interface HeaderProps {
  isExpired: boolean;
}

export function Header({ isExpired }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const ctaLabel = isExpired ? 'Перейти к каналам' : 'Сохранить дату';
  const ctaHref = isExpired ? '#channels' : '#reminder';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus first focusable element inside the drawer
    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];
    focusables[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main" className="skip-link">
        Перейти к основному содержимому
      </a>

      <header
        className={`sticky top-0 z-40 h-[60px] w-full transition-colors duration-150 lg:h-[72px] ${
          scrolled
            ? 'border-b border-rule bg-[rgba(242,239,232,0.94)] backdrop-blur-sm'
            : 'border-b border-transparent bg-paper'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-2 px-3 min-[360px]:px-4 md:px-6 lg:gap-6 lg:px-8">
          <a
            href="#top"
            aria-label="Ямальская школа дипломатии — вернуться в начало"
            className="inline-flex h-[44px] shrink-0 items-center rounded-[4px] bg-ink px-1 py-1 lg:h-[56px] lg:px-2"
          >
            <img
              src="./assets/logo-yamdiplomacy.png"
              alt=""
              width={1164}
              height={614}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block h-[36px] w-[68px] object-contain lg:h-[48px] lg:w-[91px]"
            />
          </a>

          <nav aria-label="Главная навигация" className="hidden items-center gap-2 lg:flex">
            {HEADER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-[4px] px-3 text-[15px] font-medium leading-[1.2] text-ink-secondary transition-colors duration-150 hover:bg-raised hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={ctaHref}
              className="header-cta-inline press-btn min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-transparent bg-accent px-2 text-[14px] font-medium leading-[1.2] text-inverse hover:bg-accent-hover active:bg-accent-active min-[360px]:px-3 min-[480px]:px-5 lg:text-[15px]"
            >
              {isExpired ? (
                <ExternalLink
                  className="hidden h-4 w-4 shrink-0 min-[480px]:inline-block"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <CalendarPlus
                  className="hidden h-4 w-4 shrink-0 min-[480px]:inline-block"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              <span>{ctaLabel}</span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              aria-controls="mobile-nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="press-btn inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-border-control bg-card text-ink hover:bg-raised lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню навигации"
          id="mobile-nav"
        >
          <div
            className="fixed inset-0 bg-[rgba(15,27,45,0.48)]"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            ref={drawerRef}
            className="fixed right-0 top-0 flex h-full w-full max-w-[320px] flex-col border-l border-rule bg-surface p-5 shadow-[0_8px_24px_rgba(15,27,45,0.14)]"
          >
            <div className="mb-6 flex items-center justify-between border-b border-rule pb-4">
              <span className="font-mono text-[13px] font-medium tracking-[0.02em] text-ink-muted">
                Навигация
              </span>
              <button
                type="button"
                aria-label="Закрыть меню навигации"
                onClick={() => setMenuOpen(false)}
                className="press-btn inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-border-control bg-card text-ink hover:bg-raised"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <a
              href={ctaHref}
              onClick={() => setMenuOpen(false)}
              className="press-btn mb-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-4 text-[15px] font-medium text-inverse hover:bg-accent-hover"
            >
              {isExpired ? (
                <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{ctaLabel}</span>
            </a>

            <nav aria-label="Разделы страницы" className="flex flex-col gap-1">
              {HEADER_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] items-center rounded-[4px] px-3 text-[16px] font-medium text-ink hover:bg-raised"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#quiz"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center rounded-[4px] px-3 text-[16px] font-medium text-ink hover:bg-raised"
              >
                Проверка готовности
              </a>
              <a
                href="#channels"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center rounded-[4px] px-3 text-[16px] font-medium text-ink hover:bg-raised"
              >
                Официальные каналы
              </a>
            </nav>

            <div className="mt-auto border-t border-rule pt-4 text-[13px] leading-[1.5] text-ink-muted">
              Ямальская школа дипломатии
              <br />
              Губкинский · ЯНАО · 2027
            </div>
          </div>
        </div>
      )}
    </>
  );
}
