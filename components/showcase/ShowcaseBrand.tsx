import React, { useEffect, useState } from 'react';

export type ShowcaseLang = 'sq' | 'en';

export const NovaricBrand: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline whitespace-nowrap ${className}`}>
    NOVARIC<sup aria-hidden="true" className="text-[0.55em] leading-none align-super ml-[0.06em] font-inherit">®</sup>
  </span>
);

export const EndgameMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline ${className}`}>
    The Future Starts At The Endgame.<sup aria-hidden="true" className="text-[0.55em] leading-none align-super ml-[0.06em] font-inherit">™</sup>
  </span>
);

/**
 * Renders any plain text string while automatically promoting every ® and ™
 * symbol (especially on NOVARIC® and Endgame.™) to a crisp semantic <sup>.
 */
export function renderBrandText(text: string): React.ReactNode {
  if (!text) return null;
  const parts = text.split(/(NOVARIC®|®|™)/g);
  return parts.map((part, idx) => {
    if (part === 'NOVARIC®') {
      return <NovaricBrand key={idx} />;
    }
    if (part === '®') {
      return (
        <sup key={idx} aria-hidden="true" className="text-[0.55em] leading-none align-super ml-[0.04em] font-inherit">
          ®
        </sup>
      );
    }
    if (part === '™') {
      return (
        <sup key={idx} aria-hidden="true" className="text-[0.55em] leading-none align-super ml-[0.04em] font-inherit">
          ™
        </sup>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Returns formatted current Europe/Tirane date & time string, ticking every second.
 */
export function useTiranaClock(lang: ShowcaseLang): { timeStr: string; dateStr: string } {
  const format = () => {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat(lang === 'sq' ? 'sq-AL' : 'en-GB', {
      timeZone: 'Europe/Tirane',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);
    const dateStr = new Intl.DateTimeFormat(lang === 'sq' ? 'sq-AL' : 'en-GB', {
      timeZone: 'Europe/Tirane',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(now);
    return { timeStr, dateStr };
  };

  const [clock, setClock] = useState<{ timeStr: string; dateStr: string }>(format);

  useEffect(() => {
    setClock(format());
    const id = window.setInterval(() => {
      setClock(format());
    }, 1000);
    return () => window.clearInterval(id);
  }, [lang]);

  return clock;
}

export function formatTiranaDate(isoString: string, lang: ShowcaseLang): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat(lang === 'sq' ? 'sq-AL' : 'en-GB', {
    timeZone: 'Europe/Tirane',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

/**
 * Formats numbers with consistent thousands separator and tabular alignment.
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}
