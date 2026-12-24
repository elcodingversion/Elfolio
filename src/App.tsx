import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TableOfContentSection } from './components/TableOfContentSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { LightboxModal } from './components/LightboxModal';
import { LanguageProvider } from './context/LanguageContext';
import type { LightboxPayload, ProjectCategoryId } from './data/portfolio';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategoryId>('all');
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const handleSelectCategoryFromToc = (categoryId: ProjectCategoryId) => {
    setActiveCategory(categoryId);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen w-full bg-[#CFE7FA] px-2 py-2 sm:px-5 sm:py-5 md:px-8 md:py-8 lg:px-10 lg:py-10 overflow-x-clip">
        {/* Main white editorial sheet framed by soft aesthetic light blue canvas */}
        <div className="mx-auto w-full max-w-[1180px] rounded-[20px] sm:rounded-[28px] md:rounded-[32px] bg-white shadow-[0_24px_70px_rgba(32,78,122,0.12)] overflow-x-clip border border-white/80">
          <Header />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection onOpenLightbox={setLightbox} />
            <TableOfContentSection onSelectCategory={handleSelectCategoryFromToc} />
            <ProjectsSection
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onOpenLightbox={setLightbox}
            />
          </main>
          <ContactSection />
        </div>

        <LightboxModal payload={lightbox} onClose={() => setLightbox(null)} />
      </div>
    </LanguageProvider>
  );
}
