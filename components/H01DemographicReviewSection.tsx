import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileWarning,
  Scale,
  ShieldAlert,
  TrendingDown,
  Users,
} from 'lucide-react';
import { renderWithSuperscript } from '../utils/textUtils';

type ComplianceStatus =
  | 'Satisfied'
  | 'Addressed'
  | 'Improved'
  | 'Partially satisfied'
  | 'Incomplete'
  | 'Insufficient';

type ComplianceFilter = 'all' | 'met' | 'progress' | 'gap';

type ReviewTabId =
  | 'all'
  | 'mandate'
  | 'territory'
  | 'generation'
  | 'europe'
  | 'math'
  | 'literature'
  | 'leadership';

interface MandateAuditRow {
  requirement: string;
  assessment: ComplianceStatus;
  bucket: 'met' | 'progress' | 'gap';
}

const MANDATE_AUDIT_ROWS: MandateAuditRow[] = [
  { requirement: 'Independent H01 research', assessment: 'Satisfied', bucket: 'met' },
  { requirement: 'Suspension of composite HECI', assessment: 'Satisfied', bucket: 'met' },
  { requirement: 'Constitutional correction to Article 122', assessment: 'Addressed', bucket: 'progress' },
  { requirement: 'Withdrawal of the previous 100/100 aging score', assessment: 'Satisfied', bucket: 'met' },
  { requirement: 'Consultation hypotheses reclassified as unverified', assessment: 'Satisfied', bucket: 'met' },
  { requirement: 'Separation of urban and rural demographics', assessment: 'Improved', bucket: 'progress' },
  { requirement: 'Primary-source traceability', assessment: 'Incomplete', bucket: 'gap' },
  { requirement: 'Academic literature requirement', assessment: 'Partially satisfied', bucket: 'gap' },
  { requirement: 'Scientific justification of normalization thresholds', assessment: 'Insufficient', bucket: 'gap' },
  { requirement: 'Separation of municipal and national responsibilities', assessment: 'Improved', bucket: 'progress' },
  { requirement: 'Suspension of candidate assessments', assessment: 'Satisfied', bucket: 'met' },
];

const TERRITORIAL_ROWS = [
  {
    label: 'Municipality (Bashkia Shkodër)',
    y2011: 135612,
    y2023: 102434,
    deltaPct: -24.46,
    deltaAbs: -33178,
    accent: 'bg-[#2F384B]',
  },
  {
    label: 'Urban core',
    y2011: 74828,
    y2023: 65110,
    deltaPct: -12.99,
    deltaAbs: -9718,
    accent: 'bg-[#009AE4]',
  },
  {
    label: 'Rural administrative units',
    y2011: 60784,
    y2023: 37324,
    deltaPct: -38.6,
    deltaAbs: -23460,
    accent: 'bg-[#E4191E]',
  },
];

const AGE_STRUCTURE_ROWS = [
  {
    group: 'Children aged 0–14',
    y2011: 28143,
    y2023: 16125,
    changeLabel: '−42.70%',
    isGrowth: false,
    barColor: 'bg-[#E4191E]',
  },
  {
    group: 'Working-age population 15–64',
    y2011: 90420,
    y2023: 65092,
    changeLabel: '−28.01%',
    isGrowth: false,
    barColor: 'bg-[#2F384B]',
  },
  {
    group: 'Population aged 65+',
    y2011: 17049,
    y2023: 21217,
    changeLabel: '+24.45%',
    isGrowth: true,
    barColor: 'bg-[#009AE4]',
  },
];

const PROPOSED_SCORES = [
  {
    indicator: 'Population growth',
    proposedScore: '28.49 / 100',
    auditNote: 'Normalization threshold (−35% catastrophic abandonment) lacks peer-reviewed derivation.',
  },
  {
    indicator: 'Generational replacement',
    proposedScore: '48.00 / 100',
    auditNote: 'Youth-to-elderly anchors (0.40 depletion / 1.15 replacement) unsubstantiated in literature.',
  },
  {
    indicator: 'Natural population increase',
    proposedScore: '55.33 / 100',
    auditNote: 'Natural decline ceiling (−6 per thousand) asserted as extinction threshold without validation.',
  },
];

