import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { useScrollProgress } from '../hooks/useReveal';

const NAV_IDS = [
  { href: '#about', key: 'about' },
  { href: '#skills', key: 'skills' },
  { href: '#experience', key: 'experience' },
  { href: '#projects', key: 'projects' },
  { href: '#contact', key: 'contact' },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const scrollProgress = useScrollProgress();
  const { lang, setLang } = useLanguage();
  const t = UI_COPY[lang].nav;

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sectionIds = NAV_IDS.map((l) => l.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#E6EDF3]/92 backdrop-blur-md border-b border-black/[0.06]">
      <div className="flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-8 md:px-12 h-14 sm:h-16">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#1A1A1E] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
        >
          Helma.
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label={t.primaryAria}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525C]"
        >
          {NAV_IDS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap shrink-0 py-1 hover:text-[#1A1A1E] transition-colors after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#68B8F6] after:transition-all ${
                  isActive
                    ? 'text-[#1A1A1E] after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`}
              >
                {t[link.key]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language toggle + primary action + mobile trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Compact EN | ID pill switcher */}
          <div
            role="group"
            aria-label={t.langSwitchAria}
            className="inline-flex items-center rounded-full bg-white/85 border border-black/[0.08] p-0.5 text-[11px] font-semibold shadow-[0_1px_4px_rgba(26,26,30,0.05)]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#1A1A1E] text-white'
                  : 'text-[#52525C] hover:text-[#1A1A1E]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={`px-2 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'id'
                  ? 'bg-[#1A1A1E] text-white'
                  : 'text-[#52525C] hover:text-[#1A1A1E]'
              }`}
            >
              ID
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#1A1A1E] text-white text-xs font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#33333B] hover:-translate-y-0.5 transition-all"
          >
            {t.sayHello}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-[#1A1A1E] hover:bg-black/[0.06] transition-colors"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-[#1A1A1E]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {open && (
        <nav
          aria-label={t.mobileAria}
          className="md:hidden bg-white border-t border-black/[0.06] px-5 py-4 flex flex-col gap-1 animate-drawer-down"
        >
          {NAV_IDS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeId === link.href
                  ? 'bg-[#D8EEFD] text-[#1A1A1E]'
                  : 'text-[#1A1A1E] hover:bg-[#F4F4F7]'
              }`}
            >
              {t[link.key]}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#1A1A1E] text-white text-sm font-semibold"
          >
            {t.sayHello}
          </a>
        </nav>
      )}
    </header>
  );
}
