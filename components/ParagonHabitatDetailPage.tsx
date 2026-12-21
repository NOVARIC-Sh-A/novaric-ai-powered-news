import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  HABITAT_DETAIL_METHODOLOGY_FOOTNOTE,
  HABITAT_DETAIL_PAGES,
  HABITAT_DETAIL_SCOPE_NOTE,
  HABITAT_DETAIL_STATUS_BANNER,
  HABITAT_DETAIL_VERSION_BADGE,
  HABITAT_DOMAIN_SWITCHER,
  HABITAT_LEDGER_LEGEND,
  HabitatDetailCode,
} from '../data/paragonHabitatDetailPagesData';
import { renderWithSuperscript } from '../utils/textUtils';

interface ParagonHabitatDetailPageProps {
  domainCode: HabitatDetailCode;
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

export const ParagonHabitatDetailPage: React.FC<ParagonHabitatDetailPageProps> = ({
  domainCode,
  onBack,
  onNavigatePage,
}) => {
  const data = HABITAT_DETAIL_PAGES[domainCode];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigatePage(targetPage);
  };

  return (
    <div className="min-h-screen bg-[#F3F5F8] text-[#2F384B] font-['Arimo',sans-serif] antialiased">
      {/* ================================================================== */}
      {/* A. TOP BAR: Back to PARAGON® + H01–H10 Navigation Switcher         */}
      {/* ================================================================== */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href="/?page=paragonShkoder2027"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                  return;
                }
                e.preventDefault();
                onBack();
              }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#009AE4] text-[#009AE4] hover:text-[#2F384B] hover:bg-[#009AE4]/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009AE4]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-left leading-tight">
                <span className="block text-xs font-bold">
                  {renderWithSuperscript('Kthehu te PARAGON®')}
                </span>
                <span className="block text-[10.5px] text-slate-500">
                  {renderWithSuperscript('Back to PARAGON®')}
                </span>
              </span>
            </a>

            <div className="text-right leading-tight">
              <p className="text-xs font-bold text-[#2F384B]">
                {renderWithSuperscript('NOVARIC® PARAGON® Shkodër 2027 · Niveli I')}
              </p>
              <p className="text-[11px] text-slate-500">
                Habitat research dossiers — navigation only (not a ranking)
              </p>
            </div>
          </div>

