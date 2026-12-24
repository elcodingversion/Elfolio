import React, { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

export type RevealVariant =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'scale'
  | 'fade'
  | 'mask';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  as?: 'div' | 'article' | 'span' | 'header' | 'p' | 'h2' | 'h3';
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: '',
  down: 'reveal-down',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
  fade: 'reveal-fade',
  mask: 'reveal-mask',
};

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  threshold = 0.1,
  rootMargin = '0px 0px -48px 0px',
  as = 'div',
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold, rootMargin });
  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      className={`reveal ${VARIANT_CLASS[variant]} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ ['--reveal-delay' as string]: `${delay}ms` }}
    >
      {variant === 'mask' ? (
        <span className="reveal-mask-inner">{children}</span>
      ) : (
        children
      )}
    </Tag>
  );
}

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

/**
 * Word-by-word masked slide-up text reveal.
 * Preserves natural wrapping, spacing, and screen reader text cleanly.
 */
export function SplitText({
  text,
  className = '',
  delay = 0,
  step = 65,
  immediate = false,
  as = 'span',
}: SplitTextProps) {
  const { ref, isVisible } = useReveal<HTMLElement>({
    threshold: 0.12,
    rootMargin: '0px 0px -36px 0px',
  });
  const Tag = as as React.ElementType;
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag
      ref={immediate ? undefined : ref}
      aria-label={text}
      className={`${immediate ? 'split-text-hero' : `split-text ${isVisible ? 'is-visible' : ''}`} ${className}`}
    >
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="split-word-mask" aria-hidden="true">
            <span
              className="split-word-inner"
              style={{ ['--word-delay' as string]: `${delay + index * step}ms` }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}

interface CountUpProps {
  value: string;
  duration?: number;
  className?: string;
}

/**
 * Smoothly counts numeric values like "89.43", "12", or "750+" when scrolled into view.
 */
export function CountUp({ value, duration = 1100, className = '' }: CountUpProps) {
  const { ref, isVisible } = useReveal<HTMLSpanElement>({
    threshold: 0.25,
    rootMargin: '0px 0px -30px 0px',
  });

  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(() => {
    if (!match) return value;
    const decimals = (match[2].split('.')[1] || '').length;
    return `${match[1]}${(0).toFixed(decimals)}${match[3]}`;
  });

  useEffect(() => {
    if (!isVisible || !match) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const target = Number.parseFloat(match[2]);
    const suffix = match[3];
    const decimals = (match[2].split('.')[1] || '').length;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Smooth ease-out expo curve
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = target * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, value, duration]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {display}
    </span>
  );
}

interface TypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  startDelay?: number;
  loop?: boolean;
  showCursor?: boolean;
  className?: string;
}

/**
 * Typewriter text animation with optional looping & blinking cursor.
 * Falls back cleanly to static text under prefers-reduced-motion.
 */
export function Typewriter({
  phrases,
  typingSpeed = 58,
  deletingSpeed = 32,
  pauseMs = 1750,
  startDelay = 250,
  loop = true,
  showCursor = true,
  className = '',
}: TypewriterProps) {
  const key = phrases.join('|');
  const stablePhrases = key.length > 0 ? key.split('|') : [''];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  // Reset cleanly when phrases change (e.g., Finder path tab switch)
  useEffect(() => {
    setPhraseIndex(0);
    setCharCount(0);
    setIsDeleting(false);
    setStarted(startDelay <= 0);
    if (startDelay > 0) {
      const id = window.setTimeout(() => setStarted(true), startDelay);
      return () => window.clearTimeout(id);
    }
  }, [key, startDelay]);

  useEffect(() => {
    if (!started) return;

    const list = key.length > 0 ? key.split('|') : [''];

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhraseIndex(0);
      setCharCount(list[0].length);
      return;
    }

    const current = list[phraseIndex] || '';
    const isSingle = list.length === 1;

    if (!isDeleting && charCount < current.length) {
      const id = window.setTimeout(
        () => setCharCount((c) => c + 1),
        typingSpeed
      );
      return () => window.clearTimeout(id);
    }

    if (!isDeleting && charCount === current.length) {
      if (!loop || isSingle) return;
      const id = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(id);
    }

    if (isDeleting && charCount > 0) {
      const id = window.setTimeout(
        () => setCharCount((c) => c - 1),
        deletingSpeed
      );
      return () => window.clearTimeout(id);
    }

    if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % list.length);
    }
  }, [
    started,
    phraseIndex,
    charCount,
    isDeleting,
    key,
    typingSpeed,
    deletingSpeed,
    pauseMs,
    loop,
  ]);

  const activeText = (stablePhrases[phraseIndex] || '').slice(0, charCount);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="sr-only">{stablePhrases[0]}</span>
      <span aria-hidden="true">{activeText}</span>
      {showCursor && <span aria-hidden="true" className="typewriter-cursor" />}
    </span>
  );
}
