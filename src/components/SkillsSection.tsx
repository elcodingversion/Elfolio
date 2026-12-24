import { useLanguage } from '../context/LanguageContext';
import { getLocalizedSkillGroups, getLocalizedSoftSkills, UI_COPY } from '../data/translations';
import { AsteriskSticker, SelectionHeading, ToolTileIcon } from './EditorialDecor';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].skills;
  const skillGroups = getLocalizedSkillGroups(lang);
  const softSkills = getLocalizedSoftSkills(lang);

  return (
    <section
      id="skills"
      className="bg-[#F7F7FA] px-4 sm:px-8 md:px-14 py-14 sm:py-22 border-y border-black/[0.05]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <Reveal variant="up">
            <SelectionHeading barColor="#F4C948" bgColor="#FBF099">
              {t.heading}
            </SelectionHeading>
          </Reveal>
          <Reveal variant="up" delay={100} as="p" className="mt-3 text-sm sm:text-[15px] text-[#52525C] max-w-xl">
            {t.subtitle}
          </Reveal>
        </div>
        <Reveal variant="scale" delay={160} className="hidden sm:block shrink-0">
          <AsteriskSticker
            color="#B79FF5"
            size={36}
            className="animate-float-gentle"
          />
        </Reveal>
      </div>

      {/* Technical Stack Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {skillGroups.map((group, groupIdx) => {
          const spanClass =
            group.id === 'languages'
              ? 'lg:col-span-6'
              : group.id === 'ai-tools'
              ? 'lg:col-span-6'
              : 'lg:col-span-12';

          return (
            <Reveal
              key={group.id}
              variant="up"
              delay={groupIdx * 80}
              threshold={0.04}
              rootMargin="0px 0px -24px 0px"
              className={`${spanClass} rounded-2xl bg-white p-6 sm:p-7 shadow-[0_2px_12px_rgba(26,26,30,0.04)] border border-black/[0.04]`}
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#1A1A1E]">
                  <span className={`px-2 py-0.5 rounded-md ${group.accentBg}`}>
                    {group.title}
                  </span>
                </h3>
                <span className="text-xs font-mono tabular-nums text-[#71717A]">
                  {group.items.length} {group.items.length === 1 ? t.toolSingular : t.toolPlural}
                </span>
              </div>

              <div
                className={`grid gap-2.5 sm:gap-3 ${
                  group.id === 'admin'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {group.items.map((item, itemIdx) => (
                  <Reveal
                    key={item.id}
                    variant="scale"
                    delay={80 + groupIdx * 60 + itemIdx * 40}
                    className="group flex items-center gap-2.5 sm:gap-3 p-2 sm:p-2.5 rounded-xl hover:bg-[#F7F7FA] transition-colors"
                  >
                    <div className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 shrink-0">
                      <ToolTileIcon id={item.id} size={40} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] sm:text-sm font-semibold text-[#1A1A1E] leading-tight">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#71717A] leading-tight mt-0.5">{item.note}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Soft Skills Row */}
      <div className="mt-8">
        <Reveal variant="up" as="h3" className="font-display text-base font-bold text-[#1A1A1E] mb-4">
          {t.softSkillsHeading}
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {softSkills.map((skill, idx) => (
            <Reveal
              key={skill.tint}
              variant="up"
              delay={idx * 75}
              className="rounded-2xl bg-white p-5 border border-black/[0.04] shadow-[0_2px_10px_rgba(26,26,30,0.03)] hover:-translate-y-0.5 transition-transform duration-200"
            >
              <span
                className={`inline-block font-mono text-xs font-medium px-2 py-0.5 rounded-md ${skill.tint} text-[#1A1A1E] tabular-nums mb-3`}
              >
                0{idx + 1}
              </span>
              <h4 className="font-display text-[15px] font-bold leading-snug text-[#1A1A1E]">
                {skill.title}
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525C]">
                {skill.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
