import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  MousePointerClick,
  ZoomIn,
} from 'lucide-react';
import {
  PROFILE,
  type LightboxPayload,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedCertificates,
  getLocalizedEducation,
  getLocalizedExperiences,
  UI_COPY,
} from '../data/translations';
import { AsteriskSticker, MacFolder, SelectionHeading } from './EditorialDecor';
import { Reveal, Typewriter } from './Reveal';

type FolderTab = 'experience' | 'education' | 'certificates';

interface ExperienceSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ExperienceSection({ onOpenLightbox }: ExperienceSectionProps) {
  const [activeFolder, setActiveFolder] = useState<FolderTab>('experience');
  const { lang } = useLanguage();
  const t = UI_COPY[lang].experience;
  const experiences = getLocalizedExperiences(lang);
  const education = getLocalizedEducation(lang);
  const certificates = getLocalizedCertificates(lang);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const folderItems: Array<{
    id: FolderTab;
    label: string;
    count: string;
    color: string;
    tabColor: string;
    positionClass: string;
    delay: string;
  }> = [
    {
      id: 'experience',
      label: t.tabs.experience,
      count: t.folderCounts.experience,
      color: '#68B8F6',
      tabColor: '#489EE8',
      positionClass: 'lg:absolute lg:left-6 lg:top-8',
      delay: '0s',
    },
    {
      id: 'education',
      label: t.tabs.education,
      count: t.folderCounts.education,
      color: '#8ECBF8',
      tabColor: '#66B2EC',
      positionClass: 'lg:absolute lg:left-14 lg:bottom-8',
      delay: '0.6s',
    },
    {
      id: 'certificates',
      label: t.tabs.certificates,
      count: t.folderCounts.certificates,
      color: '#B79FF5',
      tabColor: '#9A7EEF',
      positionClass: 'lg:absolute lg:right-10 lg:top-10',
      delay: '0.3s',
    },
  ];

