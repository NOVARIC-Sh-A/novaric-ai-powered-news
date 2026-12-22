import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  NovaricBrand,
  ShowcaseLang,
  useTiranaClock,
} from './ShowcaseBrand';
import { SHOWCASE_COPY } from '../../data/novaricShowcaseData';

export type ShowcaseSectionId = 'overview' | 'market' | 'media' | 'partner';

interface ShowcaseMastheadProps {
  lang: ShowcaseLang;
  onChangeLang: (lang: ShowcaseLang) => void;
  activeSection: ShowcaseSectionId;
  onNavigateSection: (id: ShowcaseSectionId) => void;
  onBackToPortal?: () => void;
}

export const ShowcaseMasthead: React.FC<ShowcaseMastheadProps> = ({
  lang,
  onChangeLang,
  activeSection,
  onNavigateSection,
  onBackToPortal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { timeStr, dateStr } = useTiranaClock(lang);
  const copy = SHOWCASE_COPY[lang];

  const navItems: Array<{ id: ShowcaseSectionId; label: string }> = [
    { id: 'overview', label: copy.nav.overview },
    { id: 'market', label: copy.nav.marketData },
    { id: 'media', label: copy.nav.mediaStudio },
    { id: 'partner', label: copy.nav.partner },
  ];

  const handleNavClick = (id: ShowcaseSectionId) => {
    const drawerWasOpen = mobileOpen;
    setMobileOpen(false);
    if (drawerWasOpen) {
      // Wait until the drawer unmounts so scrollIntoView uses the collapsed header height.
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => onNavigateSection(id));
      });
      return;
    }
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Solid NOVARIC® Red Masthead Bar */}
      <div className="h-1.5 w-full bg-[#e4191e]" aria-hidden="true" />

      {/* Main Dark Slate Navigation Bar */}
      <div className="bg-[#0f172a] border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className="flex items-center gap-2 text-left text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] rounded-sm"
          >
            <NovaricBrand />
            <span className="font-normal text-slate-300">Showcase</span>
          </button>

          {/* Desktop Section Navigation */}
          <nav
            aria-label="Showcase sections"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] rounded-sm ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#e4191e]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Tirana Clock + SQ/EN Toggle + Portal */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              className="hidden md:flex items-center gap-2 text-xs text-slate-300 tabular-nums whitespace-nowrap shrink-0"
              title="Europe/Tirane (CET / UTC+1)"
            >
              <span className="text-[#06b6d4] font-semibold">CET</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span>{dateStr}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="font-mono text-white">{timeStr}</span>
            </div>

            {/* SQ / EN Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-sm border border-slate-700 bg-[#1e293b] p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeLang('sq')}
                aria-pressed={lang === 'sq'}
                className={`px-2.5 py-1 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] ${
                  lang === 'sq'
                    ? 'bg-[#e4191e] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                SQ
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] ${
                  lang === 'en'
                    ? 'bg-[#e4191e] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {onBackToPortal && (
              <button
                type="button"
                onClick={onBackToPortal}
                className="hidden sm:inline-flex items-center text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 px-3 py-1.5 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
              >
                {copy.nav.portal}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-slate-700 text-slate-200 hover:text-white hover:bg-[#1e293b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#0f172a] px-4 py-3 space-y-1">
            <div className="md:hidden pb-2 mb-2 border-b border-slate-800 flex items-center gap-2 text-xs text-slate-300 tabular-nums">
              <span className="text-[#06b6d4] font-semibold">CET (Europe/Tirane)</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span>{dateStr}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="font-mono text-white">{timeStr}</span>
            </div>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-3 py-2.5 text-sm rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[#e4191e] text-white font-semibold'
                      : 'text-slate-200 hover:bg-[#1e293b]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {onBackToPortal && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBackToPortal();
                }}
                className="block w-full text-left px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-[#1e293b] border-t border-slate-800 mt-2 pt-3"
              >
                {copy.footer.backToPortal}
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
