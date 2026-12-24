import { useState } from 'react';
import {
  Check,
  Copy,
  Globe,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { SelectionHeading } from './EditorialDecor';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const t = UI_COPY[lang].contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-white px-4 sm:px-8 md:px-14 pt-16 sm:pt-26 pb-10 sm:pb-12"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Expressive oversized headline echoing reference image's dual-color selection bars */}
        <div className="flex flex-col items-center gap-2 sm:gap-3">
          <Reveal variant="left" delay={40}>
            <SelectionHeading barColor="#F4C948" bgColor="transparent" size="lg">
              {t.line1}
            </SelectionHeading>
          </Reveal>
          <Reveal variant="right" delay={160}>
            <SelectionHeading barColor="#4AA3EC" bgColor="transparent" size="lg">
              {t.line2}
            </SelectionHeading>
          </Reveal>
        </div>

        <Reveal variant="up" delay={240} as="p" className="mt-7 text-sm sm:text-base leading-relaxed text-[#52525C] max-w-md mx-auto text-balance">
          {t.subtitle}
        </Reveal>

        {/* Primary & Secondary Contact Links (all verified real URLs from PDF) */}
        <Reveal
          variant="up"
          delay={320}
          className="mt-9 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center justify-center gap-2.5 sm:gap-3"
        >
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#1A1A1E] text-white text-sm font-semibold hover:bg-[#33333B] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            <Mail className="h-4 w-4" />
            {t.sendEmail}
          </a>

          <a
            href={PROFILE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#FBF099] text-[#1A1A1E] text-sm font-semibold hover:bg-[#F5E36A] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            {t.whatsapp}
          </a>

          <a
            href={PROFILE.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#D8EEFD] text-[#1A1A1E] text-sm font-semibold hover:bg-[#BDE0FB] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            <Linkedin className="h-4 w-4" />
            {t.linkedin}
          </a>
        </Reveal>

        {/* Playful reference-style action pill bar */}
        <Reveal variant="fade" delay={390} className="mt-8 inline-flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F6F9] border border-black/[0.06] text-xs font-medium text-[#1A1A1E] hover:bg-[#EAEAEF] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                {t.emailCopied}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.copyEmail}
              </>
            )}
          </button>

          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F6F9] border border-black/[0.06] text-xs font-medium text-[#1A1A1E] hover:bg-[#EAEAEF] transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            {t.github}
          </a>

          <a
            href={PROFILE.contact.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F6F9] border border-black/[0.06] text-xs font-medium text-[#1A1A1E] hover:bg-[#EAEAEF] transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            {t.personalWebsite}
          </a>
        </Reveal>

        {/* Direct contact details row matching bottom of reference image */}
        <Reveal variant="fade" delay={440} className="mt-14 pt-6 border-t border-black/[0.07] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#52525C]">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="hover:text-[#1A1A1E] transition-colors"
          >
            {PROFILE.contact.email}
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#C4C4CC]">·</span>
          <a
            href={PROFILE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono tabular-nums hover:text-[#1A1A1E] transition-colors"
          >
            {PROFILE.contact.phoneDisplay}
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#C4C4CC]">·</span>
          <span>{PROFILE.location}</span>
        </Reveal>

        <Reveal variant="fade" delay={480} as="p" className="mt-4 text-xs text-[#71717A]">
          © {PROFILE.year} {PROFILE.name}. {t.copyrightStudio} {PROFILE.contact.ventureHandle}.
        </Reveal>
      </div>
    </footer>
  );
}