          {/* Ten-domain navigation switcher H01–H10 (navigation only, never a ranking) */}
          <nav
            aria-label="Navigimi i fushave të habitatit H01–H10 / Habitat domain switcher H01–H10"
            className="pt-2 border-t border-slate-200"
          >
            <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
              {HABITAT_DOMAIN_SWITCHER.map((item) => {
                const isCurrent = item.code === domainCode;
                return (
                  <a
                    key={item.code}
                    href={item.url}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.pageKey)}
                    className={`px-2.5 py-1.5 text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009AE4] ${
                      isCurrent
                        ? 'font-bold text-[#2F384B] border-b-2 border-[#2F384B] bg-[#F8FAFC]'
                        : 'text-[#009AE4] hover:text-[#2F384B] border-b-2 border-transparent hover:border-slate-300'
                    }`}
                    title={`${item.code} · ${item.shortSq} / ${item.shortEn}`}
                  >
                    {item.code}
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
      </div>

      {/* ================================================================== */}
      {/* B. STATUS BANNER (Media Red #E4191E reserved strictly for status)  */}
      {/* ================================================================== */}
      <div role="status" className="w-full bg-[#E4191E] text-white border-b border-[#B91C1C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 text-center leading-snug">
          <p className="text-xs sm:text-sm font-bold tracking-[0.01em]">
            {HABITAT_DETAIL_STATUS_BANNER.sq}
          </p>
          <p className="text-[11px] text-white/90 mt-0.5">{HABITAT_DETAIL_STATUS_BANNER.en}</p>
        </div>
      </div>

      {/* ================================================================== */}
      {/* MAIN CONTENT CANVAS                                                */}
      {/* ================================================================== */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* ================================================================ */}
        {/* C. HEADER                                                        */}
        {/* ================================================================ */}
        <header className="bg-white border border-slate-200 overflow-hidden">
          <div className="h-[3px] w-full flex" aria-hidden="true">
            <div className="w-[72%] bg-[#2F384B]" />
            <div className="w-[28%] bg-[#009AE4]" />
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
              <div className="space-y-1.5 min-w-0">
                <p className="font-mono text-xs text-slate-500">
                  {data.code} · Fushë Habitati / Habitat domain
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#2F384B] leading-tight">
                  {data.titleSq}
                </h1>
                <p className="text-sm sm:text-base text-slate-500 leading-snug">{data.titleEn}</p>
              </div>

              <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                {/* Recognition Badge — Media Red #E4191E */}
                <div className="border-2 border-[#E4191E] bg-white px-3.5 py-2.5 text-[#E4191E]">
                  <p className="text-xs font-bold uppercase tracking-[0.02em] leading-snug">
                    {data.recognitionBadgeSq}
                  </p>
                  <p className="text-[11px] leading-snug mt-0.5 text-[#E4191E]/85">
                    {data.recognitionBadgeEn}
                  </p>
                  {data.recognitionApprovalSq && (
                    <div className="mt-1.5 pt-1.5 border-t border-slate-200">
                      <p className="text-[11px] font-semibold text-[#2F384B] leading-snug">
                        {data.recognitionApprovalSq}
                      </p>
                      {data.recognitionApprovalEn && (
                        <p className="text-[10.5px] text-slate-500 leading-snug">
                          {data.recognitionApprovalEn}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Single Version Badge: Regjistër i ngrirë v1.0. */}
                <div className="border border-[#2F384B] bg-[#F8FAFC] px-3 py-1.5 text-left sm:text-right">
                  <p className="text-xs font-bold text-[#2F384B] leading-tight">
                    {HABITAT_DETAIL_VERSION_BADGE.sq}
                  </p>
                  <p className="text-[10.5px] text-slate-500 leading-tight">
                    {HABITAT_DETAIL_VERSION_BADGE.en}
                  </p>
                </div>
              </div>
            </div>

            {/* Territorial Scope Discipline Strip */}
            <div className="pt-4 border-t border-slate-200 text-xs space-y-1">
              <p className="text-[#2F384B] font-semibold tabular-nums leading-relaxed">
                {HABITAT_DETAIL_SCOPE_NOTE.sq}
              </p>
              <p className="text-slate-500 tabular-nums leading-relaxed">
                {HABITAT_DETAIL_SCOPE_NOTE.en}
              </p>
            </div>
          </div>
        </header>

        {/* ================================================================ */}
        {/* D. EVIDENCE COVERAGE LEDGER (plain text counts, never charts)    */}
        {/* ================================================================ */}
        <section
          aria-labelledby="ledger-heading"
          className="bg-white border border-slate-200 p-6 sm:p-8 space-y-5"
        >
          <div className="pb-4 border-b border-slate-200">
            <h2 id="ledger-heading" className="text-lg sm:text-xl font-bold text-[#2F384B]">
              Regjistri i mbulimit të provave
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Evidence Coverage Ledger (inventar numërimi, jo pikëzim / inventory count, not a score)
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#2F384B] tabular-nums leading-relaxed">
              {data.ledger.summarySq}
            </p>
            <p className="text-xs text-slate-500 tabular-nums leading-relaxed">
              {data.ledger.summaryEn}
            </p>
          </div>

          {data.ledger.hasPerItemCounts ? (
            <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                {
                  code: 'GJITHSEJ / TOTAL',
                  val: String(data.ledger.totalItems),
                  sq: 'Zëra në regjistër',
                  en: 'Total items',
                },
                {
                  code: 'VQ',
                  val: String(data.ledger.vq),
                  sq: 'E verifikuar me kusht',
                  en: 'Verified with qualification',
                },
                {
                  code: 'NIC',
                  val: String(data.ledger.nic),
                  sq: 'E pakorroboruar në mënyrë të pavarur',
                  en: 'Not independently corroborated',
                },
                {
                  code: 'IE',
                  val: String(data.ledger.ie),
                  sq: 'Prova të pamjaftueshme',
                  en: 'Insufficient evidence',
                },
                {
                  code: 'GI',
                  val: String(data.ledger.gi),
                  sq: 'Gjeografikisht e papajtueshme',
                  en: 'Geographically incompatible',
                },
              ].map((cell) => (
                <div key={cell.code} className="bg-[#F8FAFC] border border-slate-200 px-3.5 py-3">
                  <dt className="font-mono text-[11px] font-bold text-slate-600">{cell.code}</dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#2F384B]">
                    {cell.val}
                  </dd>
                  <p className="mt-1 text-[11px] text-[#2F384B] leading-tight">{cell.sq}</p>
                  <p className="text-[10px] text-slate-500 leading-tight">{cell.en}</p>
                </div>
              ))}
            </dl>
          ) : (
            <div className="bg-[#F8FAFC] border border-slate-200 px-4 py-3.5">
              <p className="text-sm font-bold text-[#2F384B]">{data.ledger.noCountsNoticeSq}</p>
              <p className="text-xs text-slate-500 mt-0.5">{data.ledger.noCountsNoticeEn}</p>
            </div>
          )}

          {/* Comparator Status */}
          <div className="bg-[#F8FAFC] border border-slate-200 px-4 py-3.5 space-y-1.5">
            <p className="text-xs sm:text-sm font-semibold text-[#2F384B] leading-relaxed">
              {data.ledger.comparatorDomainSq}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              {data.ledger.comparatorDomainEn}
            </p>
            {data.ledger.comparatorContextSq && (
              <div className="pt-2 border-t border-slate-200 space-y-0.5">
                <p className="text-xs text-[#2F384B] tabular-nums leading-relaxed">
                  {data.ledger.comparatorContextSq}
                </p>
                {data.ledger.comparatorContextEn && (
                  <p className="text-[11px] text-slate-500 tabular-nums leading-relaxed">
                    {data.ledger.comparatorContextEn}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Verdict Legend */}
          <div className="pt-3 border-t border-slate-200">
            <p className="text-xs font-bold text-[#2F384B]">Legjenda e verdikteve</p>
            <p className="text-[11px] text-slate-500 mb-2">Verdict legend</p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              {HABITAT_LEDGER_LEGEND.map((item) => (
                <div key={item.code} className="border border-slate-200 bg-white px-3 py-2">
                  <dt className="font-mono font-bold text-[#2F384B]">{item.code}</dt>
                  <dd className="mt-0.5 text-[#2F384B] leading-snug">{item.sq}</dd>
                  <p className="text-[11px] text-slate-500 leading-snug">{item.en}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ================================================================ */}
        {/* E. VERIFIED KEY INDICATORS (Table on desktop, Cards on mobile)   */}
        {/* ================================================================ */}
        <section
          aria-labelledby="indicators-heading"
          className="bg-white border border-slate-200 p-6 sm:p-8 space-y-5"
        >
          <div className="pb-4 border-b border-slate-200">
            <h2 id="indicators-heading" className="text-lg sm:text-xl font-bold text-[#2F384B]">
              Treguesit kryesorë të verifikuar
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Verified key indicators</p>
            {data.indicatorsHeadingNoteSq && (
              <div className="mt-2 pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-[#2F384B]">
                  {data.indicatorsHeadingNoteSq}
                </p>
                {data.indicatorsHeadingNoteEn && (
                  <p className="text-[11px] text-slate-500">{data.indicatorsHeadingNoteEn}</p>
                )}
              </div>
            )}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-3 font-bold align-top whitespace-nowrap">
                    <span className="block">Kodi</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Code</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top">
                    <span className="block">Treguesi</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Indicator</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top">
                    <span className="block">Vlera</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Value</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top">
                    <span className="block">Shtrirja dhe viti</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Scope and year</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top">
                    <span className="block">Burimi dhe data</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Source and date</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top whitespace-nowrap">
                    <span className="block">Nota</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Grade</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top">
                    <span className="block">Prejardhja</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Provenance</span>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold align-top whitespace-nowrap">
                    <span className="block">Verdikt</span>
                    <span className="block font-normal text-[10.5px] text-slate-500">Verdict</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data.indicators.map((ind) => (
                  <tr key={ind.id} className="hover:bg-[#F8FAFC]/70">
                    <th
                      scope="row"
                      className="py-3.5 px-3 align-top font-mono font-bold text-[#2F384B] whitespace-nowrap"
                    >
                      {ind.code}
                    </th>
                    <td className="py-3.5 px-3 align-top min-w-[175px]">
                      <p className="font-bold text-[#2F384B] leading-snug">{ind.indicatorSq}</p>
                      <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                        {ind.indicatorEn}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 align-top min-w-[180px] tabular-nums">
                      <p className="font-bold text-[#2F384B] leading-snug">{ind.valueSq}</p>
                      {ind.valueEn && (
                        <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                          {ind.valueEn}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-3 align-top min-w-[155px]">
                      <p className="text-[#2F384B] leading-snug">{ind.scopeYearSq}</p>
                      <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                        {ind.scopeYearEn}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 align-top min-w-[190px]">
                      <p className="text-[#2F384B] leading-snug">
                        {renderWithSuperscript(ind.sourceDateSq)}
                      </p>
                      {ind.sourceDateEn && (
                        <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                          {renderWithSuperscript(ind.sourceDateEn)}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-3 align-top font-mono whitespace-nowrap">
                      <p className="font-bold text-[#2F384B]">{ind.gradeSq}</p>
                      {ind.gradeEn && (
                        <p className="text-[10.5px] text-slate-500 font-sans mt-0.5">
                          {ind.gradeEn}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-3 align-top font-mono min-w-[115px]">
                      <p className="font-bold text-[#2F384B] leading-snug">{ind.provenanceSq}</p>
                      {ind.provenanceEn && (
                        <p className="text-[10.5px] text-slate-500 font-sans leading-snug mt-0.5">
                          {ind.provenanceEn}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-3 align-top whitespace-nowrap">
                      <span className="inline-block border border-slate-300 bg-[#F8FAFC] px-2 py-0.5 font-mono font-bold text-[#2F384B]">
                        {ind.verdictSq}
                      </span>
                      {ind.verdictEn && (
                        <span className="block text-[10.5px] text-slate-500 mt-0.5">
                          {ind.verdictEn}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (<md) */}
          <div className="md:hidden space-y-4">
            {data.indicators.map((ind) => (
              <article
                key={ind.id}
                className="border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs"
              >
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-200">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-slate-500">
                      {ind.code}
                    </span>
                    <h3 className="text-sm font-bold text-[#2F384B] leading-snug mt-0.5">
                      {ind.indicatorSq}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-snug">{ind.indicatorEn}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block border border-slate-300 bg-white px-2 py-0.5 font-mono font-bold text-[#2F384B]">
                      {ind.verdictSq}
                    </span>
                    {ind.verdictEn && (
                      <span className="block text-[10px] text-slate-500 mt-0.5">
                        {ind.verdictEn}
                      </span>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 px-3 py-2.5 tabular-nums">
                  <p className="text-[10.5px] font-bold text-slate-500">Vlera / Value</p>
                  <p className="mt-0.5 text-sm font-bold text-[#2F384B] leading-snug">
                    {ind.valueSq}
                  </p>
                  {ind.valueEn && (
                    <p className="text-xs text-slate-500 leading-snug mt-0.5">{ind.valueEn}</p>
                  )}
                </div>

                <dl className="space-y-2">
                  <div>
                    <dt className="text-[10.5px] font-bold text-slate-500">
                      Shtrirja dhe viti / Scope and year
                    </dt>
                    <dd className="text-[#2F384B] leading-snug">{ind.scopeYearSq}</dd>
                    <p className="text-[11px] text-slate-500 leading-snug">{ind.scopeYearEn}</p>
                  </div>
                  <div>
                    <dt className="text-[10.5px] font-bold text-slate-500">
                      Burimi dhe data / Source and date
                    </dt>
                    <dd className="text-[#2F384B] leading-snug">
                      {renderWithSuperscript(ind.sourceDateSq)}
                    </dd>
                    {ind.sourceDateEn && (
                      <p className="text-[11px] text-slate-500 leading-snug">
                        {renderWithSuperscript(ind.sourceDateEn)}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200 font-mono">
                    <div>
                      <dt className="text-[10px] font-sans font-bold text-slate-500">
                        Nota / Grade
                      </dt>
                      <dd className="font-bold text-[#2F384B]">{ind.gradeSq}</dd>
                      {ind.gradeEn && (
                        <p className="text-[10px] font-sans text-slate-500">{ind.gradeEn}</p>
                      )}
                    </div>
                    <div>
                      <dt className="text-[10px] font-sans font-bold text-slate-500">
                        Prejardhja / Provenance
                      </dt>
                      <dd className="font-bold text-[#2F384B]">{ind.provenanceSq}</dd>
                      {ind.provenanceEn && (
                        <p className="text-[10px] font-sans text-slate-500">{ind.provenanceEn}</p>
                      )}
                    </div>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          {/* Optional Notes */}
          {data.notes.length > 0 && (
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <div>
                <h3 className="text-sm font-bold text-[#2F384B]">Shënime</h3>
                <p className="text-xs text-slate-500">Notes</p>
              </div>
              <ul className="space-y-2.5">
                {data.notes.map((note) => (
                  <li
                    key={note.id}
                    className="bg-[#F8FAFC] border border-slate-200 px-4 py-3 space-y-1"
                  >
                    <p className="text-xs sm:text-sm text-[#2F384B] leading-relaxed">
                      {note.textSq}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">{note.textEn}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Optional Cross-references */}
          {data.crossReferences.length > 0 && (
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <div>
                <h3 className="text-sm font-bold text-[#2F384B]">Referenca të kryqëzuara</h3>
                <p className="text-xs text-slate-500">Cross-references</p>
              </div>
              <div className="space-y-2.5">
                {data.crossReferences.map((xref) => (
                  <div
                    key={xref.id}
                    className="bg-[#F8FAFC] border border-slate-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <p className="text-xs sm:text-sm font-semibold text-[#2F384B] leading-snug">
                        {xref.textSq}
                      </p>
                      <p className="text-xs text-slate-500 leading-snug">{xref.textEn}</p>
                    </div>
                    <a
                      href={xref.targetUrl}
                      onClick={(e) => handleLinkClick(e, xref.targetPage)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#009AE4] text-[#009AE4] hover:text-[#2F384B] hover:bg-[#009AE4]/[0.05] text-xs font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009AE4]"
                    >
                      <span>
                        {xref.targetLabelSq} / {xref.targetLabelEn}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ================================================================ */}
        {/* F. STILL TO BE VERIFIED (each gap shown as N/A — e pavlerësueshme)*/}
        {/* ================================================================ */}
        <section
          aria-labelledby="gaps-heading"
          className="bg-white border border-slate-200 p-6 sm:p-8 space-y-5"
        >
          <div className="pb-4 border-b border-slate-200">
            <h2 id="gaps-heading" className="text-lg sm:text-xl font-bold text-[#2F384B]">
              Çfarë mbetet për t&apos;u verifikuar?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Still to be verified</p>
          </div>

          <ul className="divide-y divide-slate-200 border border-slate-200">
            {data.gaps.map((gap) => (
              <li
                key={gap.id}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 bg-white"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#2F384B] leading-snug">
                    {gap.code && (
                      <span className="font-mono text-slate-500 mr-2">{gap.code}</span>
                    )}
                    {gap.labelSq}
                  </p>
                  <p className="text-xs text-slate-500 leading-snug mt-0.5">{gap.labelEn}</p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <span className="inline-block font-mono text-xs font-bold text-[#2F384B] bg-[#F8FAFC] border border-slate-300 px-2.5 py-1">
                    N/A — e pavlerësueshme
                  </span>
                  <span className="block text-[10.5px] text-slate-500 mt-0.5">
                    N/A — not assessable
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {data.gapsFootnoteSq && (
            <div className="bg-[#F8FAFC] border border-slate-200 px-4 py-3 space-y-0.5">
              <p className="text-xs text-[#2F384B] leading-relaxed">{data.gapsFootnoteSq}</p>
              {data.gapsFootnoteEn && (
                <p className="text-[11px] text-slate-500 leading-relaxed">{data.gapsFootnoteEn}</p>
              )}
            </div>
          )}
        </section>

        {/* ================================================================ */}
        {/* G. METHODOLOGY & TRANSPARENCY FOOTNOTE                           */}
        {/* ================================================================ */}
        <footer className="bg-white border border-slate-200 border-t-2 border-t-[#2F384B] p-6 sm:p-8 space-y-3">
          <div>
            <h2 className="text-sm font-bold text-[#2F384B]">
              Shënim metodologjik dhe transparence
            </h2>
            <p className="text-xs text-slate-500">Methodology &amp; transparency footnote</p>
          </div>
          <p className="text-xs sm:text-sm text-[#2F384B] leading-relaxed">
            {HABITAT_DETAIL_METHODOLOGY_FOOTNOTE.sq}
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            {HABITAT_DETAIL_METHODOLOGY_FOOTNOTE.en}
          </p>
          <p className="pt-3 border-t border-slate-200 text-xs font-semibold text-[#2F384B]">
            {renderWithSuperscript(
              `NOVARIC® PARAGON® Shkodër 2027 · ${data.code} · Drejtimi kërkimor: Dr Alban Gj. THIKA · Regjistër i ngrirë v1.0 (20 dhjetor 2026).`
            )}
          </p>
        </footer>
      </main>
    </div>
  );
};

export default ParagonHabitatDetailPage;
