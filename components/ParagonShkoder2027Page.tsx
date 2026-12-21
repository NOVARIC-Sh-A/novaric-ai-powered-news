import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Landmark,
  Mail,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  CANDIDATE_REGISTER,
  CandidateDocumentaryRecord,
  CoverageStatus,
  HERO_KEY_SIGNALS,
  VITRUVIAN_DIMENSIONS,
  WHITE_PAPER_DOCUMENTS,
  WhitePaperDocument,
} from '../data/paragonShkoder2027Data';
import {
  COMPARATOR_SELECTION_CRITERIA,
  CONCEPTUAL_SEQUENCE_STEPS,
  EDITORIAL_PHILOSOPHY,
  EUROPEAN_BENCHMARK_HIERARCHY,
  EVIDENCE_CLASSIFICATIONS,
  FIFTEEN_EMPIRICAL_RECORD_FIELDS_SQ,
  FOUR_RESEARCH_LAYERS,
  GEOGRAPHIC_ELIGIBILITY_RULES_SQ,
  IMPLEMENTATION_DIRECTIVE_03_NOTE,
  INDEPENDENT_BASELINE_SCENARIO,
  LEADERSHIP_FAIRNESS_PRINCIPLES_SQ,
  METHODOLOGY_DOCUMENT_META,
  NON_CERTIFICATION_DISCLAIMER,
  PRIORITIES_AND_INTERDEPENDENCIES,
  PUBLICATION_INTEGRITY_STATEMENT,
  VERIFIED_METHODOLOGICAL_REFERENCES,
} from '../data/paragonMethodologyV1Data';
import { renderWithSuperscript } from '../utils/textUtils';
import { Section01Level1Habitat } from './Section01Level1Habitat';
import { Section02Level2Leadership } from './Section02Level2Leadership';
import { VitruvianParagonChart } from './VitruvianParagonChart';
import { CandidateParagonProfileCard, PartyFramedPortrait } from './CandidateParagonProfileCard';
import { H01SummaryCard } from './H01SummaryCard';
import { H01DemographicReviewSection } from './H01DemographicReviewSection';
import { HabitatModelCCardsGrid } from './HabitatModelCCardsGrid';
import { ParagonLayerBDHubNav } from './ParagonLayerBDHubNav';

interface ParagonShkoder2027PageProps {
  onBack?: () => void;
  onOpenH01Detail?: () => void;
  onNavigatePage?: (page: string) => void;
}

type SectionKey = 's01' | 's02' | 's03' | 's04' | 's05' | 's06' | 's07' | 's08';
type LayerTabKey = 'layerA' | 'layerB' | 'layerC' | 'layerD';
type EvidenceSubTab = 'protocol' | 'h01_review';
type CandidateFilter = 'all' | 'incumbent_ps' | 'pd_proposed' | 'civic_academic';

interface SectionNavItem {
  key: SectionKey;
  num: string;
  labelSq: string;
  subEn: string;
}

const SECTION_NAV_ROW_1: SectionNavItem[] = [
  { key: 's01', num: '01', labelSq: 'Identiteti & Filozofia', subEn: 'Identity & Philosophy' },
  { key: 's02', num: '02', labelSq: 'Shtresat & Habitati', subEn: 'Layers A–D & H01–H10' },
  { key: 's03', num: '03', labelSq: 'Protokolli i Evidencës', subEn: 'Evidence Protocol & H01' },
  { key: 's04', num: '04', labelSq: 'Modeli Vitruvian', subEn: 'Vitruvian B01–B08' },
];

const SECTION_NAV_ROW_2: SectionNavItem[] = [
  { key: 's05', num: '05', labelSq: 'Konvergjenca BE & Bazë', subEn: 'E1–E4 & 2031/2047' },
  { key: 's06', num: '06', labelSq: 'Regjistri Dokumentar', subEn: '14 Individuals · A–Z' },
  { key: 's07', num: '07', labelSq: 'Dokumentet & Referencat', subEn: 'Papers & REF-M01–M04' },
  { key: 's08', num: '08', labelSq: 'Integriteti & Ligji', subEn: 'Integrity & Legal' },
];

const COVERAGE_STATUS_META: Record<CoverageStatus, { label: string; tone: string }> = {
  documented: { label: 'Dokumentuar', tone: 'text-emerald-800 bg-emerald-50 border-emerald-200' },
  partial: { label: 'Pjesërisht', tone: 'text-amber-900 bg-amber-50 border-amber-200' },
  pending: { label: 'Në pritje dokumentimi', tone: 'text-slate-600 bg-slate-50 border-slate-200' },
};

const D_PROTOCOL_ROWS: {
  key: keyof CandidateDocumentaryRecord['coverage'];
  code: string;
  labelSq: string;
}[] = [
  { key: 'd01IdentityRole', code: 'D01', labelSq: 'Identiteti publik dhe roli aktual/historik' },
  { key: 'd02AdminExperience', code: 'D02', labelSq: 'Përvoja e dokumentuar administrative/publike' },
  { key: 'd03PublishedProgram', code: 'D03', labelSq: 'Programi i botuar publikisht për Bashkinë Shkodër' },
  { key: 'd04ConflictDeclarations', code: 'D04', labelSq: 'Deklarimet publike të pasurisë dhe konfliktit të interesit' },
  { key: 'd05PublicStatements', code: 'D05', labelSq: 'Qëndrimet publike të verifikueshme në arkiv' },
  { key: 'd06AuditRecords', code: 'D06', labelSq: 'Akte publike auditimi ose institucionale (me prezumim pafajësie)' },
];