  return (
    <section
      id="experience"
      className="bg-white px-4 sm:px-8 md:px-14 py-14 sm:py-24"
    >
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <Reveal variant="up">
          <SelectionHeading barColor="#68B8F6" bgColor="#D8EEFD">
            {t.heading}
          </SelectionHeading>
        </Reveal>
        <Reveal variant="up" delay={110} as="p" className="mt-3 text-sm sm:text-[15px] text-[#52525C]">
          {t.subtitle}
        </Reveal>
      </div>

      {/* Playful Desktop Collage Stage inspired directly by the reference image */}
      <Reveal
        variant="scale"
        delay={120}
        className="relative mx-auto max-w-[960px] rounded-3xl bg-[#FAFAFC] bg-paper-dots border border-black/[0.05] px-4 py-7 sm:px-8 sm:py-10 lg:min-h-[360px] flex flex-col lg:flex-row items-center justify-center gap-7 lg:gap-8"
      >
        {/* Center minimalist Finder archive card (avoids duplicating About Me imagery) */}
        <div className="relative z-10 w-full max-w-[260px] rounded-2xl bg-white shadow-[0_18px_40px_rgba(32,78,122,0.14)] border border-black/[0.06] overflow-hidden sm:-rotate-[2deg] hover:rotate-0 transition-transform duration-300 shrink-0">
          <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#E8F4FE] border-b border-black/[0.05]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF605C]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD44]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00CA4E]" aria-hidden="true" />
            <span className="ml-2 text-[11px] font-mono text-[#41607D]">archive.app</span>
          </div>
          <div className="p-5 bg-gradient-to-b from-white to-[#F2F8FE]">
            <p className="text-[11px] font-mono text-[#4A80B0]">Purwakarta, Indonesia</p>
            <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#1A1A1E] leading-tight">
              {t.archiveTitleLine1}<br />{t.archiveTitleLine2}
            </h3>
            <div className="mt-4 pt-3 border-t border-black/[0.06] space-y-1.5 text-xs text-[#52525C]">
              <p className="flex justify-between">
                <span>{t.rolesLabel}</span>
                <span className="font-mono text-[#1A1A1E] tabular-nums">{t.rolesCount}</span>
              </p>
              <p className="flex justify-between">
                <span>{t.educationLabel}</span>
                <span className="font-mono text-[#1A1A1E] tabular-nums">2023–26</span>
              </p>
              <p className="flex justify-between">
                <span>{t.certificatesLabel}</span>
                <span className="font-mono text-[#1A1A1E] tabular-nums">{t.certificatesCount}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Floating Interactive Folders */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:contents gap-4 w-full max-w-md lg:max-w-none">
          {folderItems.map((folder) => {
            const isActive = activeFolder === folder.id;
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => setActiveFolder(folder.id)}
                className={`${folder.positionClass} group flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68B8F6] ${
                  isActive
                    ? 'scale-105'
                    : 'opacity-85 hover:opacity-100 hover:-translate-y-1.5'
                } lg:animate-float-gentle`}
                style={{ animationDelay: folder.delay }}
              >
                <div className="relative">
                  <MacFolder
                    color={folder.color}
                    tabColor={folder.tabColor}
                    size={84}
                    className={`drop-shadow-[0_10px_18px_rgba(26,26,30,0.1)] transition-transform duration-200 ${
                      isActive ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-8 rounded-full bg-[#1A1A1E]"
                    />
                  )}
                </div>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs sm:text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D8EEFD] text-[#1A1A1E]'
                      : 'text-[#1A1A1E] group-hover:bg-black/[0.05]'
                  }`}
                >
                  {folder.label}
                </span>
                <span className="text-[11px] font-mono text-[#71717A]">
                  {folder.count}
                </span>
              </button>
            );
          })}

          {/* 4th Folder: Direct LinkedIn / Resume Contact folder echoing reference */}
          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:absolute lg:right-14 lg:bottom-8 group flex flex-col items-center gap-1.5 p-2 rounded-2xl opacity-90 hover:opacity-100 hover:-translate-y-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68B8F6] lg:animate-float-gentle"
            style={{ animationDelay: '1.1s' }}
          >
            <MacFolder
              color="#68B8F6"
              tabColor="#4A9BE4"
              size={84}
              className="drop-shadow-[0_10px_18px_rgba(26,26,30,0.1)] group-hover:scale-105 transition-transform"
            />
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-xs sm:text-[13px] font-semibold text-[#1A1A1E] group-hover:bg-[#FBF099]">
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] font-mono text-[#71717A]">{t.folderCounts.linkedin}</span>
          </a>
        </div>

        {/* Cheeky macOS context menu floating ornament on xl desktop (avoids overlap at 1024px) */}
        <div className="hidden xl:flex flex-col w-[118px] rounded-xl bg-white/95 backdrop-blur-md shadow-[0_12px_28px_rgba(26,26,30,0.12)] border border-black/[0.06] py-1.5 text-[11px] font-medium text-[#1A1A1E] absolute right-[20%] bottom-6 z-20">
          <button
            type="button"
            onClick={() => setActiveFolder('experience')}
            className="px-3 py-1 text-left hover:bg-[#68B8F6] hover:text-white transition-colors"
          >
            {t.contextMenu.openWork}
          </button>
          <button
            type="button"
            onClick={() => setActiveFolder('education')}
            className="px-3 py-1 text-left hover:bg-[#68B8F6] hover:text-white transition-colors"
          >
            {t.contextMenu.education}
          </button>
          <button
            type="button"
            onClick={() => setActiveFolder('certificates')}
            className="px-3 py-1 text-left hover:bg-[#68B8F6] hover:text-white transition-colors"
          >
            {t.contextMenu.awards}
          </button>
          <span className="my-1 h-px bg-black/[0.06]" />
          <button
            type="button"
            onClick={scrollToContact}
            className="px-3 py-1 text-left hover:bg-[#68B8F6] hover:text-white transition-colors"
          >
            {t.contextMenu.contact}
          </button>
        </div>

        <AsteriskSticker
          color="#F4C948"
          size={30}
          className="hidden lg:block absolute left-[24%] top-8 animate-float-slow"
        />
      </Reveal>

      {/* Finder-Style Content Explorer Window */}
      <Reveal
        variant="up"
        delay={160}
        className="mt-8 mx-auto max-w-[960px] rounded-3xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(26,26,30,0.06)] overflow-hidden"
      >
        {/* Window top bar with functional tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#F6F6F9] border-b border-black/[0.06]">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FF605C]" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD44]" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-[#00CA4E]" aria-hidden="true" />
            <span className="ml-2 text-xs font-mono text-[#52525C] hidden sm:inline">
              <Typewriter
                phrases={[`~/helma/${activeFolder}`]}
                typingSpeed={34}
                startDelay={0}
                loop={false}
              />
            </span>
          </div>

          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-black/[0.06] overflow-x-auto no-scrollbar w-full sm:w-auto max-w-full">
            {(
              [
                { id: 'experience', label: t.tabs.experience, icon: Briefcase },
                { id: 'education', label: t.tabs.education, icon: GraduationCap },
                { id: 'certificates', label: t.tabs.certificates, icon: Award },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const selected = activeFolder === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFolder(tab.id)}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#1A1A1E] text-white'
                      : 'text-[#52525C] hover:text-[#1A1A1E] hover:bg-[#F4F4F7]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Window Body */}
        <div key={activeFolder} className="p-4 sm:p-7 md:p-8 animate-panel-enter">
          {activeFolder === 'experience' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="rounded-2xl bg-[#FAFAFC] p-6 border border-black/[0.05] flex flex-col justify-between animate-card-enter"
                  style={{ ['--anim-delay' as string]: `${idx * 80}ms` }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-medium text-[#1A1A1E] tabular-nums ${exp.accentBg}`}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1A1A1E] leading-snug">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#52525C]">
                      {exp.organization}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#3F3F46]">
                      {exp.detail}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-black/[0.06] space-y-2">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-[13px] text-[#52525C] flex items-start gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#68B8F6] shrink-0"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {activeFolder === 'education' && (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/[0.07]">
                <div>
                  <p className="text-xs font-mono text-[#52525C] tabular-nums">
                    {education.period}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#1A1A1E]">
                    {education.school}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52525C]">
                    {education.major}
                  </p>
                </div>
                <div className="inline-flex items-baseline gap-2 px-4 py-2 rounded-xl bg-[#FBF099]">
                  <span className="text-xs font-medium text-[#52525C]">{t.finalGrade}</span>
                  <span className="font-display text-xl font-extrabold text-[#1A1A1E] tabular-nums">
                    {education.finalGrade}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {education.achievements.map((ach, i) => (
                  <div
                    key={ach.title}
                    className="rounded-xl bg-[#FAFAFC] p-4 border border-black/[0.05] animate-card-enter"
                    style={{ ['--anim-delay' as string]: `${i * 65}ms` }}
                  >
                    <p className="text-xs font-mono text-[#71717A] tabular-nums">
                      0{i + 1}
                    </p>
                    <h4 className="mt-1 font-display text-[15px] font-bold text-[#1A1A1E]">
                      {ach.title}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#52525C]">
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Authentic school & organization photos */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {education.photos.map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        title: photo.label,
                        categoryLabel: t.educationLightboxCategory,
                        images: [{ src: photo.src, label: photo.label }],
                      })
                    }
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2F2F5] border border-black/[0.06] cursor-pointer text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <span className="text-xs font-medium text-white line-clamp-2">
                        {photo.label}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeFolder === 'certificates' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {certificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  style={{ ['--anim-delay' as string]: `${idx * 75}ms` }}
                  onClick={() =>
                    onOpenLightbox({
                      title: cert.title,
                      subtitle: cert.issuer,
                      categoryLabel: t.certificateLightboxCategory,
                      description: cert.note,
                      meta: [
                        cert.date,
                        ...(cert.credentialId ? [`ID: ${cert.credentialId}`] : []),
                      ],
                      images: [{ src: cert.image, label: cert.title }],
                    })
                  }
                  className="group rounded-2xl bg-[#FAFAFC] p-3 border border-black/[0.05] text-left hover:shadow-[0_10px_28px_rgba(26,26,30,0.08)] hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col animate-card-enter"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-black/[0.05]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#1A1A1E] shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-3 px-1 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[15px] font-bold leading-snug text-[#1A1A1E]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#52525C]">{cert.issuer}</p>
                    </div>
                    <p className="mt-2 text-[11px] font-mono text-[#71717A] tabular-nums">
                      {cert.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quiet helper hint */}
        <div className="px-6 py-3 bg-[#FAFAFC] border-t border-black/[0.05] flex items-center justify-between text-xs text-[#71717A]">
          <span className="inline-flex items-center gap-1.5">
            <MousePointerClick className="h-3.5 w-3.5" />
            {t.hint}
          </span>
          <span className="hidden sm:inline font-mono tabular-nums">
            {certificates.length} {t.verifiedCount}
          </span>
        </div>
      </Reveal>

      {/* Compact Certificates Strip always accessible for quick scanning */}
      {activeFolder !== 'certificates' && (
        <div className="mt-8 mx-auto max-w-[960px] flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-black/[0.07]">
          <p className="text-xs font-semibold text-[#52525C]">
            {t.featuredCredentials}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#1A1A1E]">
            {certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveFolder('certificates')}
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 cursor-pointer"
              >
                <Award className="h-3.5 w-3.5 text-[#4AA3EC]" />
                <span className="font-medium">{cert.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
