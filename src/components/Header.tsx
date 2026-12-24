import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/useReveal';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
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
      <div className="flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 h-14 sm:h-16">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#1A1A1E] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
        >
          Helma.
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525C]"
        >
          {NAV_LINKS.map((link) => {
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
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#1A1A1E] text-white text-xs font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#33333B] hover:-translate-y-0.5 transition-all"
          >
            Say Hello
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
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
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-black/[0.06] px-5 py-4 flex flex-col gap-1 animate-drawer-down"
        >
          {NAV_LINKS.map((link) => (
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
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-[#1A1A1E] text-white text-sm font-semibold"
          >
            Say Hello
          </a>
        </nav>
      )}
    </header>
  );
}
