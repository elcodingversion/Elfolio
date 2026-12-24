import { ArrowDownRight } from 'lucide-react';
import { CATEGORIES, type ProjectCategoryId } from '../data/portfolio';
import { Reveal, SplitText } from './Reveal';

interface TableOfContentSectionProps {
  onSelectCategory: (id: ProjectCategoryId) => void;
}

export function TableOfContentSection({ onSelectCategory }: TableOfContentSectionProps) {
  return (
    <section
      id="categories"
      className="bg-white px-4 sm:px-8 md:px-14 pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Editorial subtle ribbon divider */}
      <Reveal variant="fade" className="overflow-hidden border-y border-black/[0.07] py-3 mb-16 sm:mb-20 select-none">
        <div className="flex w-max animate-marquee text-xs font-mono tracking-[0.06em] text-[#71717A]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>web development</span>
              <span aria-hidden="true">·</span>
              <span>ai &amp; vibe coding</span>
              <span aria-hidden="true">·</span>
              <span>final projects &amp; training</span>
              <span aria-hidden="true">·</span>
              <span>quality control &amp; qa</span>
              <span aria-hidden="true">·</span>
              <span>laravel &amp; php</span>
              <span aria-hidden="true">·</span>
              <span>typescript &amp; google ai studio</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Oversized centered editorial heading echoing reference */}
      <div className="text-center mb-10 sm:mb-16">
        <SplitText
          as="h2"
          text="table of content"
          step={85}
          className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.1rem,6.5vw,4.8rem)] text-[#1A1A1E] text-balance"
        />
        <Reveal variant="up" delay={180} as="p" className="mt-3 text-sm sm:text-[15px] text-[#52525C] max-w-lg mx-auto">
          Four disciplines spanning 12 real projects — click any category to filter the works below.
        </Reveal>
      </div>

      {/* Playful Category Cards echoing reference's clean 1-line pastel labels */}
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-[1040px] mx-auto">
        {CATEGORIES.map((cat, idx) => {
          const tilt =
            idx % 4 === 0
              ? 'lg:-rotate-[1.5deg]'
              : idx % 4 === 1
              ? 'lg:rotate-[1.2deg]'
              : idx % 4 === 2
              ? 'lg:-rotate-[1deg]'
              : 'lg:rotate-[1.6deg]';

          return (
            <Reveal key={cat.id} variant="up" delay={idx * 95}>
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group w-full flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68B8F6] rounded-3xl p-3 transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 ${tilt}`}
              >
                {/* Small editorial index number above card */}
                <div className="w-full flex items-center justify-between text-xs font-mono text-[#71717A] tabular-nums mb-2 px-1">
                  <span>({cat.number})</span>
                  <span>{cat.count} projects</span>
                </div>

                {/* Thumbnail visual card */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4F4F7] border border-black/[0.06] shadow-[0_10px_28px_rgba(26,26,30,0.08)]">
                  <img
                    src={cat.thumbnail}
                    alt={`${cat.title} preview`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      cat.thumbnailPosition || 'object-top'
                    } transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-end justify-end p-2.5">
                    <span className="h-8 w-8 rounded-full bg-white text-[#1A1A1E] inline-flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
                      <ArrowDownRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Pastel marker label beneath thumbnail */}
                <span
                  className={`mt-4 inline-block px-3 py-1 rounded-lg font-display text-[15px] font-bold ${cat.swatchBg} ${cat.swatchText}`}
                >
                  {cat.title}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#52525C] max-w-[24ch]">
                  {cat.description}
                </p>
              </button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
