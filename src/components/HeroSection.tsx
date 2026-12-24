import {
  User,
  GraduationCap,
  Wrench,
  FolderOpen,
  LayoutGrid,
  Briefcase,
  Mail,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { AsteriskSticker, MacFolder, SelectionHeading } from './EditorialDecor';
import { Typewriter } from './Reveal';
import { useScrollY } from '../hooks/useReveal';

const DOCK_ITEMS = [
  { href: '#about', key: 'about', icon: User, bg: 'bg-[#68B8F6]', fg: 'text-white' },
  { href: '#experience', key: 'education', icon: GraduationCap, bg: 'bg-[#FBF099]', fg: 'text-[#1A1A1E]' },
  { href: '#skills', key: 'skills', icon: Wrench, bg: 'bg-[#E5DCFC]', fg: 'text-[#4C368B]' },
  { href: '#experience', key: 'experience', icon: FolderOpen, bg: 'bg-[#4AA3EC]', fg: 'text-white' },
  { href: '#categories', key: 'contents', icon: LayoutGrid, bg: 'bg-[#FBE4F4]', fg: 'text-[#8F2D6B]' },
  { href: '#projects', key: 'projects', icon: Briefcase, bg: 'bg-[#1A1A1E]', fg: 'text-white' },
  { href: '#contact', key: 'contact', icon: Mail, bg: 'bg-[#F4C948]', fg: 'text-[#1A1A1E]' },
] as const;

export function HeroSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].hero;
  const scrollY = useScrollY(700);
  const driftSlow = scrollY * -0.14;
  const driftFast = scrollY * 0.1;
  const driftMid = scrollY * -0.08;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#E6EDF3] bg-paper-dots px-4 sm:px-8 md:px-12 pt-6 sm:pt-12 md:pt-16 pb-10 sm:pb-14"
    >
      {/* Subtle top editorial hairline metadata */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] font-medium text-[#52525C] mb-8 sm:mb-12 animate-hero-fade-down"
        style={{ ['--anim-delay' as string]: '40ms' }}
      >
        <span>{PROFILE.location}</span>
        <span className="font-mono tabular-nums">{t.edition} {PROFILE.year}</span>
      </div>

      {/* Pure Typographic Magazine Cover Composition (no photo or ID card) */}
      <div className="relative mx-auto max-w-[920px] flex flex-col items-center text-center py-4 sm:py-8">
        {/* Decorative floating stickers around typography with subtle scroll parallax */}
        <div
          className="hidden sm:flex items-center justify-center absolute left-2 md:left-8 top-0 z-20 will-change-transform"
          style={{ transform: `translate3d(0, ${driftSlow}px, 0)` }}
        >
          <div
            className="animate-hero-pop"
            style={{ ['--anim-delay' as string]: '520ms' }}
          >
            <div
              className="animate-float-slow"
              style={{ ['--float-rot' as string]: '-9deg' }}
            >
              <span className="px-4 py-1.5 rounded-xl bg-[#FBF099] text-[#1A1A1E] font-display text-sm font-bold shadow-[0_8px_20px_rgba(32,78,122,0.1)]">
                {PROFILE.year}
              </span>
            </div>
          </div>
        </div>

        <div
          className="hidden sm:block absolute left-8 md:left-20 bottom-40 z-20 will-change-transform"
          style={{ transform: `translate3d(0, ${driftFast}px, 0)` }}
        >
          <div
            className="animate-hero-pop"
            style={{ ['--anim-delay' as string]: '660ms' }}
          >
            <div
              className="animate-float-gentle"
              style={{ animationDelay: '0.7s' }}
            >
              <MacFolder color="#68B8F6" tabColor="#4A9BE4" size={56} className="drop-shadow-[0_8px_16px_rgba(32,78,122,0.14)] -rotate-[12deg]" />
            </div>
          </div>
        </div>

        <div
          className="hidden sm:flex items-center justify-center absolute right-2 md:right-8 top-4 z-20 will-change-transform"
          style={{ transform: `translate3d(0, ${driftMid}px, 0)` }}
        >
          <div
            className="animate-hero-pop"
            style={{ ['--anim-delay' as string]: '580ms' }}
          >
            <div
              className="animate-float-slow"
              style={{ ['--float-rot' as string]: '6deg', animationDelay: '0.4s' }}
            >
              <span className="px-4 py-1.5 rounded-xl bg-[#E5DCFC] text-[#35265E] font-display text-xs font-bold shadow-[0_8px_20px_rgba(32,78,122,0.1)]">
                Laravel · AI · QA
              </span>
            </div>
          </div>
        </div>

        <div
          className="hidden md:block absolute right-14 bottom-44 z-20 will-change-transform"
          style={{ transform: `translate3d(0, ${driftSlow * 0.75}px, 0)` }}
        >
          <div
            className="animate-hero-pop"
            style={{ ['--anim-delay' as string]: '740ms' }}
          >
            <div
              className="animate-float-gentle"
              style={{ animationDelay: '1.1s' }}
            >
              <AsteriskSticker color="#68B8F6" size={44} />
            </div>
          </div>
        </div>

        <div
          className="hidden md:block absolute left-[28%] -top-4 z-10 will-change-transform"
          style={{ transform: `translate3d(0, ${driftFast * 0.6}px, 0)` }}
        >
          <div
            className="animate-hero-pop"
            style={{ ['--anim-delay' as string]: '820ms' }}
          >
            <div
              className="animate-float-gentle"
              style={{ animationDelay: '1.4s' }}
            >
              <AsteriskSticker color="#F4C948" size={26} />
            </div>
          </div>
        </div>

        {/* Small playful typewriter eyebrow above title */}
        <p className="text-xs sm:text-sm font-mono tracking-[0.06em] text-[#4A6B88] mb-5 sm:mb-6 min-h-[1.5em] flex items-center justify-center">
          <Typewriter
            phrases={[...t.roles]}
            typingSpeed={55}
            deletingSpeed={30}
            pauseMs={1800}
            startDelay={220}
          />
        </p>

        {/* Oversized Expressive Editorial Wordmark with Selection Handles */}
        <div
          className="relative z-10 max-w-full will-change-transform"
          style={{ transform: `translate3d(0, ${scrollY * -0.06}px, 0)` }}
        >
          <h1
            className="flex flex-col items-center max-w-full animate-hero-pop"
            style={{ ['--anim-delay' as string]: '180ms' }}
          >
            <SelectionHeading
              barColor="#4AA3EC"
              bgColor="#FFFFFF"
              size="lg"
              heroAnimate
              className="text-[clamp(2.45rem,11vw,7.4rem)]! px-4! sm:px-8! py-1.5! sm:py-3! rounded-lg shadow-[0_14px_40px_rgba(32,78,122,0.08)] whitespace-nowrap"
            >
              portfolio
            </SelectionHeading>
          </h1>
        </div>

        {/* Real Name & Identity beneath headline */}
        <div className="relative z-20 mt-7 sm:mt-9 max-w-2xl px-1">
          <p
            className="font-display text-xl min-[400px]:text-2xl sm:text-3xl md:text-[34px] font-bold tracking-[-0.03em] text-[#1A1A1E] text-balance animate-hero-rise"
            style={{ ['--anim-delay' as string]: '360ms' }}
          >
            <span
              className="marker-yellow marker-sweep-hero px-1.5"
              style={{ ['--marker-delay' as string]: '620ms' }}
            >
              {PROFILE.name}
            </span>
          </p>
          <p
            className="mt-3 text-[13px] sm:text-base text-[#52525C] leading-relaxed text-balance animate-hero-rise"
            style={{ ['--anim-delay' as string]: '470ms' }}
          >
            {t.tagline}
          </p>

          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-3 animate-hero-rise"
            style={{ ['--anim-delay' as string]: '580ms' }}
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#1A1A1E] text-white text-sm font-semibold hover:bg-[#32323A] hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              {t.viewProjects}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-white text-[#1A1A1E] text-sm font-semibold shadow-xs hover:bg-[#FBF099] hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              {t.aboutMe}
            </a>
          </div>
        </div>

        {/* Playful macOS-Inspired Interactive Quick Dock */}
        <nav
          aria-label={t.dockAria}
          className="mt-10 sm:mt-14 inline-flex items-center gap-1.5 min-[420px]:gap-2 sm:gap-2.5 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-white/85 backdrop-blur-md shadow-[0_12px_32px_rgba(32,78,122,0.08)] border border-white max-w-full overflow-x-auto no-scrollbar animate-hero-rise"
          style={{ ['--anim-delay' as string]: '660ms' }}
        >
          {DOCK_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const label = t.dock[item.key];
            return (
              <a
                key={item.key}
                href={item.href}
                title={label}
                aria-label={`${t.jumpTo} ${label}`}
                className="group relative flex flex-col items-center shrink-0 animate-hero-pop"
                style={{ ['--anim-delay' as string]: `${700 + idx * 45}ms` }}
              >
                <span
                  className={`flex items-center justify-center h-9 w-9 min-[420px]:h-10 min-[420px]:w-10 sm:h-11 sm:w-11 rounded-xl ${item.bg} ${item.fg} shadow-[0_4px_12px_rgba(32,78,122,0.12)] transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-110`}
                >
                  <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
                </span>
                <span className="mt-1 text-[10px] font-medium text-[#52525C] group-hover:text-[#1A1A1E] transition-colors hidden sm:block whitespace-nowrap">
                  {label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
