import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Search } from 'lucide-react';
import { LAYER_B_DIMENSIONS } from '../data/paragonLayerBDimensions';
import {
  LITERATURE_VALIDITY_LABELS,
  LiteratureConstructId,
  LiteratureValidity,
  LiteratureWork,
  PARAGON_LITERATURE_WORKS,
} from '../data/paragonLiteratureData';
import { LayerBDBadge, LayerBDSection, ParagonLayerBDShell } from './ParagonLayerBDShell';
import { ChevronDownIcon } from './icons';

interface ParagonLiteraturePageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

const CONSTRUCT_FIT: Record<
  LiteratureConstructId,
  { fitSq: string; fitEn: string }
> = {
  B01: { fitSq: 'Përputhje e pjesshme', fitEn: 'Partial fit' },
  B02: {
    fitSq: 'Përputhje e pjesshme; kërkon evidencë të pavarur dokumentare auditimi',
    fitEn: 'Partial fit; requires independent documentary audit evidence',
  },
  B03: { fitSq: 'Përputhje e pjesshme; kufi joklinik', fitEn: 'Partial fit; non-clinical boundary' },
  B04: {
    fitSq: 'Përputhje e pjesshme deri e afërt; Great Eight (Bartram 2005) përputhje e afërt',
    fitEn: 'Partial to close fit; Great Eight (Bartram 2005) close match',
  },
  B05: { fitSq: 'Përputhje e pjesshme', fitEn: 'Partial fit' },
  B06: {
    fitSq: 'Hendeku më i madh — nuk u gjet instrument i mjaftueshëm i vlefshëm lidershipi',
    fitEn: 'Biggest gap — no adequate validated leadership instrument found',
  },
  B07: { fitSq: 'Përputhje e pjesshme', fitEn: 'Partial fit' },
  B08: { fitSq: 'Nuk ka instrument lideri', fitEn: 'No leader instrument' },
};

const VALIDITY_ORDER: LiteratureValidity[] = [
  'content',
  'convergent',
  'discriminant',
  'criterion',
  'predictive',
  'institutional',
];

type SortKey = 'year-desc' | 'year-asc' | 'author' | 'title' | 'construct';

function formatAuthors(authors: string[]): string {
  if (authors.length === 0) return '';
  if (authors.length === 1) return authors[0];
  if (authors.length === 2) return `${authors[0]} & ${authors[1]}`;
  return `${authors.slice(0, -1).join(', ')}, & ${authors[authors.length - 1]}`;
}

function formatCitation(work: LiteratureWork): string {
  const authors = formatAuthors(work.authors);
  const year = work.year ?? 'n.d.';
  const locus = [work.journal, work.volume && work.issue ? `${work.volume}(${work.issue})` : work.volume, work.page]
    .filter(Boolean)
    .join(', ');
  const link = work.doi ? `https://doi.org/${work.doi}` : work.url;
  const title = /[.!?]$/.test(work.title) ? work.title : `${work.title}.`;
  return [authors && `${authors} (${year}).`, title, locus && `${locus}.`, link]
    .filter(Boolean)
    .join(' ');
}

function workHref(work: LiteratureWork): string | null {
  if (work.doi) return `https://doi.org/${work.doi}`;
  return work.url ?? null;
}

