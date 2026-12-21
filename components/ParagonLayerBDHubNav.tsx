import React from 'react';
import { PARAGON_LAYER_BD_PAGES } from '../data/paragonLayerBDNav';
import { renderWithSuperscript } from '../utils/textUtils';

interface ParagonLayerBDHubNavProps {
  onNavigatePage?: (page: string) => void;
}

export const ParagonLayerBDHubNav: React.FC<ParagonLayerBDHubNavProps> = ({ onNavigatePage }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage(page);
    }
  };

  return (
    <section
      aria-labelledby="paragon-layer-bd-hub-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="h-[3px] w-full flex -mt-6 sm:-mt-8 -mx-6 sm:-mx-8 mb-5" aria-hidden="true">
          <div className="w-[72%] bg-[#2F384B]" />
          <div className="w-[28%] bg-[#009AE4]" />
        </div>
        <div>
          <h2
            id="paragon-layer-bd-hub-heading"
            className="text-lg sm:text-xl font-bold text-[#2F384B] leading-snug"
          >
            {renderWithSuperscript(
              'Shtresa B & Shtresa D (Korniza metodologjike e publikuar) / Layer B & Layer D (Published methodological framework)'
            )}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-snug">
            G08 (vlerësimi i kandidatëve) dhe G09 (rishikimi i pavarur ligjor) mbeten të shtyra. /
            G08 (candidate assessment) and G09 (independent legal review) remain deferred.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PARAGON_LAYER_BD_PAGES.map((page) => (
            <a
              key={page.key}
              href={page.url}
              onClick={(e) => handleClick(e, page.key)}
              className="block border border-slate-200 p-4 hover:border-[#009AE4] transition-colors"
            >
              <p className="text-sm font-bold text-[#2F384B] leading-snug">{page.titleSq}</p>
              <p className="mt-1 text-xs text-slate-500 leading-snug">{page.titleEn}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ParagonLayerBDHubNav;
