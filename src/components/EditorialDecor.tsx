import React from 'react';

interface SelectionHeadingProps {
  children: React.ReactNode;
  barColor?: string;
  bgColor?: string;
  className?: string;
  size?: 'md' | 'lg';
  heroAnimate?: boolean;
}

/**
 * Playful editorial heading framed by vertical selection handles
 * inspired by both the reference layout and Helma's original portfolio PDF.
 */
export function SelectionHeading({
  children,
  barColor = '#68B8F6',
  bgColor = '#D8EEFD',
  className = '',
  size = 'md',
  heroAnimate = false,
}: SelectionHeadingProps) {
  const sizeClass =
    size === 'lg'
      ? 'text-[clamp(2rem,6vw,4.1rem)] px-3 sm:px-5 py-1'
      : 'text-[clamp(1.55rem,4.5vw,3rem)] px-2.5 sm:px-3.5 py-0.5';

  return (
    <span
      className={`relative inline-flex max-w-full items-center justify-center text-center font-display font-bold tracking-[-0.03em] leading-[1.05] text-[#1A1A1E] ${sizeClass} ${
        heroAnimate ? 'selection-handle-hero' : ''
      } ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {/* Left resize handle */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] -top-1.5 -bottom-1.5 flex flex-col items-center justify-between"
      >
        <span
          className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border-2 border-white shadow-xs"
          style={{ backgroundColor: barColor }}
        />
        <span
          className="w-[2.5px] sm:w-[3px] flex-1 selection-handle-line"
          style={{ backgroundColor: barColor }}
        />
        <span className="h-1.5 w-1.5 rounded-full opacity-0" />
      </span>

      <span className="relative z-10 break-words overflow-hidden">
        <span className={heroAnimate ? 'inline-block animate-hero-mask-up' : 'inline-block'}>
          {children}
        </span>
      </span>

      {/* Right resize handle */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] -top-1.5 -bottom-1.5 flex flex-col items-center justify-between"
      >
        <span className="h-1.5 w-1.5 rounded-full opacity-0" />
        <span
          className="w-[2.5px] sm:w-[3px] flex-1 selection-handle-line"
          style={{ backgroundColor: barColor }}
        />
        <span
          className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border-2 border-white shadow-xs"
          style={{ backgroundColor: barColor }}
        />
      </span>
    </span>
  );
}

/**
 * Clean macOS-inspired desktop folder icon for the Experience & Archives explorer.
 */
export function MacFolder({
  color = '#68B8F6',
  tabColor = '#4AA3EC',
  size = 86,
  className = '',
}: {
  color?: string;
  tabColor?: string;
  size?: number;
  className?: string;
}) {
  const height = Math.round(size * 0.8);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 14C4 8.477 8.477 4 14 4H34.5C37.417 4 40.188 5.274 42.088 7.486L46.412 12.514C48.312 14.726 51.083 16 54 16H86C91.523 16 96 20.477 96 26V66C96 71.523 91.523 76 86 76H14C8.477 76 4 71.523 4 66V14Z"
        fill={tabColor}
      />
      <rect x="10" y="21" width="80" height="44" rx="5" fill="#FFFFFF" fillOpacity="0.88" />
      <rect x="4" y="24" width="92" height="52" rx="10" fill={color} />
      <rect x="4" y="24" width="92" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.32" />
    </svg>
  );
}

/**
 * Playful pastel 8-petal asterisk flower sticker echoing Helma's PDF motif.
 */
export function AsteriskSticker({
  color = '#8ECBF8',
  size = 38,
  className = '',
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g fill={color}>
        <rect x="20.5" y="2" width="7" height="44" rx="3.5" />
        <rect x="20.5" y="2" width="7" height="44" rx="3.5" transform="rotate(45 24 24)" />
        <rect x="20.5" y="2" width="7" height="44" rx="3.5" transform="rotate(90 24 24)" />
        <rect x="20.5" y="2" width="7" height="44" rx="3.5" transform="rotate(135 24 24)" />
      </g>
    </svg>
  );
}

/**
 * Clean recognizable skill/tool badge icons styled as crisp rounded app tiles.
 */
export function ToolTileIcon({ id, size = 44 }: { id: string; size?: number }) {
  const s = size;
  const baseClass =
    'inline-flex items-center justify-center rounded-xl shadow-[0_2px_8px_rgba(26,26,30,0.08)] shrink-0 select-none font-display font-bold';

  switch (id) {
    case 'php':
      return (
        <span
          className={`${baseClass} bg-[#6E7CB8] text-white tracking-tight`}
          style={{ width: s, height: s, fontSize: s * 0.34 }}
        >
          php
        </span>
      );
    case 'laravel':
      return (
        <span
          className={`${baseClass} bg-[#FFF1F0] text-[#E6392A] border border-[#F9CFCB]`}
          style={{ width: s, height: s }}
        >
          <svg width={s * 0.58} height={s * 0.58} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
            <path d="M4 7.5 8 5l4 2.5v5L8 15l-4-2.5v-5Z" />
            <path d="M12 12.5 16 10l4 2.5v5L16 20l-4-2.5v-5Z" />
            <path d="M8 15v5l8-2.5" />
          </svg>
        </span>
      );
    case 'typescript':
      return (
        <span
          className={`${baseClass} bg-[#2F74C0] text-white tracking-tight`}
          style={{ width: s, height: s, fontSize: s * 0.38 }}
        >
          TS
        </span>
      );
    case 'javascript':
      return (
        <span
          className={`${baseClass} bg-[#F5D64C] text-[#1A1A1E] tracking-tight`}
          style={{ width: s, height: s, fontSize: s * 0.38 }}
        >
          JS
        </span>
      );
    case 'mysql':
      return (
        <span
          className={`${baseClass} bg-[#E8F4FA] text-[#0D6A8A] border border-[#C6E4F0]`}
          style={{ width: s, height: s, fontSize: s * 0.25 }}
        >
          SQL
        </span>
      );
    case 'htmlcss':
      return (
        <span
          className={`${baseClass} bg-[#FFF0E8] text-[#D85525] border border-[#F8D2BE]`}
          style={{ width: s, height: s, fontSize: s * 0.28 }}
        >
          {'</>'}
        </span>
      );
    case 'aistudio':
      return (
        <span
          className={`${baseClass} bg-[#1A2444] text-white`}
          style={{ width: s, height: s }}
        >
          <svg width={s * 0.56} height={s * 0.56} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8L12 3Z"
              fill="#68B8F6"
            />
          </svg>
        </span>
      );
    case 'genai':
      return (
        <span
          className={`${baseClass} bg-[#E5DCFC] text-[#4C368B]`}
          style={{ width: s, height: s }}
        >
          <svg width={s * 0.54} height={s * 0.54} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="6" width="16" height="12" rx="3" />
            <path d="M8 11h2M8 14h5M15 11h1" />
          </svg>
        </span>
      );
    case 'git':
      return (
        <span
          className={`${baseClass} bg-[#EE513B] text-white`}
          style={{ width: s, height: s }}
        >
          <svg width={s * 0.54} height={s * 0.54} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="8" cy="6" r="2.2" />
            <circle cx="8" cy="18" r="2.2" />
            <circle cx="16.5" cy="12" r="2.2" />
            <path d="M8 8.2v7.6M10.2 6.8C13.5 7.5 15.2 8.8 16 9.9" />
          </svg>
        </span>
      );
    case 'github':
      return (
        <span
          className={`${baseClass} bg-[#1A1A1E] text-white`}
          style={{ width: s, height: s }}
        >
          <svg width={s * 0.56} height={s * 0.56} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
          </svg>
        </span>
      );
    case 'flow':
      return (
        <span
          className={`${baseClass} bg-[#141418] text-white tracking-tight`}
          style={{ width: s, height: s, fontSize: s * 0.28 }}
        >
          Flow
        </span>
      );
    case 'claude':
      return (
        <span
          className={`${baseClass} bg-[#FDF0E7] text-[#C86B47] border border-[#F3D2BE]`}
          style={{ width: s, height: s }}
        >
          <AsteriskSticker color="#C86B47" size={s * 0.56} />
        </span>
      );
    case 'canva':
      return (
        <span
          className={`${baseClass} bg-[#21B8C9] text-white italic`}
          style={{ width: s, height: s, fontSize: s * 0.27 }}
        >
          Canva
        </span>
      );
    case 'office':
      return (
        <span
          className={`${baseClass} bg-[#FFF2EE] text-[#C93B1F] border border-[#F6CFC6]`}
          style={{ width: s, height: s, fontSize: s * 0.3 }}
        >
          365
        </span>
      );
    default:
      return (
        <span
          className={`${baseClass} bg-[#EAEAEF] text-[#1A1A1E]`}
          style={{ width: s, height: s, fontSize: s * 0.32 }}
        >
          {id.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