const LiteratureCard: React.FC<{
  work: LiteratureWork;
  lang: 'sq' | 'en';
  pick: (sq: string, en: string) => string;
}> = ({ work, lang, pick }) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const href = workHref(work);

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(formatCitation(work));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="bg-[#F8FAFC] dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="w-full text-left p-4 flex justify-between items-start gap-4 hover:bg-slate-100 dark:hover:bg-slate-800/50"
        aria-expanded={open}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {work.constructs.join(' · ')} · {work.year ?? 'n.d.'}
          </p>
          <h3 className="font-bold text-sm sm:text-base text-[#2F384B] dark:text-white mt-1 leading-snug">
            {work.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            {formatAuthors(work.authors)}
            {work.journal ? ` · ${work.journal}` : ''}
          </p>
        </div>
        <ChevronDownIcon
          className={`w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400 transition-transform mt-1 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-slate-200 dark:border-slate-700">
          <div className="flex flex-wrap gap-1.5 pt-3">
            {work.validity.map((item) => (
              <LayerBDBadge key={item} tone="slate">
                {lang === 'sq' ? LITERATURE_VALIDITY_LABELS[item].sq : LITERATURE_VALIDITY_LABELS[item].en}
              </LayerBDBadge>
            ))}
            <LayerBDBadge tone={work.verified ? 'navy' : 'amber'}>
              {work.verification === 'crossref'
                ? pick('DOI e verifikuar në Crossref', 'DOI verified on Crossref')
                : work.verification === 'official-url'
                  ? pick('URL zyrtare e verifikuar', 'Official URL verified')
                  : pick('Citim ekzistues pa DOI të zgjidhur', 'Existing citation without a resolved DOI')}
            </LayerBDBadge>
            {work.existing && (
              <LayerBDBadge tone="slate">{pick('Citim ekzistues i ruajtur', 'Preserved existing citation')}</LayerBDBadge>
            )}
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {pick(work.noteSq, work.noteEn)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{formatCitation(work)}</p>
          <div className="flex flex-wrap gap-2 paragon-layer-bd-no-print">
            <button
              type="button"
              onClick={copyCitation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#2F384B] text-xs font-semibold text-[#2F384B] dark:text-slate-100 dark:border-slate-400 hover:bg-[#2F384B] hover:text-white"
            >
              {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
              {copied ? pick('U kopjua', 'Copied') : pick('Kopjo citimin', 'Copy citation')}
            </button>
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#009AE4] text-xs font-semibold text-[#009AE4] hover:bg-[#009AE4]/10"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                {work.doi ? `DOI ${work.doi}` : pick('Hap burimin', 'Open source')}
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export const ParagonLiteraturePage: React.FC<ParagonLiteraturePageProps> = ({
  onBack,
  onNavigatePage,
}) => {
  const [query, setQuery] = useState('');
  const [construct, setConstruct] = useState<LiteratureConstructId | 'all'>('all');
  const [validity, setValidity] = useState<LiteratureValidity | 'all'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('construct');

  return (
    <ParagonLayerBDShell pageKey="paragonLiterature" onBack={onBack} onNavigatePage={onNavigatePage}>
      {(lang, pick) => {
        const filtered = PARAGON_LITERATURE_WORKS.filter((work) => {
          if (construct !== 'all' && !work.constructs.includes(construct)) return false;
          if (validity !== 'all' && !work.validity.includes(validity)) return false;
          const q = query.trim().toLowerCase();
          if (!q) return true;
          const haystack = [
            work.title,
            work.journal,
            work.doi ?? '',
            work.authors.join(' '),
            work.noteSq,
            work.noteEn,
            work.constructs.join(' '),
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(q);
        }).sort((a, b) => {
          if (sortKey === 'year-desc') return (b.year ?? 0) - (a.year ?? 0);
          if (sortKey === 'year-asc') return (a.year ?? 0) - (b.year ?? 0);
          if (sortKey === 'author') return (a.authors[0] ?? '').localeCompare(b.authors[0] ?? '', 'en');
          if (sortKey === 'title') return a.title.localeCompare(b.title, 'en');
          return a.constructs[0].localeCompare(b.constructs[0]) || (b.year ?? 0) - (a.year ?? 0);
        });

        const verifiedCount = PARAGON_LITERATURE_WORKS.filter((work) => work.verified).length;
        const doiCount = PARAGON_LITERATURE_WORKS.filter((work) => Boolean(work.doi)).length;
        const existingCount = PARAGON_LITERATURE_WORKS.filter((work) => work.existing).length;

        return (
          <>
            <LayerBDSection
              id="literature-kpis"
              titleSq="Biblioteka e gjallë e vlefshmërisë B01–B08"
              titleEn="Living construct-validity library B01–B08"
            >
              <p className="text-sm leading-relaxed">
                {pick(
                  'Kjo faqe rindërtohet si bibliografi akademike e zgjeruar, me të njëjtën logjikë kartash të hapshme, shënimesh editoriale dhe renditjeje si Bibliografia Themelore e Zgjeruar e Jurisprudencës, e përshtatur për konstrukte B01–B08. Çdo DOI e re është verifikuar live në Crossref. Asnjë instrument nuk administrohet në Fazat VII–IX.',
                  'This page is rebuilt as an expanded academic bibliography, using the same expandable-card, editorial-note and ranking logic as the Extended Foundational Jurisprudence Bibliography, adapted for constructs B01–B08. Every new DOI was verified live on Crossref. No instrument is administered in Phases VII–IX.'
                )}
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { label: pick('Punime', 'Works'), value: PARAGON_LITERATURE_WORKS.length },
                  { label: pick('Të verifikuara', 'Verified'), value: verifiedCount },
                  { label: pick('DOI', 'DOIs'), value: doiCount },
                  { label: pick('Citimet ekzistuese', 'Existing citations'), value: existingCount },
                ].map((item) => (
                  <div key={item.label} className="border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 p-4">
                    <p className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.label}</p>
                    <p className="text-2xl font-bold text-[#2F384B] dark:text-white mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                {LAYER_B_DIMENSIONS.map((dimension) => {
                  const count = PARAGON_LITERATURE_WORKS.filter((work) => work.constructs.includes(dimension.id)).length;
                  return (
                    <button
                      key={dimension.id}
                      type="button"
                      onClick={() => setConstruct(dimension.id)}
                      className="border border-slate-200 dark:border-slate-700 p-2 text-left hover:border-[#2F384B]"
                    >
                      <p className="font-mono text-xs font-bold text-[#2F384B] dark:text-white">{dimension.id}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                        {lang === 'sq' ? dimension.titleSq : dimension.titleEn}
                      </p>
                      <p className="text-sm font-semibold mt-1">{count}</p>
                    </button>
                  );
                })}
              </div>
            </LayerBDSection>

            <LayerBDSection
              id="literature-norms"
              titleSq="Zbulimi 0/8 i normave për kryetarët e bashkive (ADV-02)"
              titleEn="0/8 Mayoral Norms Disclosure (ADV-02)"
            >
              <p className="text-sm leading-relaxed">
                {pick(
                  'Asnjë dimension i B01–B08 nuk mund të marrë sot një vlerë reference të mbrojtshme. Normat ekzistuese vijnë nga punonjës, menaxherë, studentë ose popullata të përgjithshme (kryesisht SHBA/të përziera). Ekzistojnë vetëm mostra të vogla përshkruese mbi kryetarët e bashkive: 57 kryetarë bullgarë në TEIQue-SF; 61 kryetarë polakë në MLQ; 306 kryetarë italianë te Carreri 2021 si mostër kërkimore; anketimi i kryetarëve shqiptarë Merkaj, Lucchetti & Fiorillo 2020, DOI 10.1111/jors.12482; shpërndarjet suedeze të rekrutimit mashkullor Dal Bó et al. 2017, DOI 10.1093/qje/qjx016 — vetëm përshkruese, kurrë të transferueshme si norma shqiptare.',
                  'No dimension of B01–B08 can receive a defensible benchmark value today. Existing norms come from employees, managers, students, or general populations (mostly US/mixed). Only small descriptive samples exist on mayors: 57 Bulgarian mayors on TEIQue-SF; 61 Polish mayors on MLQ; 306 Italian mayors in Carreri 2021 as a research sample; Albanian mayors survey Merkaj, Lucchetti & Fiorillo 2020, DOI 10.1111/jors.12482; Swedish male enlistment distributions Dal Bó et al. 2017, DOI 10.1093/qje/qjx016 — descriptive only, never transferable as Albanian norms.'
                )}
              </p>
              <p className="text-xs text-slate-500">
                {pick(
                  'Burimi metodologjik: P7-04 dhe crosswalk-u i 12 Dhjetorit 2026. Bibliografia e zgjeruar ruan të gjitha citimet ekzistuese dhe shton vetëm punime me metadata të verifikuara live.',
                  'Methodological source: P7-04 and the 12 December 2026 crosswalk. The expanded bibliography keeps every existing citation and adds only works with live-verified metadata.'
                )}
              </p>
            </LayerBDSection>

            <LayerBDSection
              id="literature-constructs"
              titleSq="Konstrukti dhe përputhja sipas dimensionit B01–B08"
              titleEn="Per-dimension construct and fit B01–B08"
            >
              <div className="space-y-3">
                {LAYER_B_DIMENSIONS.map((dimension) => (
                  <div key={dimension.id} className="border border-slate-200 dark:border-slate-700 p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-bold text-[#2F384B] dark:text-white">
                        <span className="font-mono mr-2">{dimension.id}</span>
                        {lang === 'sq' ? dimension.titleSq : dimension.titleEn}
                      </h3>
                      <LayerBDBadge>{pick(CONSTRUCT_FIT[dimension.id].fitSq, CONSTRUCT_FIT[dimension.id].fitEn)}</LayerBDBadge>
                    </div>
                    <p className="text-sm leading-relaxed mt-2">{lang === 'sq' ? dimension.requirementSq : dimension.requirementEn}</p>
                  </div>
                ))}
              </div>
            </LayerBDSection>

            <LayerBDSection
              id="literature-explorer"
              titleSq="Eksploruesi i literaturës akademike"
              titleEn="Academic literature explorer"
            >
              <div className="paragon-layer-bd-no-print space-y-3">
                <label className="block">
                  <span className="sr-only">{pick('Kërko në bibliografi', 'Search the bibliography')}</span>
                  <span className="relative block">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={pick('Kërko autor, titull, DOI, konstrukt…', 'Search author, title, DOI, construct…')}
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm"
                    />
                  </span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setConstruct('all')}
                    className={`px-2.5 py-1 text-xs font-semibold border ${construct === 'all' ? 'bg-[#2F384B] text-white border-[#2F384B]' : 'border-slate-300 text-[#2F384B] dark:text-slate-100'}`}
                  >
                    {pick('Të gjitha', 'All')}
                  </button>
                  {LAYER_B_DIMENSIONS.map((dimension) => (
                    <button
                      key={dimension.id}
                      type="button"
                      onClick={() => setConstruct(dimension.id)}
                      className={`px-2.5 py-1 text-xs font-semibold border ${construct === dimension.id ? 'bg-[#2F384B] text-white border-[#2F384B]' : 'border-slate-300 text-[#2F384B] dark:text-slate-100'}`}
                    >
                      {dimension.id}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setValidity('all')}
                    className={`px-2.5 py-1 text-xs font-semibold border ${validity === 'all' ? 'bg-[#009AE4] text-white border-[#009AE4]' : 'border-slate-300 text-[#2F384B] dark:text-slate-100'}`}
                  >
                    {pick('Çdo vlefshmëri', 'Any validity')}
                  </button>
                  {VALIDITY_ORDER.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setValidity(item)}
                      className={`px-2.5 py-1 text-xs font-semibold border ${validity === item ? 'bg-[#009AE4] text-white border-[#009AE4]' : 'border-slate-300 text-[#2F384B] dark:text-slate-100'}`}
                    >
                      {lang === 'sq' ? LITERATURE_VALIDITY_LABELS[item].sq : LITERATURE_VALIDITY_LABELS[item].en}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-xs">
                  <span className="font-semibold">{pick('Rendit', 'Sort')}</span>
                  <select
                    value={sortKey}
                    onChange={(event) => setSortKey(event.target.value as SortKey)}
                    className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1"
                  >
                    <option value="construct">{pick('Sipas konstruktit', 'By construct')}</option>
                    <option value="year-desc">{pick('Viti, më të rejat', 'Year, newest')}</option>
                    <option value="year-asc">{pick('Viti, më të vjetrat', 'Year, oldest')}</option>
                    <option value="author">{pick('Autori A–Z', 'Author A–Z')}</option>
                    <option value="title">{pick('Titulli A–Z', 'Title A–Z')}</option>
                  </select>
                  <span className="text-slate-500">
                    {filtered.length} / {PARAGON_LITERATURE_WORKS.length}
                  </span>
                </label>
              </div>

              <div className="space-y-3">
                {filtered.map((work) => (
                  <LiteratureCard key={work.id} work={work} lang={lang} pick={pick} />
                ))}
                {filtered.length === 0 && (
                  <p className="text-sm text-slate-500">{pick('Nuk u gjet asnjë punim me këta filtra.', 'No works match these filters.')}</p>
                )}
              </div>
            </LayerBDSection>

            <LayerBDSection
              id="literature-discriminant"
              titleSq="Vlefshmëria diskriminuese (vetëm konceptuale)"
              titleEn="Discriminant validity (conceptual only)"
            >
              <p className="text-sm leading-relaxed">
                {pick(
                  'Ndarja ndërmjet B01–B08 dhe ndërmjet Shtresës B dhe Shtresës D është konceptuale. Vlefshmëria empirike diskriminuese nëpër B01–B08 është e papërcaktueshme nga studimet në disk.',
                  'Separation across B01–B08 and between Layer B and Layer D is conceptual. Empirical discriminant validity across B01–B08 is Not determinable from on-disk studies.'
                )}
              </p>
            </LayerBDSection>

            <LayerBDSection
              id="literature-fallacy"
              titleSq="Mbrojtja ndaj gabimit ekologjik (ADV-01)"
              titleEn="Ecological-fallacy guard (ADV-01)"
            >
              <p className="text-sm leading-relaxed">
                {pick(
                  'Deficitet e Habitatit përshkruajnë territorin dhe institucionet, KURRË tiparet individuale. Drejtimi i lejuar: H → kërkesë roli B. Drejtimi i ndaluar: H → vlerësim individual.',
                  'Habitat deficits describe territory and institutions, NEVER individual traits. Permitted direction: H → B role requirement. Forbidden direction: H → individual assessment.'
                )}
              </p>
            </LayerBDSection>

            <LayerBDSection
              id="literature-nonclinical"
              titleSq="Kufiri joklinik / jodiagnostik (veçanërisht B03)"
              titleEn="Non-clinical / non-diagnostic boundary (especially B03)"
            >
              <p className="text-sm leading-relaxed">
                {pick(
                  'Çdo gjë që prek pjekurinë psikologjike mbetet në nivel grupi, me pëlqim, miratim etik dhe zero inferencë klinike ose patologjie personaliteti. Asnjë instrument nuk administrohet në Fazat VII–IX.',
                  'Anything touching psychological maturity stays at group level, with consent, ethics approval, and zero clinical or personality-pathology inference. No instrument is administered in Phases VII–IX.'
                )}
              </p>
            </LayerBDSection>
          </>
        );
      }}
    </ParagonLayerBDShell>
  );
};

export default ParagonLiteraturePage;
