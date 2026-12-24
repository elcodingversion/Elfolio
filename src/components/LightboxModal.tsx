import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import type { LightboxPayload } from '../data/portfolio';

interface LightboxModalProps {
  payload: LightboxPayload | null;
  onClose: () => void;
}

export function LightboxModal({ payload, onClose }: LightboxModalProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const { lang } = useLanguage();
  const t = UI_COPY[lang].lightbox;

  useEffect(() => {
    setImageIndex(0);
  }, [payload]);

  useEffect(() => {
    if (!payload) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (payload.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setImageIndex((prev) => (prev + 1) % payload.images.length);
        } else if (e.key === 'ArrowLeft') {
          setImageIndex((prev) => (prev - 1 + payload.images.length) % payload.images.length);
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  const currentImage = payload.images[imageIndex] || payload.images[0];
  const hasMultiple = payload.images.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={payload.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-2.5 sm:p-6 animate-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] rounded-2xl sm:rounded-3xl bg-white shadow-[0_28px_80px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col animate-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-black/[0.07]">
          <div className="min-w-0">
            {payload.categoryLabel && (
              <p className="text-xs font-mono text-[#71717A] mb-0.5">
                {payload.categoryLabel}
              </p>
            )}
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#1A1A1E] truncate">
              {payload.title}
            </h2>
            {payload.subtitle && (
              <p className="text-xs sm:text-sm text-[#52525C] truncate">
                {payload.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closePreview}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F4F7] text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Media Area */}
        <div className="flex-1 overflow-y-auto bg-[#F4F4F7] p-4 sm:p-6">
          <div className="relative flex flex-col items-center">
            <img
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.label}
              referrerPolicy="no-referrer"
              className="max-h-[48vh] sm:max-h-[58vh] w-auto max-w-full object-contain rounded-xl shadow-[0_8px_30px_rgba(26,26,30,0.12)] bg-white animate-image-swap"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex(
                      (prev) => (prev - 1 + payload.images.length) % payload.images.length
                    )
                  }
                  aria-label={t.previousImage}
                  className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/95 text-[#1A1A1E] shadow-md flex items-center justify-center hover:bg-[#FBF099] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex((prev) => (prev + 1) % payload.images.length)
                  }
                  aria-label={t.nextImage}
                  className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/95 text-[#1A1A1E] shadow-md flex items-center justify-center hover:bg-[#FBF099] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#52525C] text-center">
              <span className="font-medium">{currentImage.label}</span>
              {hasMultiple && (
                <span className="font-mono tabular-nums text-[#71717A]">
                  ({imageIndex + 1} / {payload.images.length})
                </span>
              )}
            </div>

            {hasMultiple && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {payload.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      i === imageIndex
                        ? 'bg-[#1A1A1E] text-white'
                        : 'bg-white text-[#52525C] hover:text-[#1A1A1E]'
                    }`}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Metadata */}
        {(payload.description || payload.role || payload.liveUrl || (payload.meta && payload.meta.length > 0)) && (
          <div className="px-5 sm:px-7 py-4 bg-white border-t border-black/[0.07] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              {payload.description && (
                <p className="text-sm leading-relaxed text-[#3F3F46]">
                  {payload.description}
                </p>
              )}
              {payload.role && (
                <p className="text-xs text-[#52525C]">
                  <span className="font-semibold text-[#1A1A1E]">{t.role}</span> {payload.role}
                </p>
              )}
              {payload.meta && payload.meta.length > 0 && (
                <p className="text-xs font-mono text-[#71717A]">
                  {payload.meta.join(' · ')}
                </p>
              )}
            </div>

            {payload.liveUrl && (
              <a
                href={payload.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1A1A1E] text-white text-xs sm:text-sm font-semibold hover:bg-[#33333B] transition-colors whitespace-nowrap shrink-0"
              >
                {payload.liveLabel || t.openLiveSite}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