const UNVERIFIED_THRESHOLDS = [
  {
    metric: '−35%',
    claim: 'Population decline of 35% as catastrophic abandonment',
  },
  {
    metric: '0.40',
    claim: 'Youth-to-elderly ratio of 0.40 as terminal demographic depletion',
  },
  {
    metric: '1.15',
    claim: 'Youth-to-elderly ratio of 1.15 as balanced European replacement',
  },
  {
    metric: '−6‰',
    claim: 'Natural population decline of six per thousand as an extinction threshold',
  },
];

const LEADERSHIP_CHAIN = [
  {
    step: '01',
    title: 'Habitat condition',
    body: 'Population contraction, generational imbalance and territorial disparities.',
    emphasis: false,
  },
  {
    step: '02',
    title: 'Developmental requirements',
    body: 'Productive employment, human-capital retention, rural accessibility and sustainable public services.',
    emphasis: false,
  },
  {
    step: '03',
    title: 'Future leadership requirements',
    body: 'Demographic literacy, strategic foresight, resource allocation, institutional coordination and adaptability.',
    emphasis: false,
  },
  {
    step: '04',
    title: 'ENDGAME',
    body: 'A sustainable, economically viable and socially balanced municipality.',
    emphasis: true,
  },
];

const SYSTEM_IMPLICATIONS = [
  'Educational infrastructure',
  'Productive employment',
  'Healthcare',
  'Municipal finances',
  'Rural service delivery',
  'Long-term economic sustainability',
];

const REVIEW_TABS: { id: ReviewTabId; label: string }[] = [
  { id: 'all', label: 'Full Review (7)' },
  { id: 'mandate', label: '1. Mandate Audit' },
  { id: 'territory', label: '2. Urban vs. Rural' },
  { id: 'generation', label: '3. Age Structure' },
  { id: 'europe', label: '4. EU Comparators' },
  { id: 'math', label: '5. Thresholds' },
  { id: 'literature', label: '6. Literature' },
  { id: 'leadership', label: '7. Leadership' },
];

function getAssessmentStyle(assessment: ComplianceStatus): {
  textClass: string;
  labelPrefix: string;
} {
  switch (assessment) {
    case 'Satisfied':
      return { textClass: 'text-emerald-700 font-semibold', labelPrefix: 'Met' };
    case 'Addressed':
    case 'Improved':
      return { textClass: 'text-[#0284C7] font-semibold', labelPrefix: 'Progressed' };
    case 'Partially satisfied':
      return { textClass: 'text-amber-700 font-semibold', labelPrefix: 'Action Required' };
    case 'Incomplete':
    case 'Insufficient':
      return { textClass: 'text-[#B91C1C] font-semibold', labelPrefix: 'Blocker' };
  }
}

interface H01DemographicReviewSectionProps {
  embedded?: boolean;
}

