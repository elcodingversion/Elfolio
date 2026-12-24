import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedEducation, UI_COPY } from '../data/translations';
import { AsteriskSticker, SelectionHeading, ToolTileIcon } from './EditorialDecor';
import { CountUp, Reveal } from './Reveal';

const MINI_TOOL_IDS = ['laravel', 'php', 'typescript', 'mysql', 'aistudio', 'github', 'canva'];

export function AboutSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].about;
  const education = getLocalizedEducation(lang);

  return (
    <section
      id="about"
      className="bg-white px-4 sm:px-8 md:px-14 py-14 sm:py-20 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left column (above about me on mobile): Clean studio portrait + mini tool dock */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <Reveal variant="left" className="relative w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[325px]">
            <div className="relative w-full aspect-[3/4] rounded-[28px] bg-[#D8EEFD] p-2.5 shadow-[0_18px_44px_rgba(32,78,122,0.13)] rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
              <div className="w-full h-full overflow-hidden rounded-[20px] bg-[#EFECE5]">
                <img
                  src={PROFILE.portraitStudio}
                  alt={t.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 rounded-full bg-[#FBF099]/90 shadow-xs"
              />
            </div>

            <AsteriskSticker
              color="#68B8F6"
              size={36}
              className="absolute -bottom-3 right-0 sm:-right-3 z-30 animate-float-gentle"
            />
          </Reveal>

          {/* Mini icon dock beneath portrait collage */}
          <div className="mt-6 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-2xl bg-[#F4F4F7] border border-black/[0.05] flex-wrap justify-center max-w-full">
            {MINI_TOOL_IDS.map((id, idx) => (
              <Reveal
                key={id}
                variant="scale"
                delay={120 + idx * 55}
                className="transition-transform duration-150 hover:-translate-y-1"
              >
                <div title={id}>
                  <ToolTileIcon id={id} size={34} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right column: Bio, Education snapshot & concise metrics */}
        <div className="lg:col-span-7">
          <Reveal variant="up" className="mb-6">
            <SelectionHeading barColor="#68B8F6" bgColor="#D8EEFD">
              {t.heading}
            </SelectionHeading>
          </Reveal>

          <Reveal variant="up" delay={100} as="p" className="text-base sm:text-[17px] leading-[1.7] text-[#1A1A1E] max-w-[62ch]">
            {t.bioBeforeSchool}
            <span
              className="marker-yellow marker-sweep font-medium"
              style={{ ['--marker-delay' as string]: '280ms' }}
            >
              {t.bioSchool}
            </span>
            {t.bioAfterSchool}
            <span
              className="marker-blue marker-sweep font-medium"
              style={{ ['--marker-delay' as string]: '520ms' }}
            >
              {t.bioFocus}
            </span>
            {t.bioAfterFocus}
            <span
              className="marker-lavender marker-sweep font-medium"
              style={{ ['--marker-delay' as string]: '760ms' }}
            >
              {t.bioAi}
            </span>
            {t.bioEnd}
          </Reveal>
          <Reveal variant="up" delay={180} as="p" className="mt-4 text-[15px] sm:text-base leading-[1.72] text-[#52525C] max-w-[62ch]">
            {t.bioRest}
          </Reveal>

          {/* Compact Education Block */}
          <Reveal variant="up" delay={240} className="mt-8 pt-6 border-t border-black/[0.07]">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D8EEFD] text-[#1A5D94]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#1A1A1E]">
                  {education.school}
                </h3>
                <p className="text-sm text-[#52525C]">
                  {education.major}
                  <span className="mx-2 text-[#A1A1AA]" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[13px]">{education.period}</span>
                </p>
                <p className="mt-1 text-sm font-medium text-[#1A1A1E]">
                  {t.finalGradeLabel}{' '}
                  <span
                    className="font-mono tabular-nums marker-yellow marker-sweep"
                    style={{ ['--marker-delay' as string]: '420ms' }}
                  >
                    {education.finalGrade}
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3 Clean Numeric Facts (claim-to-proof, unboxed editorial grid) */}
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-black/[0.07]">
            {t.quickStats.map((stat, idx) => (
              <Reveal key={stat.value} variant="up" delay={280 + idx * 90} className="min-w-0">
                <div className="font-display text-xl min-[400px]:text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#1A1A1E] tabular-nums flex flex-wrap items-baseline gap-x-1">
                  <CountUp value={stat.value} duration={1150 + idx * 140} />
                  {stat.unit && (
                    <span className="text-[11px] sm:text-base font-medium text-[#52525C] whitespace-nowrap">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] sm:text-[13px] text-[#52525C] leading-snug">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
