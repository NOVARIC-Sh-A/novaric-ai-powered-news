import React from 'react';
import { H01_KEY_FIGURES, H01_META } from '../data/paragonH01Data';
import { MODEL_C_STATUS_BANNER } from '../data/paragonHabitatH01H10ModelCData';
import { renderWithSuperscript } from '../utils/textUtils';

interface H01SummaryCardProps {
  onOpenDetail?: () => void;
}

const TERRITORIAL_TIERS = [
  {
    id: 'city-2023',
    labelSq: 'Njësia e qytetit',
    labelEn: 'City unit',
    year: 'Census 2023',
    value: '61,633',
    source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, Tab. 3.1, p. 108 (Grade A · E4)',
  },
  {
    id: 'municipality-2023',
    labelSq: 'Bashkia',
    labelEn: 'Municipality',
    year: 'Census 2023',
    value: '102,434',
    source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, Tab. 2.1 p. 84 & Tab. 2.2 p. 85 (Grade A · E4)',
  },
  {
    id: 'prefecture-2023',
    labelSq: 'Qarku',
    labelEn: 'Prefecture',
    year: 'Census 2023',
    value: '154,479',
    source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, S1 p. 9 & Tab. 2.2 p. 85 (Grade A · E4)',
  },
];

export const H01SummaryCard: React.FC<H01SummaryCardProps> = () => {
  const analyticalFigures = H01_KEY_FIGURES.filter(
    (f) => f.id !== 'city-2023' && f.id !== 'municipality-2023' && f.id !== 'prefecture-2023'
  );
  const censusFigures = analyticalFigures.filter((f) => !f.isComparisonNote);
  const euComparison = analyticalFigures.find((f) => f.isComparisonNote);

  return (
    <article
      aria-label="H01 Shëndeti demografik dhe dinamika e popullsisë"
      className="font-['Arimo',sans-serif] text-left bg-white border border-slate-200 hover:border-[#009AE4]/70 overflow-hidden transition-colors flex flex-col justify-between"
    >
      {/* Top hairline rule (Corporate Navy + Digital Cyan) */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="w-[72%] bg-[#2F384B]" />
        <div className="w-[28%] bg-[#009AE4]" />
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        {/* Kicker + Approved Bilingual Title */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[11px] tracking-tight leading-tight text-slate-500">
              <span className="font-bold text-[#2F384B]">{H01_META.headerSq}</span>
              <span className="text-slate-300 mx-1.5">/</span>
              <span>{H01_META.headerEn}</span>
            </p>
            <h3 className="mt-1.5 text-lg font-bold text-[#2F384B] leading-snug text-balance">
              {H01_META.titleSq}
            </h3>
            <p className="text-xs text-slate-500 leading-snug mt-0.5">{H01_META.titleEn}</p>
          </div>
        </div>

        {/* Recognition Stamp — Media Red outline, red text, no fill, no score */}
        <div className="mt-3.5 border border-[#E4191E] bg-white px-3.5 py-2.5 text-[#E4191E]">
          <p className="text-xs font-bold uppercase tracking-[0.02em] leading-snug">
            {H01_META.verdictBadgeSq}
          </p>
          <p className="text-[11px] leading-snug mt-0.5 text-[#E4191E]/85">
            {H01_META.verdictBadgeEn}
          </p>
        </div>

        {/* Description (Albanian first, English directly below) */}
        <div className="mt-3.5 space-y-1">
          <p className="text-xs sm:text-sm text-[#2F384B] leading-relaxed">
            {H01_META.descriptionSq}
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
            {H01_META.descriptionEn}
          </p>
        </div>

        {/* Frozen Internal Research Status Notice */}
        <div className="mt-4 pt-3 border-t border-slate-200">
          <p className="text-[11px] font-bold text-[#2F384B] leading-snug">
            {MODEL_C_STATUS_BANNER.sq}
          </p>
          <p className="text-[10.5px] text-slate-500 leading-snug mt-0.5">
            {MODEL_C_STATUS_BANNER.en}
          </p>
        </div>

        {/* Strict 3-Scope Territorial Population Band (Census 2023 — distinct scopes never mixed, zero bars/gauges) */}
        <div className="mt-3.5 bg-[#F8FAFC] border border-slate-200 p-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-2.5 border-b border-slate-200">
            <span className="text-[11px] font-bold text-[#2F384B]">
              Popullsia sipas nivelit · Census 18 shtator 2023
            </span>
            <span className="text-[10.5px] text-slate-500">
              Population by scope · Grade A · E4
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TERRITORIAL_TIERS.map((tier) => (
              <div
                key={tier.id}
                title={tier.source}
                className="bg-white border border-slate-200 px-3 py-2.5 flex flex-col justify-between min-w-0"
              >
                <div>
                  <p className="text-xs font-bold text-[#2F384B] leading-tight">{tier.labelSq}</p>
                  <p className="text-[10.5px] text-slate-500 leading-tight">{tier.labelEn}</p>
                </div>
                <p className="mt-2 text-lg font-bold tabular-nums text-[#2F384B] tracking-tight leading-none">
                  {tier.value}
                </p>
                <p className="mt-1.5 text-[10px] text-slate-500 leading-snug">{tier.source}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Analytical Census Ledger (12-year change, compound rate, mean age, ageing index, V04 density) */}
        <dl className="mt-3.5 divide-y divide-slate-200/80 border-t border-b border-slate-200">
          {censusFigures.map((fig) => (
            <div
              key={fig.id}
              title={`${fig.source} (${fig.provenance}) · ${fig.scopeSq} / ${fig.scopeEn}`}
              className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4 text-xs leading-snug"
            >
              <dt className="text-[#2F384B] min-w-0">
                <span className="font-semibold block">{fig.labelSq}</span>
                <span className="text-[11px] text-slate-500 block">{fig.labelEn}</span>
                <span className="text-[10.5px] text-slate-500 block mt-0.5">
                  {fig.scopeSq} · {fig.source} ({fig.provenance})
                </span>
              </dt>
              <dd className="tabular-nums font-bold text-[#2F384B] sm:text-right shrink-0">
                {fig.value}
              </dd>
            </div>
          ))}

          {/* V04 Verified-with-Qualification Density Summary Row */}
          <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4 text-xs leading-snug">
            <dt className="text-[#2F384B] min-w-0">
              <span className="font-semibold block">
                V04 Dendësia e popullsisë — e verifikuar me kusht (Bashkia)
              </span>
              <span className="text-[11px] text-slate-500 block">
                V04 Population density — verified with qualification (Bashkia)
              </span>
              <span className="text-[10.5px] text-slate-500 block mt-0.5">
                Poligonet e INSTAT (H01-D5) · Grade B · E4 — ndarja tokë/gjithsej e provuar gjeometrikisht
              </span>
            </dt>
            <dd className="tabular-nums font-bold text-[#2F384B] sm:text-right shrink-0">
              117.4/km² (872.71 km²) · 112.3–112.4/km² (911.35 km²)
            </dd>
          </div>
        </dl>

        {/* Visually Separated European Context Block */}
        {euComparison && (
          <div
            title={`${euComparison.source} (${euComparison.provenance})`}
            className="mt-3 bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-[11px]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold text-[#2F384B]">
                {euComparison.labelSq}
                <span className="font-normal text-slate-500"> / {euComparison.labelEn}</span>
              </span>
              <span className="tabular-nums font-bold text-[#2F384B] shrink-0">
                {euComparison.value}
              </span>
            </div>
            <p className="mt-1 text-[10.5px] text-slate-600 leading-snug">{euComparison.scopeSq}</p>
            <p className="text-[10px] text-slate-500 leading-snug">{euComparison.scopeEn}</p>
          </div>
        )}

        {/* Footnote & Comparator Cities Line */}
        <div className="mt-3 space-y-2">
          <p className="text-[10.5px] text-slate-600 leading-snug">
            {renderWithSuperscript(H01_META.cardFootnote)}
          </p>
          <div className="pt-2 border-t border-slate-200/80">
            <p className="text-[11px] text-[#2F384B] leading-snug">{H01_META.comparatorLineSq}</p>
            <p className="text-[10.5px] text-slate-500 leading-snug mt-0.5">
              {H01_META.comparatorLineEn}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-5 sm:px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#2F384B] leading-tight">
            {H01_META.cardFooterLeftSq}
          </p>
          <p className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
            {H01_META.cardFooterLeftEn}
          </p>
        </div>
      </div>
    </article>
  );
};
