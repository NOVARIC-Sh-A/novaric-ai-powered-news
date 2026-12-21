import React, { useState } from 'react';
import {
  LAYER_B_CORE_RULE,
  LAYER_B_DIMENSIONS,
  LAYER_B_INVENTORY,
  LAYER_B_VERIFICATION_HIERARCHY,
} from '../data/paragonLayerBDimensions';
import {
  LayerBDBadge,
  LayerBDSection,
  ParagonLayerBDShell,
} from './ParagonLayerBDShell';

interface ParagonLayerBPageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

export const ParagonLayerBPage: React.FC<ParagonLayerBPageProps> = ({ onBack, onNavigatePage }) => {
  const [activeId, setActiveId] = useState(LAYER_B_DIMENSIONS[0].id);
  const active = LAYER_B_DIMENSIONS.find((item) => item.id === activeId) ?? LAYER_B_DIMENSIONS[0];

  return (
    <ParagonLayerBDShell pageKey="paragonLayerB" onBack={onBack} onNavigatePage={onNavigatePage}>
      {(lang, pick) => (
        <>
          <LayerBDSection
            id="layer-b-overview"
            titleSq="Rregulli themelor dhe inventari"
            titleEn="Core rule and inventory"
          >
            <p className="text-sm leading-relaxed text-[#2F384B] dark:text-slate-100">
              {pick(LAYER_B_CORE_RULE.sq, LAYER_B_CORE_RULE.en)}
            </p>
            <p className="text-sm leading-relaxed text-[#2F384B] dark:text-slate-100">
              {pick(LAYER_B_INVENTORY.sq, LAYER_B_INVENTORY.en)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pick(
                'Burimi: P7-02, P7-03, P7-05, P8-02. Miratuar nga Dr Alban Gj. THIKA, 21 Dhjetor 2026.',
                'Source: P7-02, P7-03, P7-05, P8-02. Approved by Dr Alban Gj. THIKA, 21 December 2026.'
              )}
            </p>
          </LayerBDSection>

          <LayerBDSection
            id="layer-b-verification"
            titleSq="Hierarkia e verifikimit (P7-05)"
            titleEn="Verification hierarchy (P7-05)"
          >
            <ul className="space-y-3">
              {LAYER_B_VERIFICATION_HIERARCHY.map((row) => (
                <li key={row.code} className="text-sm leading-relaxed">
                  <span className="font-mono font-bold text-[#2F384B] dark:text-white mr-2">{row.code}</span>
                  {pick(row.sq, row.en)}
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#2F384B] dark:text-slate-100">
              {pick(
                'Postimet e pakorroboruara në media ose rrjete sociale janë të papranueshme si drejtues.',
                'Uncorroborated media or social posts are inadmissible as drivers.'
              )}
            </p>
          </LayerBDSection>

          <LayerBDSection
            id="layer-b-dimensions"
            titleSq="Regjistri ndërveprues B01–B08"
            titleEn="Interactive register B01–B08"
          >
            <div role="tablist" aria-label="Dimensionet B01–B08 / Dimensions B01–B08" className="flex flex-wrap gap-2">
              {LAYER_B_DIMENSIONS.map((dimension) => {
                const selected = dimension.id === active.id;
                return (
                  <button
                    key={dimension.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(dimension.id)}
                    className={`px-3 py-1.5 text-xs font-mono font-bold border ${
                      selected
                        ? 'bg-[#2F384B] text-white border-[#2F384B]'
                        : 'bg-white dark:bg-slate-800 text-[#2F384B] dark:text-slate-100 border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {dimension.id}
                  </button>
                );
              })}
            </div>

            <article className="space-y-4 pt-2">
              <header>
                <p className="font-mono text-xs text-slate-500">{active.id}</p>
                <h3 className="text-lg font-bold text-[#2F384B] dark:text-white">
                  {active.titleSq} / {active.titleEn}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {pick(active.driverSummarySq, active.driverSummaryEn)}
                </p>
              </header>

              {active.disclosureSq && active.disclosureEn && (
                <div className="border-2 border-[#E4191E] bg-[#FDF2F2] dark:bg-red-950/30 p-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#E4191E]">
                    {active.id === 'B02'
                      ? pick('Zbulim i evidencës së hollë', 'Thin-Evidence Breadth Disclosure')
                      : pick(
                          'Zbulim i evidencës së hollë dhe kufi joklinik',
                          'Thin-Evidence & Strict Non-Clinical Disclosure'
                        )}
                  </p>
                  <p className="text-sm leading-relaxed text-[#2F384B] dark:text-slate-100">
                    {pick(active.disclosureSq, active.disclosureEn)}
                  </p>
                </div>
              )}

              <div>
                <h4 className="text-sm font-bold text-[#2F384B] dark:text-white">
                  {pick('Drejtuesit e ngrirë H', 'Frozen H drivers')}
                </h4>
                <p className="text-sm leading-relaxed mt-1">{active.drivers}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#2F384B] dark:text-white">
                  {pick('Kërkesa e kapacitetit', 'Capability requirement')}
                </h4>
                <p className="text-sm leading-relaxed mt-1">{active.requirementSq}</p>
                <p className="text-xs text-slate-500 mt-1">{active.requirementEn}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#2F384B] dark:text-white">
                  {pick('Shtrirja operative e qeverisjes bashkiake', 'Municipal governance operational scope')}
                </h4>
                <p className="text-sm leading-relaxed mt-1">{pick(active.scopeSq, active.scopeEn)}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#2F384B] dark:text-white mb-2">
                  {pick('Hendekët e evidencës', 'Evidence gaps')}
                </h4>
                <ul className="space-y-2">
                  {active.gaps.map((gap) => (
                    <li key={gap.en} className="flex flex-wrap items-center gap-2 text-sm">
                      <span>{pick(gap.sq, gap.en)}</span>
                      <LayerBDBadge>
                        {gap.badge === 'not_determinable'
                          ? pick('E papërcaktueshme', 'Not determinable')
                          : pick('Në pritje të të dhënave parësore', 'Awaiting primary data')}
                      </LayerBDBadge>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#2F384B] dark:text-white mb-2">
                  {pick('Treguesit e vëzhgueshëm (P7-05)', 'Observable indicators (P7-05)')}
                </h4>
                <ul className="space-y-2">
                  {active.indicators.map((indicator) => (
                    <li key={indicator.code} className="text-sm leading-relaxed">
                      <span className="font-mono font-bold mr-2">{indicator.code}</span>
                      {pick(indicator.sq, indicator.en)}{' '}
                      <span className="font-mono text-xs text-slate-500">({indicator.verification})</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-3">
                {pick(
                  'Kufi jo-pikëzues: ky dimension nuk merr pikë, peshë, prag ose renditje. Numërimet e mësipërme janë inventar evidence.',
                  'Non-scoring boundary: this dimension receives no score, weight, threshold, or ranking. The counts above are an evidence inventory.'
                )}
              </p>
            </article>
          </LayerBDSection>
        </>
      )}
    </ParagonLayerBDShell>
  );
};

export default ParagonLayerBPage;