export const H01DemographicReviewSection: React.FC<H01DemographicReviewSectionProps> = ({
  embedded = false,
}) => {
  const [activeTab, setActiveTab] = useState<ReviewTabId>('all');
  const [complianceFilter, setComplianceFilter] = useState<ComplianceFilter>('all');

  const filteredMandateRows = useMemo(() => {
    if (complianceFilter === 'all') return MANDATE_AUDIT_ROWS;
    return MANDATE_AUDIT_ROWS.filter((r) => r.bucket === complianceFilter);
  }, [complianceFilter]);

  const complianceCounts = useMemo(
    () => ({
      met: MANDATE_AUDIT_ROWS.filter((r) => r.bucket === 'met').length,
      progress: MANDATE_AUDIT_ROWS.filter((r) => r.bucket === 'progress').length,
      gap: MANDATE_AUDIT_ROWS.filter((r) => r.bucket === 'gap').length,
    }),
    []
  );

  const showSection = (id: ReviewTabId) => activeTab === 'all' || activeTab === id;

  return (
    <section
      id={embedded ? undefined : 'rishikimi-h01'}
      className={embedded ? '' : 'py-14 md:py-16 border-b border-slate-200 scroll-mt-24'}
    >
      {/* Editorial Header & Conditional Acceptance Verdict */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
            <span className="text-[#009AE4] font-semibold">
              {renderWithSuperscript('NOVARIC® PARAGON® — SHKODËR 2027')}
            </span>
            <span aria-hidden="true">·</span>
            <span>DOS-GOV-PARAGON-SHKODER-H01-v4.1-20261208</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1E2533] tracking-tight">
            Independent Review of H01 — Demographic Health and Population Dynamics
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Discontinuing comprehensive White Paper revisions to concentrate exclusively on one
            research domain has proven a more productive approach. For the first time, the
            demographic analysis distinguishes urban and rural population dynamics, generational
            depletion, and natural population decline — however, the conceptual direction is
            accepted without yet approving the numerical assessment.
          </p>
        </div>

        {/* Verdict Surface (Hairline bordered, explicit icon + text, zero pills) */}
        <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-5 lg:max-w-sm shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Review Verdict</span>
          </div>
          <div className="mt-1.5 text-sm font-bold text-[#1E2533]">
            Conditional acceptance — further validation required
          </div>
          <p className="mt-1.5 text-xs text-amber-950/90 leading-relaxed">
            Conceptual direction accepted; primary-source authentication, peer-reviewed literature
            coverage, and normalization thresholds remain pending validation.
          </p>
        </div>
      </div>

      {/* Interactive Chapter Filter Bar (Single-line segmented buttons) */}
      <div
        role="tablist"
        aria-label="H01 Independent Review Chapters"
        className="mt-8 pb-5 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto"
      >
        {REVIEW_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#2F384B] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-[#1E2533]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-10">
        {/* ================================================================= */}
        {/* 1. COMPLIANCE WITH OUR CORRECTIVE MANDATE                         */}
        {/* ================================================================= */}
        {showSection('mandate') && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] font-semibold">
                  <ClipboardCheck className="w-4 h-4 shrink-0" />
                  <span>01 · Corrective Mandate Audit</span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                  Compliance with our corrective mandate
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  The report has corrected several fundamental methodological problems identified in
                  earlier versions while leaving three validation gates open.
                </p>
              </div>

              {/* Interactive Compliance Filter */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {(
                  [
                    { id: 'all', label: `All (${MANDATE_AUDIT_ROWS.length})` },
                    { id: 'met', label: `Satisfied (${complianceCounts.met})` },
                    { id: 'progress', label: `Improved / Addressed (${complianceCounts.progress})` },
                    { id: 'gap', label: `Unresolved (${complianceCounts.gap})` },
                  ] as { id: ComplianceFilter; label: string }[]
                ).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setComplianceFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      complianceFilter === f.id
                        ? 'bg-[#009AE4] text-white'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-mono text-slate-500">
                    <th className="py-3 pr-4 font-semibold w-[62%]">Requirement</th>
                    <th className="py-3 px-4 font-semibold w-[22%]">Assessment</th>
                    <th className="py-3 pl-4 font-semibold text-right w-[16%]">Gate Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredMandateRows.map((row) => {
                    const st = getAssessmentStyle(row.assessment);
                    return (
                      <tr key={row.requirement} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 pr-4 text-[#1E2533] font-medium">{row.requirement}</td>
                        <td className={`py-3 px-4 ${st.textClass}`}>{row.assessment}</td>
                        <td className="py-3 pl-4 text-right font-mono text-xs text-slate-500">
                          {st.labelPrefix}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 2. SHKODËR'S DEMOGRAPHIC TRANSFORMATION (2011–2023)               */}
        {/* ================================================================= */}
        {showSection('territory') && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] font-semibold">
                <TrendingDown className="w-4 h-4 shrink-0" />
                <span>02 · Territorial Contraction (2011–2023)</span>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                Shkodër&apos;s demographic transformation
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Reproduced from H01 v4.1 (reported INSTAT census observations). These figures are
                particularly significant for {renderWithSuperscript('PARAGON®')} and remain subject
                to independent primary-source authentication.
              </p>
            </div>

            {/* Primary Headline Contraction Figures */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                  <span>Bashkia Shkodër</span>
                  <span>Population change, 2011–2023</span>
                </div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-mono tabular-nums text-3xl font-bold text-[#E4191E]">
                    −24.46%
                  </span>
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#1E2533]">
                    33,178 fewer residents
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                  <span>Qarku Shkodër</span>
                  <span>Population change, 2011–2023</span>
                </div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-mono tabular-nums text-3xl font-bold text-[#E4191E]">
                    −28.32%
                  </span>
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#1E2533]">
                    60,987 fewer residents
                  </span>
                </div>
              </div>
            </div>

            {/* Urban vs. Rural Paired Comparison Bars */}
            <div className="mt-6 pt-6 border-t border-slate-200 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
                <span>Municipality vs. Urban Core vs. Rural Administrative Units</span>
                <span>2011 Census (light track) · 2023 Census (solid bar)</span>
              </div>

              <div className="space-y-5">
                {TERRITORIAL_ROWS.map((row) => {
                  const maxBase = 135612;
                  const w2011 = (row.y2011 / maxBase) * 100;
                  const w2023 = (row.y2023 / maxBase) * 100;
                  return (
                    <div key={row.label} className="space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[#1E2533]">{row.label}</span>
                        <div className="flex items-center gap-3 font-mono tabular-nums text-xs">
                          <span className="text-slate-500">
                            2011: <strong className="text-[#1E2533]">{row.y2011.toLocaleString()}</strong>
                          </span>
                          <span aria-hidden="true" className="text-slate-300">→</span>
                          <span className="text-slate-500">
                            2023: <strong className="text-[#1E2533]">{row.y2023.toLocaleString()}</strong>
                          </span>
                          <span className="font-bold text-[#E4191E]">
                            {row.deltaPct.toFixed(2)}% ({row.deltaAbs.toLocaleString()})
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="w-full h-2.5 bg-slate-100 rounded-sm overflow-hidden">
                          <div
                            className="h-full bg-slate-300 rounded-sm"
                            style={{ width: `${w2011}%` }}
                            title={`2011: ${row.y2011.toLocaleString()}`}
                          />
                        </div>
                        <div className="w-full h-3 bg-slate-100 rounded-sm overflow-hidden">
                          <div
                            className={`h-full rounded-sm ${row.accent}`}
                            style={{ width: `${w2023}%` }}
                            title={`2023: ${row.y2023.toLocaleString()}`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
                <p className="text-slate-700 leading-relaxed max-w-3xl">
                  The reported rural population contraction of{' '}
                  <strong className="font-mono tabular-nums text-[#E4191E]">38.60%</strong>,
                  compared with{' '}
                  <strong className="font-mono tabular-nums text-[#0284C7]">12.99%</strong> in the
                  urban core, suggests that a uniform development strategy across the municipality
                  may be inappropriate.
                </p>
                <span className="font-mono text-[11px] text-slate-500 shrink-0">
                  Source: H01 v4.1 · Reported INSTAT census
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 3. GENERATIONAL TRANSFORMATION                                    */}
        {/* ================================================================= */}
        {showSection('generation') && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] font-semibold">
                    <Users className="w-4 h-4 shrink-0" />
                    <span>03 · Population Structure by Age Group</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                    Generational transformation
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    If authenticated, these figures indicate that Shkodër is experiencing not simply
                    population contraction, but a substantial transformation of its generational
                    structure.
                  </p>
                </div>

                <div className="space-y-5 pt-2">
                  {AGE_STRUCTURE_ROWS.map((band) => {
                    const maxAgePop = 90420;
                    const w11 = (band.y2011 / maxAgePop) * 100;
                    const w23 = (band.y2023 / maxAgePop) * 100;
                    return (
                      <div key={band.group} className="space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-bold text-[#1E2533]">{band.group}</span>
                          <div className="flex items-center gap-3 font-mono tabular-nums text-xs">
                            <span className="text-slate-500">
                              2011: <strong className="text-[#1E2533]">{band.y2011.toLocaleString()}</strong>
                            </span>
                            <span aria-hidden="true" className="text-slate-300">→</span>
                            <span className="text-slate-500">
                              2023: <strong className="text-[#1E2533]">{band.y2023.toLocaleString()}</strong>
                            </span>
                            <span
                              className={`font-bold ${
                                band.isGrowth ? 'text-[#0284C7]' : 'text-[#E4191E]'
                              }`}
                            >
                              {band.changeLabel}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="w-full h-2 bg-slate-100 rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-slate-300 rounded-sm"
                              style={{ width: `${w11}%` }}
                            />
                          </div>
                          <div className="w-full h-3 bg-slate-100 rounded-sm overflow-hidden">
                            <div
                              className={`h-full rounded-sm ${band.barColor}`}
                              style={{ width: `${w23}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Aging Index Comparison Column */}
              <div className="lg:col-span-4 rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-4">
                <div>
                  <div className="text-xs font-mono text-slate-500">
                    Reported Aging Ratio
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#1E2533]">
                    Residents aged 65+ per 100 children (0–14)
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <div>
                    <div className="flex items-baseline justify-between font-mono tabular-nums text-xs">
                      <span className="text-slate-600">2011 Census</span>
                      <span className="text-lg font-bold text-[#1E2533]">60.58</span>
                    </div>
                    <div className="mt-1.5 w-full h-2.5 bg-slate-200 rounded-sm overflow-hidden">
                      <div className="h-full bg-[#2F384B]" style={{ width: '46%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between font-mono tabular-nums text-xs">
                      <span className="text-slate-600">2023 Census</span>
                      <span className="text-2xl font-bold text-[#E4191E]">131.58</span>
                    </div>
                    <div className="mt-1.5 w-full h-3 bg-slate-200 rounded-sm overflow-hidden">
                      <div className="h-full bg-[#E4191E]" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <div className="text-xs font-semibold text-[#1E2533] mb-2">
                    Affected municipal systems
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {SYSTEM_IMPLICATIONS.map((sys) => (
                      <li key={sys} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#009AE4] shrink-0" aria-hidden="true" />
                        <span>{sys}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 4. EUROPEAN DEMOGRAPHIC COMPARISON + 6. LITERATURE (2-COLUMN)     */}
        {/* ================================================================= */}
        {(showSection('europe') || showSection('literature')) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {showSection('europe') && (
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] font-semibold">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>04 · Horizon & Harmonization Correction</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                    European demographic comparison
                  </h3>
                  <p className="mt-2 text-xs font-mono text-slate-500">
                    Illustrative comparison status · Reference periods and territorial definitions
                    are not yet harmonized
                  </p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    The comparison is useful, but the H01 v4.1 draft incorrectly labels
                    Shkodër&apos;s 2011–2023 population change as a <strong>ten-year change</strong>
                    . It covers <strong>twelve years</strong>.
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    All European comparators must be recalculated using comparable annualized
                    population growth rates, territorial boundaries, and observation periods before
                    drawing conclusions.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-rose-50/60 border border-rose-200 p-3.5">
                    <div className="text-[11px] font-mono text-rose-800">Draft Error Flagged</div>
                    <div className="mt-1 font-mono tabular-nums text-lg font-bold text-[#B91C1C]">
                      10-year label
                    </div>
                    <div className="mt-0.5 text-xs text-rose-900/80">
                      Mislabeled horizon in v4.1
                    </div>
                  </div>
                  <div className="rounded-lg bg-emerald-50/60 border border-emerald-200 p-3.5">
                    <div className="text-[11px] font-mono text-emerald-800">Corrected Horizon</div>
                    <div className="mt-1 font-mono tabular-nums text-lg font-bold text-emerald-800">
                      12 years (2011–2023)
                    </div>
                    <div className="mt-0.5 text-xs text-emerald-900/80">
                      Requires annualized rate basis
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showSection('literature') && (
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] font-semibold">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>06 · Bibliographic Rigor & DOI Audit</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                    Academic literature assessment
                  </h3>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    Providing 20 references represents progress, but the bibliography includes
                    books, edited volumes, working papers, and institutional reports — it does not
                    yet constitute <strong>20 peer-reviewed academic articles</strong>.
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    The original requirement remains at least 20 relevant peer-reviewed academic
                    articles <strong>per substantive indicator</strong> (not merely per domain): for
                    the three principal H01 indicators, this means a target of{' '}
                    <strong>60 indicator-to-literature associations</strong>, plus independent DOI
                    and publication-title verification.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-600">
                      Mixed draft references vs. peer-reviewed indicator target
                    </span>
                    <span className="font-bold text-[#1E2533]">20 mixed / 60 target associations</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-sm overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: '33.3%' }} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>3 principal H01 indicators × 20 peer-reviewed articles</span>
                    <span className="font-mono text-amber-800 font-semibold">
                      DOI verification pending
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* 5. REMAINING MATHEMATICAL AND SCIENTIFIC PROBLEMS                 */}
        {/* ================================================================= */}
        {showSection('math') && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#E4191E] font-semibold">
                <FileWarning className="w-4 h-4 shrink-0" />
                <span>05 · Parameter Justification & Mandate Contradiction</span>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                Remaining mathematical and scientific problems
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                The principal problem is no longer arithmetic — it is the scientific justification of
                the normalization parameters. All proposed numerical scores remain{' '}
                <strong>unapproved and suspended</strong>.
              </p>
            </div>

            {/* Proposed Scores Table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-mono text-slate-500">
                    <th className="py-3 pr-4 font-semibold w-[28%]">Indicator</th>
                    <th className="py-3 px-4 font-semibold w-[18%]">Proposed Score</th>
                    <th className="py-3 px-4 font-semibold w-[16%]">Audit Status</th>
                    <th className="py-3 pl-4 font-semibold w-[38%]">Scientific Objection</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {PROPOSED_SCORES.map((row) => (
                    <tr key={row.indicator} className="align-top">
                      <td className="py-3.5 pr-4 font-semibold text-[#1E2533]">{row.indicator}</td>
                      <td className="py-3.5 px-4 font-mono tabular-nums font-bold text-slate-500 line-through decoration-[#E4191E]/70">
                        {row.proposedScore}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono font-semibold text-[#B91C1C]">
                        Not approved
                      </td>
                      <td className="py-3.5 pl-4 text-xs text-slate-600 leading-relaxed">
                        {row.auditNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Four Unverified Thresholds Grid */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <h4 className="text-xs font-mono font-bold text-slate-500 mb-3">
                Unverified normalization thresholds introduced without demonstrated academic validity
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {UNVERIFIED_THRESHOLDS.map((item) => (
                  <div
                    key={item.metric}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4"
                  >
                    <div className="font-mono tabular-nums text-xl font-bold text-[#1E2533]">
                      {item.metric}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.claim}</p>
                    <div className="mt-2.5 text-[11px] font-mono text-amber-800">
                      Analytical assumption · Unvalidated
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Contradiction Note */}
            <div className="mt-6 rounded-xl bg-rose-50/70 border border-rose-200 p-4 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-[#E4191E] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-rose-950 leading-relaxed">
                <strong>Internal Mandate Contradiction:</strong> Section 1 of the H01 v4.1 draft
                declares normalization formally suspended, yet Section 5 subsequently introduces
                normalized scores and describes them as approved. This directly contradicts the
                research mandate.
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 7. IMPLICATIONS FOR THE PARAGON® LEADERSHIP FRAMEWORK             */}
        {/* ================================================================= */}
        {showSection('leadership') && (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] font-semibold">
                <Scale className="w-4 h-4 shrink-0" />
                <span>07 · Strategic Mandate for Mayoral Evaluation</span>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-[#1E2533]">
                Implications for the {renderWithSuperscript('PARAGON®')} leadership framework
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Shkodër should not necessarily be approached as a municipality requiring
                conventional urban expansion. It may require a combination of{' '}
                <strong className="text-[#1E2533]">
                  demographic stabilization, institutional adaptation, and targeted economic
                  regeneration
                </strong>
                .
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {LEADERSHIP_CHAIN.map((stage, idx) => (
                <div
                  key={stage.step}
                  className={`rounded-xl p-5 border flex flex-col justify-between ${
                    stage.emphasis
                      ? 'bg-[#1E2533] border-[#1E2533] text-white'
                      : 'bg-[#F8FAFC] border-slate-200 text-[#1E2533]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span
                        className={stage.emphasis ? 'text-[#38BDF8] font-bold' : 'text-[#0284C7] font-bold'}
                      >
                        Stage {stage.step}
                      </span>
                      {idx < LEADERSHIP_CHAIN.length - 1 ? (
                        <ArrowRight
                          className="w-3.5 h-3.5 text-slate-400 hidden lg:block"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          className="w-4 h-4 text-[#38BDF8]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4
                      className={`mt-2 text-base font-bold ${
                        stage.emphasis ? 'text-white' : 'text-[#1E2533]'
                      }`}
                    >
                      {stage.title}
                    </h4>
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                        stage.emphasis ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {stage.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default H01DemographicReviewSection;