export const ParagonShkoder2027Page: React.FC<ParagonShkoder2027PageProps> = ({
  onBack,
  onOpenH01Detail,
  onNavigatePage,
}) => {
  // Keep Section 01 open by default as entry section of the page
  const [activeSection, setActiveSection] = useState<SectionKey>('s01');
  const [activeLayerTab, setActiveLayerTab] = useState<LayerTabKey>('layerA');
  const [evidenceSubTab, setEvidenceSubTab] = useState<EvidenceSubTab>('protocol');
  const [selectedVitruvianId, setSelectedVitruvianId] = useState<string>(
    VITRUVIAN_DIMENSIONS[0]?.id ?? 'b01'
  );
  const [candidateSearch, setCandidateSearch] = useState<string>('');
  const [candidateFilter, setCandidateFilter] = useState<CandidateFilter>('all');
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateDocumentaryRecord | null>(null);
  const [previewDoc, setPreviewDoc] = useState<WhitePaperDocument | null>(null);

  const filteredCandidates = useMemo(() => {
    const q = candidateSearch.trim().toLowerCase();
    return CANDIDATE_REGISTER.filter((c) => {
      if (candidateFilter !== 'all' && c.category !== candidateFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.partyFullName.toLowerCase().includes(q) ||
        c.partyCode.toLowerCase().includes(q) ||
        c.documentedStatus.toLowerCase().includes(q) ||
        c.publicRoleSummary.toLowerCase().includes(q)
      );
    });
  }, [candidateSearch, candidateFilter]);

  const handleDownloadDocument = (doc: WhitePaperDocument) => {
    const blob = new Blob([doc.downloadContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.code}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSelectSection = (key: SectionKey) => {
    setActiveSection(key);
    if (typeof window !== 'undefined') {
      const anchor = document.getElementById('paragon-section-viewport');
      if (anchor) {
        const y = anchor.getBoundingClientRect().top + window.scrollY - 148;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  const renderSectionButton = (item: SectionNavItem) => {
    const isActive = activeSection === item.key;
    return (
      <button
        key={item.key}
        type="button"
        role="tab"
        aria-selected={isActive}
        onClick={() => handleSelectSection(item.key)}
        className={`group text-left px-3.5 py-2.5 rounded-lg border transition-colors min-w-0 ${
          isActive
            ? 'bg-[#2F384B] text-white border-[#2F384B]'
            : 'bg-white text-[#2F384B] border-slate-200 hover:border-[#009AE4] hover:bg-slate-50'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`font-mono text-xs font-bold shrink-0 ${
              isActive ? 'text-[#38BDF8]' : 'text-[#009AE4]'
            }`}
          >
            {item.num}
          </span>
          <span className="text-xs sm:text-sm font-bold truncate">{item.labelSq}</span>
        </div>
        <div
          className={`mt-0.5 text-[11px] truncate ${
            isActive ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {item.subEn}
        </div>
      </button>
    );
  };

  return (
    <div
      className="min-h-screen bg-[#F7F8FA] text-[#2F384B]"
      style={{ fontFamily: "'Arimo', sans-serif" }}
    >
      {/* Persistent Preview Governance Ribbon */}
      <div className="bg-[#2F384B] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-block px-2 py-0.5 bg-[#E4191E] text-white font-mono text-[11px] font-bold tracking-wide shrink-0">
              PREVIEW ONLY
            </span>
            <span className="text-slate-200 leading-snug">
              {renderWithSuperscript(METHODOLOGY_DOCUMENT_META.statusSq)}
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-300 shrink-0">
            {METHODOLOGY_DOCUMENT_META.documentId} · {METHODOLOGY_DOCUMENT_META.referenceDateShort}
          </div>
        </div>
      </div>

      {/* Top Editorial Return Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2F384B] hover:text-[#009AE4] transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kthehu te Portali</span>
              </button>
            )}
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <div className="text-xs font-mono text-slate-600 truncate">
              <strong className="text-[#2F384B]">
                {renderWithSuperscript('NOVARIC® PARAGON®')}
              </strong>{' '}
              · SHKODËR 2027 — BEYOND THE STATUS QUO
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span>
              Drejtimi shkencor:{' '}
              <strong className="text-[#2F384B]">
                {METHODOLOGY_DOCUMENT_META.researchDirection}
              </strong>
            </span>
            {onOpenH01Detail && (
              <button
                type="button"
                onClick={onOpenH01Detail}
                className="inline-flex items-center gap-1 font-semibold text-[#009AE4] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Dosja H01</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Frozen Two-Row Structured Section Navigation (No Horizontal Sliding Bar) */}
      <nav
        aria-label="Seksionet e Metodologjisë PARAGON Shkodër 2027"
        className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2">
          <div role="tablist" className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {SECTION_NAV_ROW_1.map(renderSectionButton)}
          </div>
          <div role="tablist" className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {SECTION_NAV_ROW_2.map(renderSectionButton)}
          </div>
        </div>
      </nav>

      {/* Active Section Viewport */}
      <main
        id="paragon-section-viewport"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12"
      >
        {/* ================================================================= */}
        {/* SECTION 01: PUBLICATION IDENTITY, PHILOSOPHY & FOUR LAYERS (OPEN) */}
        {/* ================================================================= */}
        {activeSection === 's01' && (
          <div className="space-y-10">
            {/* Editorial Magazine Cover Split */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Column: Publication Identity (Section 02) */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500 pb-4 border-b border-slate-200">
                    <span className="font-bold text-[#009AE4]">
                      {renderWithSuperscript('NOVARIC® PARAGON®')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>SHKODËR 2027 — BEYOND THE STATUS QUO</span>
                    <span aria-hidden="true">·</span>
                    <span>{METHODOLOGY_DOCUMENT_META.referenceDateSq}</span>
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-2xl sm:text-4xl font-bold text-[#2F384B] tracking-tight leading-tight text-balance">
                      SHKODRA 2027: ADMINISTRIM I STATUS QUO-SË APO VIZION PËR TRANSFORMIM?
                    </h1>
                    <p className="text-sm sm:text-base font-semibold text-slate-500 tracking-tight">
                      SHKODËR 2027: ADMINISTERING THE STATUS QUO OR ENVISIONING TRANSFORMATION?
                    </p>
                  </div>

                  <div className="space-y-1.5 max-w-3xl">
                    <p className="text-base sm:text-lg text-[#2F384B] leading-relaxed">
                      Një kornizë kërkimore e bazuar në evidencë mbi gjendjen e habitatit,
                      kapacitetet drejtuese, potencialin zhvillimor dhe konvergjencën europiane të
                      Bashkisë Shkodër.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      An evidence-based research framework examining habitat conditions, leadership
                      capabilities, developmental potential and European convergence in the
                      Municipality of Shkodër.
                    </p>
                  </div>

                  {/* Foundational Quotation (Clean Editorial Hairline Top & Bottom — Zero Thick Left Bar) */}
                  <figure className="py-5 border-y border-slate-200 max-w-3xl">
                    <blockquote className="text-base sm:text-xl italic text-[#2F384B] leading-relaxed">
                      «Qyteti nuk duhet të përshtatet me kufizimet e drejtuesit. Është drejtuesi ai
                      që duhet të zotërojë kapacitetet për t&apos;iu përgjigjur kompleksitetit dhe
                      potencialit të qytetit.»
                    </blockquote>
                    <figcaption className="mt-2.5 text-xs sm:text-sm font-semibold text-slate-600">
                      — {METHODOLOGY_DOCUMENT_META.researchDirection}
                    </figcaption>
                  </figure>
                </div>

                {/* Right Column: Governance Metadata & Section 17 Correction Notice */}
                <aside className="lg:col-span-4 rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-5">
                  <div>
                    <div className="text-[11px] font-mono font-bold text-[#E4191E] tracking-wide">
                      SEKSIONI 01 · AUTORITETI I ZBATIMIT
                    </div>
                    <h2 className="mt-1 text-base font-bold text-[#2F384B]">
                      Metodologjia e Konsoliduar v1.0
                    </h2>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      Kjo direktivë zëvendëson udhëzimet metodologjike kontradiktore të lëshuara
                      para datës 13 Dhjetor 2026 dhe nuk autentifikon automatikisht gjetje empirike
                      të mëparshme.
                    </p>
                  </div>

                  <dl className="divide-y divide-slate-200 text-xs border-t border-slate-200 pt-2">
                    <div className="py-2 flex justify-between gap-2">
                      <dt className="text-slate-500">Kodi i Dokumentit</dt>
                      <dd className="font-mono font-semibold text-[#2F384B] text-right break-all">
                        {METHODOLOGY_DOCUMENT_META.documentId}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-2">
                      <dt className="text-slate-500">Data e Referencës</dt>
                      <dd className="font-mono font-semibold text-[#2F384B]">
                        {METHODOLOGY_DOCUMENT_META.referenceDateSq}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-2">
                      <dt className="text-slate-500">Drejtimi Kërkimor</dt>
                      <dd className="font-semibold text-[#2F384B]">
                        {METHODOLOGY_DOCUMENT_META.researchDirection}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-2">
                      <dt className="text-slate-500">Platforma</dt>
                      <dd className="font-semibold text-[#2F384B]">
                        {renderWithSuperscript(METHODOLOGY_DOCUMENT_META.platform)}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-2">
                      <dt className="text-slate-500">Statusi</dt>
                      <dd className="font-mono font-bold text-[#E4191E]">Parapamje (Preview)</dd>
                    </div>
                  </dl>

                  {/* Section 17 Verbatim Correction Notice */}
                  <div className="rounded-lg bg-white border border-[#E4191E]/30 p-3.5 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#E4191E]">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span>Njoftim Korrigjimi (Seksioni 17)</span>
                    </div>
                    <p className="text-xs text-[#2F384B] leading-relaxed">
                      {METHODOLOGY_DOCUMENT_META.correctionNoticeSq}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSelectSection('s02')}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2F384B] text-white text-xs font-semibold hover:bg-[#1E2533] transition-colors"
                    >
                      <span>Shqyrto 10 Fushat e Habitatit (H01–H10)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {onOpenH01Detail && (
                      <button
                        type="button"
                        onClick={onOpenH01Detail}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-[#2F384B] text-xs font-semibold hover:border-[#009AE4] hover:text-[#009AE4] transition-colors"
                      >
                        <span>Hap Dosjen e Dedikuar H01 (/paragon/h01)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </aside>
              </div>

              {/* Verified-Only Territorial Headline Strip (Zero ESS / Zero Unverified Percentages) */}
              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                  <h2 className="text-sm font-bold text-[#2F384B]">
                    Sinjale të Verifikuara Territoriale (pa agregim kompozit)
                  </h2>
                  <span className="text-xs text-slate-500">
                    Çdo shifër mban etiketën territoriale dhe burimin — pa pikëzim ESS
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {HERO_KEY_SIGNALS.map((sig) => (
                    <div
                      key={sig.code}
                      className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className="font-bold text-[#009AE4]">{sig.code}</span>
                          <span className="text-slate-500">{sig.statusTag}</span>
                        </div>
                        <div className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#2F384B]">
                          {sig.value}
                        </div>
                        <p className="mt-1 text-xs text-slate-700 leading-relaxed">{sig.labelSq}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                        <div>Shtrirja: {sig.territoryScopeSq}</div>
                        <div>Burimi: {renderWithSuperscript(sig.sourceSq)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 03 — Public Editorial Content: Filozofia e Kërkimit (VERBATIM) */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
              <div className="pb-5 border-b border-slate-200">
                <div className="text-xs font-mono font-bold text-[#009AE4]">
                  SEKSIONI 03 · PËRMBAJTJA EDITORIALE PUBLIKE
                </div>
                <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                  {EDITORIAL_PHILOSOPHY.sectionTitleSq}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {EDITORIAL_PHILOSOPHY.sectionTitleEn}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Part 1 */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#2F384B]">
                      {EDITORIAL_PHILOSOPHY.part1TitleSq}
                    </h3>
                    <p className="text-xs text-slate-500">{EDITORIAL_PHILOSOPHY.part1TitleEn}</p>
                  </div>
                  <div className="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
                    {EDITORIAL_PHILOSOPHY.part1ParagraphsSq.map((para, idx) => (
                      <p
                        key={para}
                        className={
                          idx === EDITORIAL_PHILOSOPHY.part1ParagraphsSq.length - 1
                            ? 'font-bold text-[#2F384B]'
                            : undefined
                        }
                      >
                        {renderWithSuperscript(para)}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Part 2 */}
                <div className="lg:col-span-5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#2F384B]">
                      {EDITORIAL_PHILOSOPHY.part2TitleSq}
                    </h3>
                    <p className="text-xs text-slate-500">{EDITORIAL_PHILOSOPHY.part2TitleEn}</p>
                  </div>
                  <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    {EDITORIAL_PHILOSOPHY.part2ParagraphsSq.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 04 — The Four Independent Research Layers + Conceptual Sequence */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
              <div className="pb-5 border-b border-slate-200">
                <div className="text-xs font-mono font-bold text-[#009AE4]">
                  SEKSIONI 04 · ARKITEKTURA ANALITIKE
                </div>
                <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                  Katër Shtresat e Pavarura të Kërkimit (Shtresat A–D)
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  The Four Independent Research Layers — interconnected yet analytically independent modules
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {FOUR_RESEARCH_LAYERS.map((layer) => (
                  <div
                    key={layer.id}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="font-mono text-xs font-bold text-[#009AE4]">{layer.code}</div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#2F384B]">
                          {layer.titleSq}
                        </h3>
                        <p className="text-xs text-slate-500">{layer.titleEn}</p>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {renderWithSuperscript(layer.summarySq)}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
                        {layer.scopePointsSq.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 w-1.5 h-1.5 bg-[#2F384B] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200 text-xs font-medium text-[#2F384B]">
                      Rregulli i pavarësisë: <span className="font-normal text-slate-600">{layer.independenceRuleSq}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Conceptual Sequence Flow */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#2F384B]">
                    Sekuenca Konceptuale e Kërkimit (Seksioni 04)
                  </h3>
                  <span className="text-xs text-slate-500">
                    Kushte ndërsektoriale: Rendi Juridik (Legal Authority) &amp; Mjedisi Politiko-Institucional
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {CONCEPTUAL_SEQUENCE_STEPS.map((st, idx) => (
                    <div
                      key={st.step}
                      className={`rounded-xl p-4 border flex flex-col justify-between ${
                        idx === CONCEPTUAL_SEQUENCE_STEPS.length - 1
                          ? 'bg-[#2F384B] border-[#2F384B] text-white'
                          : 'bg-white border-slate-200 text-[#2F384B]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span
                          className={
                            idx === CONCEPTUAL_SEQUENCE_STEPS.length - 1
                              ? 'text-[#38BDF8] font-bold'
                              : 'text-[#009AE4] font-bold'
                          }
                        >
                          {st.step}
                        </span>
                        {idx < CONCEPTUAL_SEQUENCE_STEPS.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
                        )}
                      </div>
                      <div className="mt-2">
                        <div className="text-xs font-mono font-bold tracking-tight">
                          {st.labelEn}
                        </div>
                        <div
                          className={`mt-1 text-xs ${
                            idx === CONCEPTUAL_SEQUENCE_STEPS.length - 1
                              ? 'text-slate-200'
                              : 'text-slate-600'
                          }`}
                        >
                          {st.labelSq}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 02: FOUR LAYERS WORKSPACE — HABITAT H01–H10 & LEADERSHIP  */}
        {/* ================================================================= */}
        {activeSection === 's02' && (
          <div className="space-y-8">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono font-bold text-[#009AE4]">
                    SEKSIONI 02 · MODULET E KËRKIMIT (SHTRESAT A–D)
                  </div>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                    Katër Shtresat e Pavarura: Habitati, Lidershipi, Përputhshmëria dhe Mjedisi Institucional
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Switch between the four analytically independent layers of PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213
                  </p>
                </div>
              </div>

              {/* Layer Selector Tabs */}
              <div
                role="tablist"
                aria-label="Katër Shtresat e Kërkimit"
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
              >
                {FOUR_RESEARCH_LAYERS.map((layer) => {
                  const isSelected = activeLayerTab === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveLayerTab(layer.id)}
                      className={`text-left rounded-xl p-3.5 border transition-colors ${
                        isSelected
                          ? 'bg-[#2F384B] text-white border-[#2F384B]'
                          : 'bg-[#F8FAFC] text-[#2F384B] border-slate-200 hover:border-[#009AE4]'
                      }`}
                    >
                      <div
                        className={`font-mono text-[11px] font-bold ${
                          isSelected ? 'text-[#38BDF8]' : 'text-[#009AE4]'
                        }`}
                      >
                        {layer.code}
                      </div>
                      <div className="mt-1 text-sm font-bold">{layer.titleSq}</div>
                      <div
                        className={`text-xs ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}
                      >
                        {layer.titleEn}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeLayerTab === 'layerA' && (
              <Section01Level1Habitat onOpenH01Detail={onOpenH01Detail} />
            )}

            {activeLayerTab === 'layerB' && <Section02Level2Leadership />}

            {activeLayerTab === 'layerC' && (
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="pb-5 border-b border-slate-200">
                  <div className="text-xs font-mono font-bold text-[#009AE4]">
                    SHTRESA C · LAYER C — PËRPUTHSHMËRIA DREJTUES–HABITAT
                  </div>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#2F384B]">
                    Si shqyrtohet Përputhshmëria Drejtues–Habitat pa pikëzim sintetik
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Leadership–Habitat Alignment — assessed strictly after invariant habitat requirements and verified documentation are established
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                    <div className="font-mono text-xs font-bold text-[#009AE4]">HAPI 1</div>
                    <h4 className="text-sm font-bold text-[#2F384B]">Invarianca e Habitatit</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Kërkesat e 10 fushave H01–H10 fiksohen të pavarura nga identiteti i
                      kandidatëve. Asnjë problem strukturor nuk zbutet dhe nuk riformulohet për
                      t&apos;iu përshtatur profileve individuale.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                    <div className="font-mono text-xs font-bold text-[#009AE4]">HAPI 2</div>
                    <h4 className="text-sm font-bold text-[#2F384B]">Verifikimi i Kompetencave R1–R3</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Çdo propozim programor kategorizohet sipas kufijve ligjorë (R1 bashkiak, R2
                      i përbashkët, R3 faktorë të jashtëm) dhe verifikohet ndaj 10 fushave të
                      fizibilitetit. Fondet potenciale nuk paraqiten asnjëherë si të siguruara.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                    <div className="font-mono text-xs font-bold text-[#009AE4]">HAPI 3</div>
                    <h4 className="text-sm font-bold text-[#2F384B]">Përgjigje e Dokumentuar — Jo Renditje</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Shtresa C prodhon hartëzim të hapur të evidencës ndërmjet kërkesave të
                      Shkodrës dhe kapaciteteve/programeve të dokumentuara — pa indekse numerike
                      kompozite, pa renditje dhe pa rekomandim vote.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeLayerTab === 'layerD' && (
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="pb-5 border-b border-slate-200">
                  <div className="text-xs font-mono font-bold text-[#009AE4]">
                    SHTRESA D · LAYER D — MJEDISI POLITIKO-INSTITUCIONAL
                  </div>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#2F384B]">
                    Ndikimi i Strukturave Institucionale — I Ndarë Rreptësisht nga Kapaciteti Personal
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Political-Institutional Environment — never merged into a personal leadership capability score
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                    <h4 className="text-sm font-bold text-[#2F384B]">
                      Pse Shtresa D mbahet e pavarur nga Shtresa B?
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Suksesi ose bllokimi i reformave vendore nuk varet vetëm nga formimi personal
                      i kryetarit të bashkisë. Shumicat në Këshillin Bashkiak, transfertat e
                      qeverisë qendrore, koordinimi ndërministror dhe kuadri rregullator krijojnë
                      kushte mundësuese ose kufizuese që duhet të analizohen veçmas.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                    <h4 className="text-sm font-bold text-[#2F384B]">
                      Korniza Ligjore dhe Autonomia Lokale
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Analiza e Shtresës D bazohet në Kushtetutën e Republikës së Shqipërisë,
                      Ligjin nr. 139/2015 «Për Vetëqeverisjen Vendore» dhe Kartën Europiane të
                      Autonomisë Lokale (ETS nr. 122), duke ndarë qartë përgjegjësinë bashkiake nga
                      varësitë ndërqeveritare.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 03: SCIENTIFIC EVIDENCE PROTOCOL, H01 CARD & PRIORITIES   */}
        {/* ================================================================= */}
        {activeSection === 's03' && (
          <div className="space-y-8">
            {/* Section 17 Withdrawn Data Notice Banner */}
            <div className="rounded-2xl bg-[#FDF2F2] border border-[#E4191E]/30 p-5 sm:p-6 flex items-start gap-4">
              <ShieldAlert className="w-5 h-5 text-[#E4191E] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#E4191E]">
                  SEKSIONI 17 · NJOFTIMI I TËRHEQJES SË TREGUESVE TË MËPARSHËM (ESS / PRAGJE)
                </div>
                <p className="text-sm font-bold text-[#2F384B]">
                  {METHODOLOGY_DOCUMENT_META.correctionNoticeSq}
                </p>
                <p className="text-xs text-slate-600">
                  {METHODOLOGY_DOCUMENT_META.correctionNoticeEn}
                </p>
              </div>
            </div>

            {/* Preserved H01 Summary Card (Links directly to /paragon/h01) */}
            <H01SummaryCard onOpenDetail={onOpenH01Detail} />

            {/* Section 03 — Model C H01–H10 Habitat Domain Cards (zero ESS, zero 0–100 scores, zero ratings) */}
            <HabitatModelCCardsGrid
              onOpenH01Detail={onOpenH01Detail}
              showStatusBanner
              headingSq="Seksioni 03 · Paneli Empirik i Evidencës — Fushat e Habitatit H01–H10 (Modeli C)"
              headingEn="Section 03 · Empirical Evidence Panel — Habitat Domains H01–H10 (Model C)"
            />

            {/* Sub-navigation: Scientific Evidence Protocol vs Independent H01 Review */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
              <button
                type="button"
                onClick={() => setEvidenceSubTab('protocol')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  evidenceSubTab === 'protocol'
                    ? 'bg-[#2F384B] text-white'
                    : 'bg-white border border-slate-200 text-[#2F384B] hover:border-[#009AE4]'
                }`}
              >
                Protokolli i Evidencës &amp; Prioritetet (Seksionet 12–13)
              </button>
              <button
                type="button"
                onClick={() => setEvidenceSubTab('h01_review')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  evidenceSubTab === 'h01_review'
                    ? 'bg-[#2F384B] text-white'
                    : 'bg-white border border-slate-200 text-[#2F384B] hover:border-[#009AE4]'
                }`}
              >
                Rishikimi i Pavarur Metodologjik H01 (v4.1)
              </button>
            </div>

            {evidenceSubTab === 'protocol' ? (
              <div className="space-y-8">
                {/* Section 13 — Scientific Evidence Protocol */}
                <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="pb-5 border-b border-slate-200">
                    <div className="text-xs font-mono font-bold text-[#009AE4]">
                      SEKSIONI 13 · PROTOKOLLI I EVIDENCËS SHKENCORE
                    </div>
                    <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#2F384B]">
                      Klasifikimi i Verifikimit, Kufizimi Gjeografik dhe 15 Fushat e Detyrueshme
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500">
                      Scientific Evidence Protocol — five verification classifications, strict territorial eligibility, and 15 mandatory record fields
                    </p>
                  </div>

                  {/* Five Verification Classifications */}
                  <div>
                    <h3 className="text-sm font-bold text-[#2F384B] mb-3">
                      Pesë Klasifikimet e Verifikimit të Evidencës
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                      {EVIDENCE_CLASSIFICATIONS.map((item) => (
                        <div
                          key={item.code}
                          className={`rounded-xl border p-4 space-y-1.5 ${item.toneClass}`}
                        >
                          <div className="font-mono text-xs font-bold">{item.code}</div>
                          <div className="text-sm font-bold">{item.labelSq}</div>
                          <p className="text-xs leading-relaxed opacity-90">{item.descriptionSq}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Exact Missing-Evidence Standard */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono font-bold text-slate-500">
                        Formulimi i Detyrueshëm kur Mungon Evidenca e Mjaftueshme
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#2F384B]">
                        {METHODOLOGY_DOCUMENT_META.missingEvidenceSq}
                      </p>
                      <p className="text-xs text-slate-500">
                        {METHODOLOGY_DOCUMENT_META.missingEvidenceEn}
                      </p>
                    </div>
                  </div>

                  {/* Geographic Eligibility + 15 Mandatory Fields */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                    <div className="lg:col-span-5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-3">
                      <h3 className="text-sm font-bold text-[#2F384B]">
                        Pranueshmëria Gjeografike dhe Shtrirja Territoriale
                      </h3>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {GEOGRAPHIC_ELIGIBILITY_RULES_SQ.map((rule) => (
                          <li key={rule} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#009AE4] shrink-0 mt-0.5" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-5 space-y-3">
                      <h3 className="text-sm font-bold text-[#2F384B]">
                        15 Fushat e Detyrueshme të Çdo Regjistrimi Empirik
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {FIFTEEN_EMPIRICAL_RECORD_FIELDS_SQ.map((field) => (
                          <div
                            key={field}
                            className="rounded-lg bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs text-slate-700"
                          >
                            {field}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 12 — Developmental Priorities & Systemic Interdependencies */}
                <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="pb-4 border-b border-slate-200">
                    <div className="text-xs font-mono font-bold text-[#009AE4]">
                      SEKSIONI 12 · PRIORITETET DHE NDËRVARËSITË
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-[#2F384B]">
                      {PRIORITIES_AND_INTERDEPENDENCIES.titleSq}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {PRIORITIES_AND_INTERDEPENDENCIES.titleEn}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PRIORITIES_AND_INTERDEPENDENCIES.principlesSq.map((pr) => (
                      <div
                        key={pr.title}
                        className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1.5"
                      >
                        <div className="text-sm font-bold text-[#2F384B]">{pr.title}</div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {pr.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <H01DemographicReviewSection embedded />
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 04: VITRUVIAN LEADERSHIP FRAME (B01–B08, NO SCORES)       */}
        {/* ================================================================= */}
        {activeSection === 's04' && (
          <div className="space-y-8">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="text-xs font-mono font-bold text-[#009AE4]">
                SEKSIONI 04 · SHTRESA B — KORNIZA GJEOMETRIKE VITRUVIANE (B01–B08)
              </div>
              <h2 className="text-2xl font-bold text-[#2F384B]">
                Modeli i Lidershipit Vitruvian {renderWithSuperscript('PARAGON®')}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                Korniza me tetë boshte (IND-B01-L deri IND-B08-L) strukturon studimin e
                kapaciteteve të dokumentuara të lidershipit në dy plane: <strong>Katrori</strong>{' '}
                (dyshemeja e detyrueshme ligjore dhe etike e Ligjit nr. 139/2015) dhe{' '}
                <strong>Rrethi</strong> (horizonti i transformimit strategjik drejt 2037/2047).
                Në përputhje me Seksionin 04 dhe Seksionin 17, grafiku ruan vetëm arkitekturën
                strukturore pa konture numerike, pa profile partiake dhe pa pragje të tërhequra.
              </p>
              <p className="text-xs text-slate-500 max-w-3xl">
                The eight-axis Vitruvian frame structures documented leadership capabilities across
                the legal floor (Square) and strategic horizon (Circle) with zero synthetic scores,
                zero party-line comparisons, and zero withdrawn numeric thresholds.
              </p>
            </div>

            <VitruvianParagonChart
              selectedDimensionId={selectedVitruvianId}
              onSelectDimension={setSelectedVitruvianId}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 05: EUROPEAN BENCHMARK HIERARCHY (E1–E4) & BASELINE       */}
        {/* ================================================================= */}
        {activeSection === 's05' && (
          <div className="space-y-8">
            {/* Section 08 — European Benchmark Hierarchy (E1–E4) */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="pb-5 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#009AE4]">
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>SEKSIONI 08 · HIERARKIA EUROPIANE E REFERENCAVE (E1–E4)</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                  Katër Nivelet e Referencës Europiane dhe Kriteret e Përzgjedhjes së Bashkive Krahasuese
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  European Benchmark Hierarchy (E1–E4) and Seven Comparator Selection Criteria
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {EUROPEAN_BENCHMARK_HIERARCHY.map((tier) => (
                  <div
                    key={tier.code}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="font-mono text-sm font-bold text-[#009AE4]">{tier.code}</div>
                      <h3 className="mt-1 text-sm sm:text-base font-bold text-[#2F384B]">
                        {tier.titleSq}
                      </h3>
                      <div className="text-xs text-slate-500">{tier.titleEn}</div>
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                        {tier.descriptionSq}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 7 Comparator Selection Criteria */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="text-sm font-bold text-[#2F384B]">
                  Shtatë Kriteret e Përzgjedhjes së Bashkive të Krahasueshme (E3)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {COMPARATOR_SELECTION_CRITERIA.map((crit) => (
                    <div
                      key={crit}
                      className="rounded-lg bg-[#F8FAFC] border border-slate-200 px-4 py-2.5 text-xs sm:text-sm text-slate-700"
                    >
                      {crit}
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicit Implementation Directive 03 Governance Note */}
              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 sm:p-5 space-y-1.5">
                <p className="text-xs sm:text-sm font-semibold text-[#2F384B] leading-relaxed">
                  {IMPLEMENTATION_DIRECTIVE_03_NOTE.sq}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {IMPLEMENTATION_DIRECTIVE_03_NOTE.en}
                </p>
              </div>
            </section>

            {/* Section 10 — Independent Baseline Scenario (2031 & 2047) */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="pb-5 border-b border-slate-200">
                <div className="text-xs font-mono font-bold text-[#009AE4]">
                  SEKSIONI 10 · SKENARI I PAVARUR BAZË
                </div>
                <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                  {INDEPENDENT_BASELINE_SCENARIO.titleSq}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {INDEPENDENT_BASELINE_SCENARIO.titleEn}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
                {INDEPENDENT_BASELINE_SCENARIO.definitionSq}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {INDEPENDENT_BASELINE_SCENARIO.fiveDistinctionsSq.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1.5"
                  >
                    <div className="font-mono text-xs font-bold text-[#009AE4]">{item.num}</div>
                    <h3 className="text-sm font-bold text-[#2F384B]">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 06: CANDIDATE DOCUMENTARY REGISTER (SECTION 14 FAIRNESS)  */}
        {/* ================================================================= */}
        {activeSection === 's06' && (
          <div className="space-y-8">
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#009AE4]">
                    <Users className="w-4 h-4 shrink-0" />
                    <span>SEKSIONI 14 · REGJISTRI DOKUMENTAR ME STANDARDE IDENTIKE (A–Z)</span>
                  </div>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                    Regjistri i 14 Emrave të Diskutuar Publikisht — Pa Renditje, Pa Pikëzim, Pa Astrologji
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Identical documentary standards (D01–D07) for all 14 individuals in strict alphabetical order; full presumption of innocence and equal Right of Reply
                  </p>
                </div>
                <div className="font-mono text-xs text-slate-500 shrink-0">
                  {filteredCandidates.length} / {CANDIDATE_REGISTER.length} profile
                </div>
              </div>

              {/* Section 14 Editorial Fairness Notice */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-slate-700">
                {LEADERSHIP_FAIRNESS_PRINCIPLES_SQ.map((rule) => (
                  <div key={rule} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#009AE4] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>

              {/* Search & Category Filter Toolbar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={candidateSearch}
                    onChange={(e) => setCandidateSearch(e.target.value)}
                    placeholder="Kërko sipas emrit, partisë ose funksionit publik..."
                    aria-label="Kërko në regjistrin dokumentar"
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 bg-white text-sm text-[#2F384B] focus:outline-none focus:border-[#009AE4]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'Të gjithë (14)' },
                      { id: 'incumbent_ps', label: 'Kryetar në detyrë (PS)' },
                      { id: 'pd_proposed', label: 'Konsultime (PD)' },
                      { id: 'civic_academic', label: 'Akademik / Qytetar' },
                    ] as { id: CandidateFilter; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setCandidateFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        candidateFilter === f.id
                          ? 'bg-[#2F384B] text-white'
                          : 'bg-[#F8FAFC] text-[#2F384B] border border-slate-200 hover:border-[#009AE4]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Uniform 14-Card Grid — Identical Documentary Treatment for All Individuals */}
              {filteredCandidates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredCandidates.map((candidate) => (
                    <CandidateParagonProfileCard
                      key={candidate.id}
                      candidate={candidate}
                      onOpenDossier={setSelectedCandidate}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-8 text-center text-sm text-slate-600">
                  Asnjë rekord dokumentar nuk përputhet me filtrin aktual.
                </div>
              )}
            </section>
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 07: WHITE PAPERS & VERIFIED REFERENCES (REF-M01–REF-M04)  */}
        {/* ================================================================= */}
        {activeSection === 's07' && (
          <div className="space-y-8">
            {/* Downloadable Current Methodology Documents */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="pb-5 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#009AE4]">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>SEKSIONI 07 · DOKUMENTET METODOLOGJIKE DHE DOSJET E KËRKIMIT</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                  Dokumentet e Konsoliduara të Kërkimit (Parapamje — v1.0)
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  All downloadable research documents reflect PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213 with withdrawn legacy scores removed
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {WHITE_PAPER_DOCUMENTS.map((doc) => (
                  <article
                    key={doc.id}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2.5">
                      <div className="font-mono text-[11px] font-bold text-[#009AE4] break-all">
                        {doc.code}
                      </div>
                      <h3 className="text-base font-bold text-[#2F384B] leading-snug">
                        {renderWithSuperscript(doc.title)}
                      </h3>
                      <p className="text-xs text-slate-500">{renderWithSuperscript(doc.subtitle)}</p>
                      <div className="text-[11px] font-mono text-slate-500">
                        {doc.date} · {doc.pagesLabel}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                        {renderWithSuperscript(doc.summary)}
                      </p>
                      <ul className="space-y-1 pt-2 text-xs text-slate-600">
                        {doc.keySections.map((sec) => (
                          <li key={sec} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 w-1 h-1 bg-[#2F384B] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{sec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 text-[#2F384B] text-xs font-semibold hover:border-[#009AE4] hover:text-[#009AE4] transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Shiko tekstin</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadDocument(doc)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#2F384B] text-white text-xs font-semibold hover:bg-[#1E2533] transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Shkarko (.md)</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 16 — Verified Methodological References (REF-M01–REF-M04) */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="pb-5 border-b border-slate-200">
                <div className="text-xs font-mono font-bold text-[#009AE4]">
                  SEKSIONI 16 · REFERENCAT METODOLOGJIKE TË VERIFIKUARA
                </div>
                <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#2F384B]">
                  Referencat Ndërkombëtare Metodologjike (REF-M01 – REF-M04)
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Verified Methodological References — OECD/EU/JRC, Eurostat, and Council of Europe
                </p>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {VERIFIED_METHODOLOGICAL_REFERENCES.map((ref) => (
                  <div
                    key={ref.code}
                    className="p-4 sm:p-5 bg-white hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-3xl">
                      <div className="font-mono text-xs font-bold text-[#009AE4]">{ref.code}</div>
                      <div className="text-sm font-semibold text-[#2F384B]">{ref.citation}</div>
                      <p className="text-xs text-slate-600">{ref.scopeSq}</p>
                    </div>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#2F384B] hover:border-[#009AE4] hover:text-[#009AE4] transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                    >
                      <span>Hap burimin zyrtar</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>

              {/* Explicit Non-Certification Disclaimer */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5 space-y-1.5">
                <p className="text-xs sm:text-sm text-[#2F384B] font-medium leading-relaxed">
                  {renderWithSuperscript(NON_CERTIFICATION_DISCLAIMER.sq)}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {renderWithSuperscript(NON_CERTIFICATION_DISCLAIMER.en)}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 08: PUBLICATION INTEGRITY STATEMENT & LEGAL FRAMEWORK     */}
        {/* ================================================================= */}
        {activeSection === 's08' && (
          <div className="space-y-8">
            {/* Section 15 — Verbatim Publication Integrity Statement */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
              <div className="pb-5 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#009AE4]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>SEKSIONI 15 · DEKLARATA E INTEGRITETIT TË PUBLIKIMIT</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-bold text-[#2F384B]">
                  {PUBLICATION_INTEGRITY_STATEMENT.headingSq}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {PUBLICATION_INTEGRITY_STATEMENT.headingEn}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
                {PUBLICATION_INTEGRITY_STATEMENT.paragraphsSq.map((para) => (
                  <p key={para}>{renderWithSuperscript(para)}</p>
                ))}
              </div>

              {/* Section 17 — Verbatim Withdrawn Data Correction Notice */}
              <div className="rounded-xl bg-[#FDF2F2] border border-[#E4191E]/30 p-5 space-y-1.5">
                <div className="text-xs font-mono font-bold text-[#E4191E]">
                  SEKSIONI 17 · NJOFTIM KORRIGJIMI DHE TËRHEQJEJE
                </div>
                <p className="text-sm font-bold text-[#2F384B]">
                  {METHODOLOGY_DOCUMENT_META.correctionNoticeSq}
                </p>
                <p className="text-xs text-slate-600">
                  {METHODOLOGY_DOCUMENT_META.correctionNoticeEn}
                </p>
              </div>
            </section>

            {/* Legal Framework, Right of Reply & Data Protection */}
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#009AE4]">
                  <Landmark className="w-4 h-4 shrink-0" />
                  <span>KORNIZA LIGJORE DHE E DREJTA E PËRGJIGJES</span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold text-[#2F384B]">
                  Garancitë Kushtetuese, Transparenca dhe Kontakti Institucional
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2F384B]">
                    <Scale className="w-4 h-4 text-[#009AE4]" />
                    <span>Baza Ligjore</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Kushtetuta e Republikës së Shqipërisë (përfshirë Nenin 122), Ligji nr. 139/2015
                    «Për Vetëqeverisjen Vendore», Ligji nr. 152/2013 «Për Nëpunësin Civil», Kodi
                    Civil (Nenet 608, 617, 625) dhe KEDNJ (Nenet 8 &amp; 10).
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2F384B]">
                    <Mail className="w-4 h-4 text-[#009AE4]" />
                    <span>E Drejta e Përgjigjes (D07)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Çdo individ ose institucion i përmendur ka të drejtë të barabartë përgjigjeje
                    dhe depozitimi të dokumentacionit zyrtar brenda 10 ditëve pune:
                  </p>
                  <a
                    href="mailto:redaksia@media.novaric.al"
                    className="inline-block text-xs font-mono font-bold text-[#009AE4] hover:underline"
                  >
                    redaksia@media.novaric.al
                  </a>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2F384B]">
                    <ShieldCheck className="w-4 h-4 text-[#009AE4]" />
                    <span>Mbrojtja e të Dhënave (DPO)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Përpunimi i të dhënave publike kryhet në interes publik kërkimor e gazetaresk,
                    në përputhje me GDPR dhe legjislacionin kombëtar të mbrojtjes së të dhënave:
                  </p>
                  <a
                    href="mailto:dpo@media.novaric.al"
                    className="inline-block text-xs font-mono font-bold text-[#009AE4] hover:underline"
                  >
                    dpo@media.novaric.al
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Clean Archival Footer (Zero Fake Telemetry or Unauthorized Publication Claims) */}
      <footer className="mt-10 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            {renderWithSuperscript('NOVARIC® PARAGON®')} · Shkodër 2027 —{' '}
            {METHODOLOGY_DOCUMENT_META.documentId} ({METHODOLOGY_DOCUMENT_META.referenceDateSq})
          </div>
          <div className="font-mono text-[#E4191E] font-semibold">
            Parapamje (Preview) · Drejtimi: {METHODOLOGY_DOCUMENT_META.researchDirection}
          </div>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* MODAL 1: CANDIDATE D01–D07 DOCUMENTARY DOSSIER (ZERO SCORES/ZODIAC)*/}
      {/* ================================================================= */}
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-50 bg-[#1E2533]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Dosja dokumentare D01–D07 për ${selectedCandidate.name}`}
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-start gap-4">
                <PartyFramedPortrait
                  name={selectedCandidate.name}
                  photoUrl={selectedCandidate.photoUrl}
                  partyCode={selectedCandidate.partyCode}
                  size="lg"
                />
                <div>
                  <div className="text-xs font-mono text-[#009AE4] font-semibold">
                    Dosje Dokumentare D01–D07 · Pa Pikëzim
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-[#2F384B]">
                    {selectedCandidate.name}
                  </h3>
                  <p className="text-xs text-slate-600">{selectedCandidate.partyFullName}</p>
                  <p className="mt-1 text-xs text-slate-500">{selectedCandidate.documentedStatus}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                aria-label="Mbyll dosjen"
                className="p-2 rounded-lg text-slate-500 hover:text-[#2F384B] hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <p>{selectedCandidate.publicRoleSummary}</p>
              <p className="text-xs text-slate-500">{selectedCandidate.certificationNote}</p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-slate-500">
                Mbulimi i Evidencës Publike (D01–D06)
              </div>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {D_PROTOCOL_ROWS.map((row) => {
                  const st = COVERAGE_STATUS_META[selectedCandidate.coverage[row.key]];
                  return (
                    <div
                      key={row.code}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white"
                    >
                      <div className="text-xs sm:text-sm text-[#2F384B]">
                        <span className="font-mono font-bold text-[#009AE4] mr-2">{row.code}</span>
                        <span>{row.labelSq}</span>
                      </div>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded border whitespace-nowrap self-start sm:self-center ${st.tone}`}
                      >
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-slate-500">Burime të Dokumentuara</div>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                {selectedCandidate.documentedSources.map((src) => (
                  <li key={src} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 bg-[#009AE4] shrink-0" aria-hidden="true" />
                    <span>{src}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1.5 text-xs text-slate-700">
              <div className="font-mono font-bold text-[#2F384B]">
                D07 · E Drejta e Përgjigjes &amp; Prezumimi i Pafajësisë
              </div>
              <p>{selectedCandidate.d07RightOfReplyStatus}</p>
              <p className="text-slate-500">
                Standarde identike dokumentare zbatohen për të gjithë individët (Seksioni 14). Për
                korrigjime ose depozitim dokumentesh:{' '}
                <a
                  href="mailto:redaksia@media.novaric.al"
                  className="font-mono font-semibold text-[#009AE4] hover:underline"
                >
                  redaksia@media.novaric.al
                </a>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 2: WHITE PAPER TEXT PREVIEW                                 */}
      {/* ================================================================= */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 bg-[#1E2533]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs font-bold text-[#009AE4]">{previewDoc.code}</div>
                <h3 className="mt-0.5 text-lg font-bold text-[#2F384B]">
                  {renderWithSuperscript(previewDoc.title)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Mbyll parapamjen"
                className="p-2 rounded-lg text-slate-500 hover:text-[#2F384B] hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto bg-[#F8FAFC] flex-1">
              <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-[#2F384B] leading-relaxed">
                {previewDoc.downloadContent}
              </pre>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3 bg-white">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-[#2F384B] hover:bg-slate-50 transition-colors"
              >
                Mbyll
              </button>
              <button
                type="button"
                onClick={() => handleDownloadDocument(previewDoc)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2F384B] text-white text-xs font-semibold hover:bg-[#1E2533] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Shkarko (.md)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ParagonLayerBDHubNav onNavigatePage={onNavigatePage} />
    </div>
  );
};

export default ParagonShkoder2027Page;
