import React from 'react';
import { ChevronRight } from 'lucide-react';
import {
  MODEL_C_HABITAT_DOMAINS,
  MODEL_C_SCOPE_REFERENCE,
  MODEL_C_STATUS_BANNER,
  ModelCHabitatDomain,
} from '../data/paragonHabitatH01H10ModelCData';
import { renderWithSuperscript } from '../utils/textUtils';

interface HabitatModelCCardsGridProps {
  onOpenH01Detail?: () => void;
  showStatusBanner?: boolean;
  headingSq?: string;
  headingEn?: string;
}

const DomainCard: React.FC<{
  domain: ModelCHabitatDomain;
  onOpenH01Detail?: () => void;
}> = ({ domain, onOpenH01Detail }) => {
  const isDecidedRecognition =
    domain.recognitionStatus === 'not_achieved' ||
    domain.recognitionStatus === 'partially_achieved';

  return (
    <article
      aria-label={`${domain.code} ${domain.titleSq}`}
      className="bg-white border border-slate-200 flex flex-col justify-between font-['Arimo',sans-serif]"
    >
      {/* Top Hairline Brand Rule */}
      <div className="h-[2px] w-full bg-[#2F384B]" aria-hidden="true" />

      <div className="p-5 sm:p-6 flex-1 flex flex-col space-y-5">
        {/* CARD HEADER: Code (small grey text) · Approved Bilingual Title · Recognition Line */}
        <header className="pb-4 border-b border-slate-200 space-y-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-xs text-slate-500">
                {domain.code} · Fushë Habitati / Habitat domain
              </div>
              <h3 className="mt-1 text-base sm:text-lg font-bold text-[#2F384B] leading-snug">
                {domain.titleSq}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 leading-snug">{domain.titleEn}</p>
            </div>
            {domain.hasDetailPage && onOpenH01Detail && (
              <button
                type="button"
                onClick={onOpenH01Detail}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#009AE4] text-[#009AE4] hover:bg-[#009AE4]/[0.05] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Faqja H01 / H01 page</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
            {domain.code !== 'H01' && (
              <button
                type="button"
                onClick={() => {
                  const targetPage = `paragon${domain.code}`;
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('app:navigate', { detail: targetPage }));
                  }
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#009AE4] text-[#009AE4] hover:bg-[#009AE4]/[0.05] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>{`Faqja ${domain.code} / ${domain.code} page`}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Recognition Line — Media Red #E4191E reserved strictly for status/recognition badges */}
          <div
            className={`px-3 py-2 border ${
              isDecidedRecognition
                ? 'border-[#E4191E] bg-white'
                : 'border-slate-300 bg-[#F8FAFC]'
            }`}
          >
            <p
              className={`text-xs font-bold leading-snug ${
                isDecidedRecognition ? 'text-[#E4191E]' : 'text-[#2F384B]'
              }`}
            >
              {domain.recognitionSq}
            </p>
            <p
              className={`mt-0.5 text-[11px] leading-snug ${
                isDecidedRecognition ? 'text-[#E4191E]/85' : 'text-slate-500'
              }`}
            >
              {domain.recognitionEn}
            </p>
            {domain.recognitionApprovedNoteSq && (
              <div className="mt-1.5 pt-1.5 border-t border-slate-200/80">
                <p className="text-[11px] font-medium text-[#2F384B] leading-snug">
                  {domain.recognitionApprovedNoteSq}
                </p>
                {domain.recognitionApprovedNoteEn && (
                  <p className="text-[10.5px] text-slate-500 leading-snug">
                    {domain.recognitionApprovedNoteEn}
                  </p>
                )}
              </div>
            )}
          </div>
        </header>

        {/* BLOCK 1: Çfarë dimë? / What we know */}
        <section className="space-y-2.5">
          <div>
            <h4 className="text-xs font-bold text-[#2F384B]">Çfarë dimë?</h4>
            <p className="text-[11px] text-slate-500">What we know</p>
          </div>

          <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200">
            {domain.headlineFigures.map((fig) => (
              <li key={fig.id} className="py-2.5 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#2F384B]">
                      {fig.itemCode ? `${fig.itemCode} · ` : ''}
                      {fig.labelSq}
                    </span>
                    <span className="block text-[11px] text-slate-500">{fig.labelEn}</span>
                  </div>
                </div>

                {/* Primary Value (tabular numerals) */}
                <div className="pt-0.5">
                  <p className="text-sm font-bold tabular-nums text-[#2F384B] leading-snug">
                    {fig.valueSq}
                  </p>
                  {fig.valueEn && (
                    <p className="text-xs tabular-nums text-slate-500 leading-snug">
                      {fig.valueEn}
                    </p>
                  )}
                </div>

                {/* Source, Territorial Scope, Year, Separate Source Grade & Provenance directly beneath figure */}
                <div className="pt-1 text-[11px] text-slate-600 leading-relaxed space-y-0.5">
                  <p>
                    <span className="font-semibold text-[#2F384B]">Fushëveprimi:</span>{' '}
                    {fig.scopeSq}
                    {' · '}
                    <span className="font-semibold text-[#2F384B]">Viti:</span>{' '}
                    <span className="tabular-nums">{fig.yearSq}</span>
                  </p>
                  <p className="text-[10.5px] text-slate-500">
                    Scope: {fig.scopeEn}
                    {fig.yearEn ? ` · Year: ${fig.yearEn}` : ''}
                  </p>
                  <p>
                    <span className="font-semibold text-[#2F384B]">Burimi / Source:</span>{' '}
                    {renderWithSuperscript(fig.sourceSq)}
                    {fig.sourceEn ? ` / ${renderWithSuperscript(fig.sourceEn)}` : ''}
                  </p>
                  {/* Separate Labels: Source Grade vs Provenance vs Context/Verdict */}
                  <p className="font-mono text-[10.5px] text-slate-600 pt-0.5">
                    {fig.sourceGrade && (
                      <>
                        <span className="font-bold text-[#2F384B]">
                          Shkalla e burimit / Source Grade: {fig.sourceGrade}
                        </span>
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    <span className="font-bold text-[#2F384B]">
                      Prejardhja / Provenance: {fig.provenance}
                    </span>
                    {fig.verdictCode && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>Status: {fig.verdictCode}</span>
                      </>
                    )}
                    {fig.contextOnly && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>vetëm kontekst / context only</span>
                      </>
                    )}
                    {fig.nonScoringContext && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>kontekst jo-pikëzues / non-scoring context</span>
                      </>
                    )}
                  </p>
                  {fig.qualificationSq && (
                    <div className="pt-0.5 text-[11px] text-slate-600">
                      <p>{fig.qualificationSq}</p>
                      {fig.qualificationEn && (
                        <p className="text-[10.5px] text-slate-500">{fig.qualificationEn}</p>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* BLOCK 2: Mbulimi i provave / Evidence coverage (PLAIN ITEM COUNTS ONLY — NEVER A SCORE OR BAR) */}
        <section className="bg-[#F8FAFC] border border-slate-200 p-3.5 space-y-2">
          <div>
            <h4 className="text-xs font-bold text-[#2F384B]">Mbulimi i provave</h4>
            <p className="text-[11px] text-slate-500">
              Evidence coverage (inventar numërimi, jo pikëzim / inventory count, not a score)
            </p>
          </div>

          <div>
            <p className="text-xs text-[#2F384B] leading-snug">{domain.ledgerSummarySq}</p>
            <p className="text-[11px] text-slate-500 leading-snug">{domain.ledgerSummaryEn}</p>
          </div>

          {domain.ledgerCounts && domain.ledgerCounts.length > 0 && (
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {domain.ledgerCounts.map((item) => (
                <div
                  key={item.code}
                  className="bg-white border border-slate-200 px-2.5 py-2"
                >
                  <dt className="font-mono text-[10.5px] font-bold text-slate-600">
                    {item.code}
                  </dt>
                  <dd className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#2F384B]">
                    {item.count}
                  </dd>
                  <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                    {item.labelSq}
                  </div>
                </div>
              ))}
            </dl>
          )}

          {domain.ledgerNoteSq && (
            <div className="pt-1 text-[11px] text-slate-600 leading-relaxed">
              <p>{domain.ledgerNoteSq}</p>
              {domain.ledgerNoteEn && (
                <p className="text-[10.5px] text-slate-500">{domain.ledgerNoteEn}</p>
              )}
            </div>
          )}
        </section>

        {/* BLOCK 3: Çfarë mbetet për t'u verifikuar? / Still to be verified */}
        <section className="space-y-2.5 pt-1">
          <div>
            <h4 className="text-xs font-bold text-[#2F384B]">
              Çfarë mbetet për t&apos;u verifikuar?
            </h4>
            <p className="text-[11px] text-slate-500">Still to be verified (gaps &amp; comparators)</p>
          </div>

          <ul className="space-y-1.5 text-xs text-[#2F384B]">
            {domain.gapsSq.map((gapSq, idx) => (
              <li key={gapSq} className="leading-snug">
                <p>{gapSq}</p>
                {domain.gapsEn[idx] && (
                  <p className="text-[11px] text-slate-500">{domain.gapsEn[idx]}</p>
                )}
              </li>
            ))}
          </ul>

          {/* Comparators */}
          <div className="pt-2.5 border-t border-slate-200 space-y-1 text-xs">
            <p className="font-semibold text-[#2F384B] leading-snug">{domain.comparatorDomainSq}</p>
            <p className="text-[11px] text-slate-500 leading-snug">{domain.comparatorDomainEn}</p>
            {domain.comparatorDetailSq && (
              <div className="pt-1">
                <p className="text-[11.5px] text-slate-700 leading-snug">
                  {domain.comparatorDetailSq}
                </p>
                {domain.comparatorDetailEn && (
                  <p className="text-[10.5px] text-slate-500 leading-snug">
                    {domain.comparatorDetailEn}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </article>
  );
};

export const HabitatModelCCardsGrid: React.FC<HabitatModelCCardsGridProps> = ({
  onOpenH01Detail,
  showStatusBanner = true,
  headingSq = 'Niveli I — Habitati: Dhjetë Fushat H01–H10 (Modeli C)',
  headingEn = 'Level I — Habitat: Ten Domains H01–H10 (Model C)',
}) => {
  return (
    <div className="space-y-6 font-['Arimo',sans-serif]">
      {/* Mandatory Frozen Status Banner */}
      {showStatusBanner && (
        <div
          role="status"
          className="bg-white border-2 border-[#E4191E] px-5 py-4 space-y-1"
        >
          <p className="text-sm font-bold text-[#E4191E] leading-snug">
            {MODEL_C_STATUS_BANNER.sq}
          </p>
          <p className="text-xs text-slate-600 leading-snug">{MODEL_C_STATUS_BANNER.en}</p>
        </div>
      )}

      {/* Section Title + Strict Territorial Scope Note */}
      <div className="bg-white border border-slate-200 p-5 sm:p-6 space-y-3">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#2F384B] leading-snug">
            {renderWithSuperscript(headingSq)}
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-500 leading-snug">
            {renderWithSuperscript(headingEn)}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-1 text-xs">
          <p className="text-[#2F384B] font-semibold tabular-nums leading-relaxed">
            {MODEL_C_SCOPE_REFERENCE.sq}
          </p>
          <p className="text-slate-500 tabular-nums leading-relaxed">
            {MODEL_C_SCOPE_REFERENCE.en}
          </p>
        </div>
      </div>

      {/* Exact 10 Habitat Domain Cards H01 → H10 (2 columns desktop, 1 column mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {MODEL_C_HABITAT_DOMAINS.map((domain) => (
          <DomainCard
            key={domain.code}
            domain={domain}
            onOpenH01Detail={domain.hasDetailPage ? onOpenH01Detail : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default HabitatModelCCardsGrid;
