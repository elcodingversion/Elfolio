import { ArrowUpRight, Eye } from 'lucide-react';
import {
  type LightboxPayload,
  type ProjectCategoryId,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedCategories,
  getLocalizedProjects,
  UI_COPY,
} from '../data/translations';
import { SelectionHeading } from './EditorialDecor';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  activeCategory: 'all' | ProjectCategoryId;
  onCategoryChange: (cat: 'all' | ProjectCategoryId) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProjectsSection({
  activeCategory,
  onCategoryChange,
  onOpenLightbox,
}: ProjectsSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].projects;
  const categories = getLocalizedCategories(lang);
  const projects = getLocalizedProjects(lang);

  const categoryMap = Object.fromEntries(
    categories.map((c) => [c.id, c])
  ) as Record<ProjectCategoryId, (typeof categories)[number]>;

  const visibleProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="bg-[#F7F7FA] px-4 sm:px-8 md:px-14 py-14 sm:py-24 border-y border-black/[0.05]"
    >
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div>
          <Reveal variant="up">
            <SelectionHeading barColor="#B79FF5" bgColor="#E5DCFC">
              {t.heading}
            </SelectionHeading>
          </Reveal>
          <Reveal variant="up" delay={100} as="p" className="mt-3 text-sm sm:text-[15px] text-[#52525C] max-w-xl">
            {t.subtitle}
          </Reveal>
        </div>

        {/* Interactive filter bar (functional segmented tabs) */}
        <Reveal
          variant="up"
          delay={140}
          className="w-fit"
        >
          <div
            role="tablist"
            aria-label={t.filterAria}
            className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-black/[0.06] shadow-xs w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#1A1A1E] text-white'
                  : 'text-[#52525C] hover:text-[#1A1A1E] hover:bg-[#F4F4F7]'
              }`}
            >
              {t.allTab} ({projects.length})
            </button>
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? `${cat.swatchBg} text-[#1A1A1E]`
                      : 'text-[#52525C] hover:text-[#1A1A1E] hover:bg-[#F4F4F7]'
                  }`}
                >
                  {cat.shortTitle} ({cat.count})
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Editorial Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {visibleProjects.map((project, idx) => {
          const cat = categoryMap[project.category];
          const primaryImage = project.images[0];
          const isFeaturedWide =
            activeCategory === 'all' && (idx === 0 || idx === 4);

          const cardContent = (
            <article
              className="group h-full rounded-2xl bg-white border border-black/[0.05] shadow-[0_2px_14px_rgba(26,26,30,0.04)] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(26,26,30,0.09)]"
            >
              {/* Screenshot frame */}
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: project.title,
                    subtitle: project.subtitle,
                    categoryLabel: cat.title,
                    role: project.role,
                    description: project.description,
                    meta: project.stack,
                    images: project.images,
                    liveUrl: project.liveUrl,
                    liveLabel: project.liveLabel,
                  })
                }
                className={`relative w-full overflow-hidden bg-[#ECECF1] cursor-pointer text-left ${
                  isFeaturedWide
                    ? 'aspect-[16/9]'
                    : 'aspect-[4/3]'
                }`}
                aria-label={`${t.preview} ${project.title}`}
              >
                <img
                  src={primaryImage.src}
                  alt={`${project.title} — ${project.subtitle}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    primaryImage.position || 'object-top'
                  } ${
                    primaryImage.zoom ? 'scale-[1.18] group-hover:scale-[1.23]' : 'group-hover:scale-[1.04]'
                  } transition-transform duration-500`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#1A1A1E] text-xs font-semibold shadow-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                    <Eye className="h-3.5 w-3.5" />
                    {t.preview}{project.images.length > 1 ? ` (${project.images.length})` : ''}
                  </span>
                </div>
              </button>

              {/* Card Body — crisp unboxed metadata */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#71717A] mb-2">
                    <span className="font-mono tabular-nums">{project.index}</span>
                    <span className="truncate">{cat.title}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#1A1A1E] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-[13px] font-medium text-[#52525C] mt-0.5">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-black/[0.06] flex flex-col gap-3">
                  <p className="text-xs text-[#52525C]">
                    <span className="font-semibold text-[#1A1A1E]">{t.role}</span> {project.role}
                  </p>
                  <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-2.5">
                    <p className="text-xs font-mono text-[#71717A] leading-snug min-w-0">
                      {project.stack.join(' · ')}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3.5 py-2 sm:py-1.5 rounded-full bg-[#1A1A1E] text-white text-xs font-semibold hover:bg-[#33333B] transition-colors whitespace-nowrap"
                        >
                          {t.live}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            title: project.title,
                            subtitle: project.subtitle,
                            categoryLabel: cat.title,
                            role: project.role,
                            description: project.description,
                            meta: project.stack,
                            images: project.images,
                            liveUrl: project.liveUrl,
                            liveLabel: project.liveLabel,
                          })
                        }
                        className="inline-flex items-center px-3.5 py-2 sm:py-1.5 rounded-full bg-[#F4F4F7] text-[#1A1A1E] text-xs font-semibold hover:bg-[#FBF099] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {t.details}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );

          if (activeCategory !== 'all') {
            return (
              <div
                key={`${activeCategory}-${project.id}`}
                className="animate-card-enter"
                style={{ ['--anim-delay' as string]: `${idx * 70}ms` }}
              >
                {cardContent}
              </div>
            );
          }

          return (
            <Reveal
              key={project.id}
              variant="up"
              delay={(idx % 3) * 85}
              threshold={0.05}
              rootMargin="0px 0px -30px 0px"
              className={isFeaturedWide ? 'lg:col-span-2' : ''}
            >
              {cardContent}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
