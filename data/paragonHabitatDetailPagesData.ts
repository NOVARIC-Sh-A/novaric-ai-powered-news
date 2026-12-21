// NOVARIC® PARAGON® Shkodër 2027 — H02–H10 Detail Pages Frozen Data (v1.0, 20 December 2026)
// PREVIEW ONLY — NOT PUBLISHED.
// Model C: binary qualitative recognition and plain evidence-coverage inventory ledger.
// Zero composite scores, zero weights, zero rankings, zero coverage percentages, zero gauges.

export type HabitatDetailCode = 'H02' | 'H03' | 'H04' | 'H05' | 'H06' | 'H07' | 'H08' | 'H09' | 'H10';
export type AllHabitatDomainCode = 'H01' | HabitatDetailCode;

export interface HabitatDetailIndicator {
  id: string;
  code: string;
  indicatorSq: string;
  indicatorEn: string;
  valueSq: string;
  valueEn?: string;
  scopeYearSq: string;
  scopeYearEn: string;
  sourceDateSq: string;
  sourceDateEn?: string;
  gradeSq: string;
  gradeEn?: string;
  provenanceSq: string;
  provenanceEn?: string;
  verdictSq: string;
  verdictEn?: string;
}

export interface HabitatDetailCrossRef {
  id: string;
  textSq: string;
  textEn: string;
  targetPage: `paragon${AllHabitatDomainCode}`;
  targetUrl: string;
  targetLabelSq: string;
  targetLabelEn: string;
}

export interface HabitatDetailNote {
  id: string;
  textSq: string;
  textEn: string;
}

export interface HabitatDetailGap {
  id: string;
  code?: string;
  labelSq: string;
  labelEn: string;
}

export interface HabitatDetailLedger {
  hasPerItemCounts: boolean;
  totalItems?: number;
  vq?: number;
  nic?: number;
  ie?: number;
  gi?: number;
  summarySq: string;
  summaryEn: string;
  noCountsNoticeSq?: string;
  noCountsNoticeEn?: string;
  comparatorDomainSq: string;
  comparatorDomainEn: string;
  comparatorContextSq?: string;
  comparatorContextEn?: string;
}

export interface HabitatDetailDomainData {
  code: HabitatDetailCode;
  pageKey: `paragon${HabitatDetailCode}`;
  titleSq: string;
  titleEn: string;
  recognitionStatus: 'partially_achieved' | 'not_yet_determined';
  recognitionBadgeSq: string;
  recognitionBadgeEn: string;
  recognitionApprovalSq?: string;
  recognitionApprovalEn?: string;
  ledger: HabitatDetailLedger;
  indicatorsHeadingNoteSq?: string;
  indicatorsHeadingNoteEn?: string;
  indicators: HabitatDetailIndicator[];
  notes: HabitatDetailNote[];
  crossReferences: HabitatDetailCrossRef[];
  gaps: HabitatDetailGap[];
  gapsFootnoteSq?: string;
  gapsFootnoteEn?: string;
}

export const HABITAT_DETAIL_STATUS_BANNER = {
  sq: 'Kërkim i brendshëm — regjistër i ngrirë v1.0 më 20 dhjetor 2026. Pa pikë të përbërë. Nuk është publikuar.',
  en: 'Internal research — register frozen v1.0 on 20 December 2026. No composite score. Not published.',
} as const;

export const HABITAT_DETAIL_VERSION_BADGE = {
  sq: 'Regjistër i ngrirë v1.0.',
  en: 'Register frozen v1.0.',
} as const;

export const HABITAT_DETAIL_SCOPE_NOTE = {
  sq: 'Shtrirjet territoriale (Censi 18.09.2023 — nuk ndërkëmbehen kurrë): njësia administrative e qytetit 61,633 · Bashkia Shkodër 102,434 · Qarku Shkodër 154,479. Vlerat për Qarkun, NUTS2 AL01, nivelin kombëtar dhe GHSL mbeten të etiketuara «vetëm kontekst».',
  en: 'Territorial scopes (Census 18.09.2023 — never interchanged): city administrative unit 61,633 · Bashkia Shkodër 102,434 · Qarku Shkodër 154,479. Qark, NUTS2 AL01, national and GHSL values stay labelled "context only".',
} as const;

export const HABITAT_DETAIL_METHODOLOGY_FOOTNOTE = {
  sq: 'Regjistër i ngrirë v1.0. Modeli C: njohje cilësore binare dhe regjistër i mbulimit të provave; pa pikë të përbërë, pa pesha, pa renditje. Numërimet janë inventar, jo pikë. Mungesa e të dhënave shënohet N/A — e pavlerësueshme, kurrë zero.',
  en: 'Register frozen v1.0. Model C: binary qualitative recognition and evidence-coverage ledger; no composite score, no weights, no ranking. Counts are an inventory, not a score. Missing data is shown as N/A — e pavlerësueshme, never zero.',
} as const;

export const HABITAT_LEDGER_LEGEND = [
  {
    code: 'VQ',
    sq: 'E verifikuar me kusht',
    en: 'Verified with qualification',
  },
  {
    code: 'NIC',
    sq: 'E pakorroboruar në mënyrë të pavarur',
    en: 'Not independently corroborated',
  },
  {
    code: 'IE',
    sq: 'Prova të pamjaftueshme',
    en: 'Insufficient evidence',
  },
  {
    code: 'GI',
    sq: 'Gjeografikisht e papajtueshme',
    en: 'Geographically incompatible',
  },
] as const;

export const HABITAT_DOMAIN_SWITCHER: ReadonlyArray<{
  code: AllHabitatDomainCode;
  pageKey: `paragon${AllHabitatDomainCode}`;
  url: string;
  shortSq: string;
  shortEn: string;
}> = [
  { code: 'H01', pageKey: 'paragonH01', url: '/?page=paragonH01', shortSq: 'Demografia', shortEn: 'Demographics' },
  { code: 'H02', pageKey: 'paragonH02', url: '/?page=paragonH02', shortSq: 'Punësim & të ardhura', shortEn: 'Employment & income' },
  { code: 'H03', pageKey: 'paragonH03', url: '/?page=paragonH03', shortSq: 'Arsimi & kapitali njerëzor', shortEn: 'Education & human capital' },
  { code: 'H04', pageKey: 'paragonH04', url: '/?page=paragonH04', shortSq: 'Standardi i jetesës', shortEn: 'Living standards' },
  { code: 'H05', pageKey: 'paragonH05', url: '/?page=paragonH05', shortSq: 'Kapitali kulturor', shortEn: 'Cultural capital' },
  { code: 'H06', pageKey: 'paragonH06', url: '/?page=paragonH06', shortSq: 'Qeverisja institucionale', shortEn: 'Institutional governance' },
  { code: 'H07', pageKey: 'paragonH07', url: '/?page=paragonH07', shortSq: 'Infrastruktura & mjedisi', shortEn: 'Infrastructure & environment' },
  { code: 'H08', pageKey: 'paragonH08', url: '/?page=paragonH08', shortSq: 'Kapaciteti fiskal', shortEn: 'Fiscal capacity' },
  { code: 'H09', pageKey: 'paragonH09', url: '/?page=paragonH09', shortSq: 'Mjedisi qytetar & etik', shortEn: 'Civic & ethical environment' },
  { code: 'H10', pageKey: 'paragonH10', url: '/?page=paragonH10', shortSq: 'Potenciali strategjik', shortEn: 'Strategic potential' },
];

const UNDECIDED_BADGE_SQ = 'ENDE E PAVENDOSUR (Regjistër i ngrirë v1.0)';
const UNDECIDED_BADGE_EN = 'NOT YET DETERMINED (Regjistër i ngrirë v1.0)';

export const HABITAT_DETAIL_PAGES: Record<HabitatDetailCode, HabitatDetailDomainData> = {
  // =========================================================================
  // H02
  // =========================================================================
  H02: {
    code: 'H02',
    pageKey: 'paragonH02',
    titleSq: 'Punësim dhe të ardhura',
    titleEn: 'Employment and income',
    recognitionStatus: 'partially_achieved',
    recognitionBadgeSq: 'PJESËRISHT E ARRITUR',
    recognitionBadgeEn: 'PARTIALLY ACHIEVED',
    recognitionApprovalSq: 'Miratuar 20.12.2026, 08:04 Tiranë.',
    recognitionApprovalEn: 'Approved 20.12.2026, 08:04 Tirana.',
    ledger: {
      hasPerItemCounts: false,
      summarySq:
        '7 grupe origjinale treguesish (H02-a … H02-g); 6 në gjurmën e brendshme të auditimit + FN-H02-1 (H02-e, respektimi i pagave, vetëm shënim fundfaqeje, E5 / Nota C, e pakorroboruar në mënyrë të pavarur).',
      summaryEn:
        '7 original indicator groups (H02-a … H02-g); 6 in the internal audit trail + FN-H02-1 (H02-e, wage compliance, footnote only, E5 / Grade C, not independently corroborated).',
      noCountsNoticeSq: 'Pa numërime verdiktesh për zë',
      noCountsNoticeEn: 'No per-item verdict counts recorded',
      comparatorDomainSq: 'Krahasuesit: asnjë i regjistruar — N/A — e pavlerësueshme',
      comparatorDomainEn: 'Comparators: none recorded — N/A — not assessable',
    },
    indicators: [
      {
        id: 'h02-a',
        code: 'H02-a',
        indicatorSq: 'Papunësia',
        indicatorEn: 'Unemployment',
        valueSq: '6.4%',
        scopeYearSq: 'Qarku Shkodër, 2024 (kusht: qark, jo bashki — vetëm kontekst)',
        scopeYearEn: 'Qarku Shkodër, 2024 (qualification: county, not municipality — context only)',
        sourceDateSq: 'INSTAT, Anketa e Forcave të Punës 2024, Tab. 3.8 (Tregu i Punës 2024)',
        sourceDateEn: 'INSTAT, Labour Force Survey 2024, Tab. 3.8 (Labour Market 2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'E verifikuar me kusht',
        verdictEn: 'Verified with qualification',
      },
      {
        id: 'h02-municipal-emp',
        code: 'H02',
        indicatorSq: 'Niveli i punësimit në bashki',
        indicatorEn: 'Municipal employment level',
        valueSq: 'N/A — e pavlerësueshme',
        valueEn: 'N/A — not assessable',
        scopeYearSq: 'Bashkia Shkodër',
        scopeYearEn: 'Bashkia Shkodër',
        sourceDateSq: '—',
        gradeSq: '—',
        provenanceSq: '—',
        verdictSq: '—',
      },
      {
        id: 'h02-informal',
        code: 'H02',
        indicatorSq: 'Ekonomia informale',
        indicatorEn: 'Informal economy',
        valueSq: 'N/A — e pavlerësueshme për Shkodrën (shifra kombëtare vetëm si kontekst i etiketuar)',
        valueEn: 'N/A — not assessable for Shkodër (national figures as labelled context only)',
        scopeYearSq: '—',
        scopeYearEn: '—',
        sourceDateSq: '—',
        gradeSq: '—',
        provenanceSq: '—',
        verdictSq: '—',
      },
    ],
    notes: [
      {
        id: 'h02-fn-1',
        textSq:
          'FN-H02-1 — respektimi i pagave: e pakorroboruar në mënyrë të pavarur; vetëm shënim fundfaqeje (Prejardhja E5, kontekst jo-pikëzues / Nota C); nuk shfaqet asnjë përqindje për të.',
        textEn:
          'FN-H02-1 — wage compliance: not independently corroborated; footnote only (Provenance E5, non-scoring context / Grade C); no percentage is displayed for it.',
      },
    ],
    crossReferences: [
      {
        id: 'h02-xref-h08',
        textSq: 'Masat financiare të lidhura më parë me H02 ndodhen tani në H08 (kalimi X1–X6). Nuk shfaqen në faqen H02.',
        textEn: 'Finance measures formerly linked to H02 now sit in H08 (crosswalk X1–X6). They are not shown on the H02 page.',
        targetPage: 'paragonH08',
        targetUrl: '/?page=paragonH08',
        targetLabelSq: 'Hap faqen H08',
        targetLabelEn: 'Open H08 page',
      },
    ],
    gaps: [
      {
        id: 'h02-gap-1',
        labelSq: 'Niveli i punësimit në Bashkinë Shkodër',
        labelEn: 'Municipal employment level in Bashkia Shkodër',
      },
      {
        id: 'h02-gap-2',
        labelSq: 'Ekonomia informale për Shkodrën (shifrat kombëtare mbeten vetëm kontekst i etiketuar)',
        labelEn: 'Informal economy for Shkodër (national figures remain labelled context only)',
      },
      {
        id: 'h02-gap-3',
        code: 'FN-H02-1',
        labelSq: 'Respektimi i pagave (e pakorroboruar në mënyrë të pavarur; pa përqindje)',
        labelEn: 'Wage compliance (not independently corroborated; no percentage reported)',
      },
    ],
  },

  // =========================================================================
  // H03
  // =========================================================================
  H03: {
    code: 'H03',
    pageKey: 'paragonH03',
    titleSq: 'Arsimi, aftësitë dhe kapitali njerëzor',
    titleEn: 'Education, skills and human capital',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 20,
      vq: 9,
      nic: 6,
      ie: 5,
      gi: 0,
      summarySq: '20 zëra në regjistrin forenzik: VQ 9 · NIC 6 · IE 5 · GI 0.',
      summaryEn: '20 items in the forensic register: VQ 9 · NIC 6 · IE 5 · GI 0.',
      comparatorDomainSq: 'Krahasuesit në nivel fushe: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Domain-level comparators: N/A — not assessable',
      comparatorContextSq:
        'Kontekst në nivel zëri vetëm për H03-10: universitete të tjera shqiptare në të njëjtën tabelë — Durrës 1,660; Elbasan 1,225; Vlorë 873; Korçë 618.',
      comparatorContextEn:
        'Item-level context for H03-10 only: other Albanian universities in the same table — Durrës 1,660; Elbasan 1,225; Vlorë 873; Korçë 618.',
    },
    indicators: [
      {
        id: 'h03-02',
        code: 'H03-02',
        indicatorSq: 'Pjesa me arsim të lartë (15+)',
        indicatorEn: 'Tertiary share (15+)',
        valueSq: '15,821 persona; 18.33% e 86,309',
        valueEn: '15,821 persons; 18.33% of 86,309',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023 — Qarqe/Bashki: SHKODRA, Tab. 2.10, f. 93 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h03-03',
        code: 'H03-03',
        indicatorSq: 'GeoData Hub «Universitar»',
        indicatorEn: 'GeoData Hub "Universitar" / tertiary',
        valueSq: '18.9666…% (15,821 / 83,415)',
        scopeYearSq: 'Bashkia Shkodër, 2023',
        scopeYearEn: 'Bashkia Shkodër, 2023',
        sourceDateSq: 'INSTAT GeoData Hub',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h03-04',
        code: 'H03-04',
        indicatorSq: 'Shkrim-leximi 10+',
        indicatorEn: 'Literacy 10+',
        valueSq: '89,535 dinë shkrim e lexim; 2,416 analfabetë (nga 91,951)',
        valueEn: '89,535 literate; 2,416 illiterate (of 91,951)',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023, Tab. 2.11, f. 94 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h03-06',
        code: 'H03-06',
        indicatorSq: 'Ndjekja e çerdhes dhe kopshtit 0–6',
        indicatorEn: 'Nursery and kindergarten attendance (0–6)',
        valueSq: '1,405 çerdhe; 2,115 kopsht; 3,653 nuk ndjekin (nga 7,173)',
        valueEn: '1,405 nursery; 2,115 kindergarten; 3,653 not attending (of 7,173)',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023, Tab. 2.12, f. 95–96 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h03-10',
        code: 'H03-10',
        indicatorSq: 'Regjistrimet në Universitetin e Shkodrës',
        indicatorEn: 'University of Shkodër registrations',
        valueSq: '988 (cikli i parë, 2023–24)',
        valueEn: '988 (first cycle, 2023–24)',
        scopeYearSq: 'Institucioni',
        scopeYearEn: 'Institution',
        sourceDateSq: 'QSHA, Raport mbi regjistrimet në ciklin e parë 2023–2024 (dhjetor 2024)',
        sourceDateEn: 'QSHA, Report on first-cycle registrations 2023–2024 (December 2024)',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'NIC',
      },
    ],
    notes: [
      {
        id: 'h03-d1a',
        textSq:
          'D1-A — H03-02 dhe H03-03 mbahen të dyja, secila e etiketuar me emëruesin e saj (86,309 kundrejt 83,415).',
        textEn:
          'D1-A — H03-02 and H03-03 are both kept, each labelled with its denominator (86,309 vs 83,415).',
      },
    ],
    crossReferences: [],
    gaps: [
      {
        id: 'h03-16',
        code: 'H03-16',
        labelSq: 'NEET / braktisja e hershme / AFP (VET) / PISA për Shkodrën',
        labelEn: 'NEET / early leavers / VET / PISA for Shkodër',
      },
      {
        id: 'h03-17',
        code: 'H03-17',
        labelSq: 'Punësueshmëria e të diplomuarve',
        labelEn: 'Graduate employability',
      },
      {
        id: 'h03-18',
        code: 'H03-18',
        labelSq: 'Mospërputhja e aftësive në tregun e punës',
        labelEn: 'Skills mismatch',
      },
      {
        id: 'h03-19',
        code: 'H03-19',
        labelSq: 'Disponueshmëria e mësuesve',
        labelEn: 'Teacher availability',
      },
      {
        id: 'h03-20',
        code: 'H03-20',
        labelSq: 'Kërkimi shkencor dhe inovacioni',
        labelEn: 'Research and innovation',
      },
    ],
    gapsFootnoteSq: 'Treguesit kombëtarë zëvendësues të arsimit mbeten vetëm kontekst, jo vlera për Shkodrën.',
    gapsFootnoteEn: 'National education proxies are context only, not Shkodër values.',
  },

  // =========================================================================
  // H04
  // =========================================================================
  H04: {
    code: 'H04',
    pageKey: 'paragonH04',
    titleSq: 'Standardi i jetesës dhe struktura shoqërore',
    titleEn: 'Living standards and social structure',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 24,
      vq: 9,
      nic: 3,
      ie: 10,
      gi: 2,
      summarySq: '24 zëra në regjistrin forenzik: VQ 9 · NIC 3 · IE 10 · GI 2.',
      summaryEn: '24 items in the forensic register: VQ 9 · NIC 3 · IE 10 · GI 2.',
      comparatorDomainSq: 'Krahasuesit në nivel fushe: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Domain-level comparators: N/A — not assessable',
      comparatorContextSq:
        'Kontekst në nivel zëri vetëm për H04-09: vlerat e qarqeve në të njëjtën figurë të ABF-së — Shqipëria 93,042; Tirana 108,588; Lezhë 84,542; Kukës 75,048.',
      comparatorContextEn:
        'Item-level context for H04-09 only: county values in the same HBS figure — Albania 93,042; Tirana 108,588; Lezhë 84,542; Kukës 75,048.',
    },
    indicators: [
      {
        id: 'h04-01',
        code: 'H04-01',
        indicatorSq: 'Ujësjellës brenda banesës',
        indicatorEn: 'Piped water inside dwelling',
        valueSq: '20,225 nga 31,639 banesa të banuara (63.92%)',
        valueEn: '20,225 of 31,639 inhabited dwellings (63.92%)',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023 — SHKODRA, Tab. 2.21, f. 105–106 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h04-03',
        code: 'H04-03',
        indicatorSq: 'Banesa të zakonshme të pabanuara',
        indicatorEn: 'Non-occupied conventional dwellings',
        valueSq: '14,632 nga 46,230 (31.65%)',
        valueEn: '14,632 of 46,230 (31.65%)',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023, Tab. 2.20, f. 104 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h04-05',
        code: 'H04-05',
        indicatorSq: 'NjEF (Njësi Ekonomike Familjare)',
        indicatorEn: 'Households',
        valueSq: '33,267; madhësia mesatare 3.0652',
        valueEn: '33,267; mean household size 3.0652',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023, f. 10; Tab. 2.19, f. 103 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h04-09',
        code: 'H04-09',
        indicatorSq: 'Shpenzimet e konsumit të NjEF',
        indicatorEn: 'Household consumption expenditure',
        valueSq: '85,891 ALL për NjEF në muaj',
        valueEn: '85,891 ALL per household per month',
        scopeYearSq: 'Qarku Shkodër, 2024 — proxy, vetëm kontekst',
        scopeYearEn: 'Qarku Shkodër, 2024 — proxy, context only',
        sourceDateSq: 'INSTAT, Anketa e Buxhetit të Familjeve 2024, Fig. 1 (06.10.2025)',
        sourceDateEn: 'INSTAT, Household Budget Survey 2024, Fig. 1 (06.10.2025)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h04-11',
        code: 'H04-11',
        indicatorSq: 'Jetëgjatësia në lindje',
        indicatorEn: 'Life expectancy at birth',
        valueSq: '79.2 vjet (2024)',
        valueEn: '79.2 years (2024)',
        scopeYearSq: 'NUTS2 AL01 — proxy rajonale, vetëm kontekst (mbetet në H04, D3-A)',
        scopeYearEn: 'NUTS2 AL01 — regional proxy, context only (stays in H04, D3-A)',
        sourceDateSq: 'Eurostat demo_r_mlifexp',
        gradeSq: 'A',
        provenanceSq: 'E4',
        verdictSq: 'GI',
      },
      {
        id: 'h04-15',
        code: 'H04-15',
        indicatorSq: 'Dosjet me shkelje të ndihmës ekonomike',
        indicatorEn: 'Erroneous economic-assistance files',
        valueSq: 'rreth 190 familje; 40% e dëmit total',
        valueEn: 'about 190 families; 40% of total damage',
        scopeYearSq: 'Qarku Shkodër, 2025 — kontekst i qarkut (mbetet në H04, D4-A)',
        scopeYearEn: 'Qarku Shkodër, 2025 — county context only (stays in H04, D4-A)',
        sourceDateSq: 'SHSSH, Raport Vjetor 2025',
        sourceDateEn: 'SHSSH, Annual Report 2025',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'NIC',
      },
    ],
    notes: [],
    crossReferences: [],
    gaps: [
      { id: 'h04-20', code: 'H04-20', labelSq: 'Të ardhurat e disponueshme', labelEn: 'Disposable income' },
      { id: 'h04-21', code: 'H04-21', labelSq: 'Fuqia blerëse', labelEn: 'Purchasing power' },
      { id: 'h04-22', code: 'H04-22', labelSq: 'Përballueshmëria e strehimit', labelEn: 'Housing affordability' },
      { id: 'h04-23', code: 'H04-23', labelSq: 'Varfëria aktuale dhe pabarazia', labelEn: 'Current poverty and inequality' },
      { id: 'h04-24', code: 'H04-24', labelSq: 'Kënaqësia me cilësinë e jetës', labelEn: 'Quality-of-life satisfaction' },
    ],
  },

  // =========================================================================
  // H05
  // =========================================================================
  H05: {
    code: 'H05',
    pageKey: 'paragonH05',
    titleSq: 'Kapitali kulturor dhe historik',
    titleEn: 'Cultural and historical capital',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 11,
      vq: 4,
      nic: 3,
      ie: 4,
      gi: 0,
      summarySq: '11 zëra në regjistrin forenzik: VQ 4 · NIC 3 · IE 4 · GI 0.',
      summaryEn: '11 items in the forensic register: VQ 4 · NIC 3 · IE 4 · GI 0.',
      comparatorDomainSq: 'Krahasuesit: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Comparators: N/A — not assessable',
    },
    indicators: [
      {
        id: 'h05-02',
        code: 'H05-02',
        indicatorSq: 'Netët e qëndrimit',
        indicatorEn: 'Total nights spent',
        valueSq: '446,686 (2024); 760,407 (2025)',
        scopeYearSq: 'NUTS3 AL015 = Qarku Shkodër — proxy, vetëm kontekst',
        scopeYearEn: 'NUTS3 AL015 = Qarku Shkodër — proxy, context only',
        sourceDateSq: 'Eurostat tour_occ_nin2 (API përditësuar 20.10.2026); citohet edhe demo_r_pjangrp3 (D6-A)',
        sourceDateEn: 'Eurostat tour_occ_nin2 (API updated 20.10.2026); cite also demo_r_pjangrp3 (D6-A)',
        gradeSq: 'A',
        provenanceSq: 'E4',
        verdictSq: 'VQ',
      },
      {
        id: 'h05-03',
        code: 'H05-03',
        indicatorSq: 'Vizitorët e Kalasë Rozafa / Parkut Arkeologjik',
        indicatorEn: 'Rozafa Castle / Archaeological Park visitors',
        valueSq: '157,827 (2024)',
        scopeYearSq: 'Sit',
        scopeYearEn: 'Site',
        sourceDateSq: 'ATA, 08.01.2025, duke cituar DRTK Shkodër (raport mediatik i një deklarate zyrtare)',
        sourceDateEn: 'ATA, 08.01.2025, citing DRTK Shkodër (media report of an official statement)',
        gradeSq: 'A',
        provenanceSq: 'E5, jo-pikëzuese (kontekst)',
        provenanceEn: 'E5, non-scoring context',
        verdictSq: 'NIC',
      },
      {
        id: 'h05-05',
        code: 'H05-05',
        indicatorSq: 'Trashëgimia Botërore UNESCO',
        indicatorEn: 'UNESCO World Heritage',
        valueSq: 'asnjë regjistrim, asnjë hyrje në listën e përkohshme',
        valueEn: 'none inscribed, none on the Tentative List',
        scopeYearSq: 'Shqipëria / Shkodër (faqja lexuar 11.12.2026)',
        scopeYearEn: 'Albania / Shkodër (page read 11.12.2026)',
        sourceDateSq: 'UNESCO World Heritage Centre, faqja e shtetit palë Shqipëria',
        sourceDateEn: 'UNESCO World Heritage Centre, Albania state-party page',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h05-06',
        code: 'H05-06',
        indicatorSq: 'Vizitorët e muzeve',
        indicatorEn: 'Museum visitors',
        valueSq: '12,500 (2021–2026; vlerë konstante, duket e planifikuar ose e projektuar)',
        valueEn: '12,500 (2021–2026; constant value, appears planned or projected)',
        scopeYearSq: 'Bashkia Shkodër',
        scopeYearEn: 'Bashkia Shkodër',
        sourceDateSq: 'Bashkia Shkodër, PBA 2024–2026, Tabela 22',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h05-08',
        code: 'H05-08',
        indicatorSq: 'Vizitorët e rrjetit bashkiak të muzeve',
        indicatorEn: 'Municipal museum-network visitors',
        valueSq: 'rreth 25,000 (2024); objektiv 28,000',
        valueEn: 'about 25,000 (2024); target 28,000',
        scopeYearSq: 'Bashkia Shkodër',
        scopeYearEn: 'Bashkia Shkodër',
        sourceDateSq: 'RTSH, 08.04.2025',
        gradeSq: 'A (si deklaratë)',
        gradeEn: 'A (as statement)',
        provenanceSq: 'E5, jo-pikëzuese (kontekst)',
        provenanceEn: 'E5, non-scoring context',
        verdictSq: 'IE',
      },
    ],
    notes: [
      {
        id: 'h05-d7c',
        textSq:
          'D7-C — mbahen TË DYJA shifrat e muzeve (H05-06: 12,500 PBA dhe H05-08: rreth 25,000 RTSH), secila e etiketuar sipas burimit dhe statusit; nuk bashkohen, nuk mesatarizohen dhe nuk krahasohen kurrë si një shifër e vetme.',
        textEn:
          'D7-C — keep BOTH museum figures (H05-06: 12,500 PBA and H05-08: about 25,000 RTSH), each labelled by source and status; never merge, average or compare them as one figure.',
      },
    ],
    crossReferences: [],
    gaps: [
      {
        id: 'h05-10',
        code: 'H05-10',
        labelSq: 'Punësimi kulturor / ndërmarrjet krijuese',
        labelEn: 'Cultural employment / creative enterprises',
      },
      {
        id: 'h05-11',
        code: 'H05-11',
        labelSq: 'Rezultatet e bashkëpunimit kulturor ndërkombëtar',
        labelEn: 'International cultural cooperation outcomes',
      },
    ],
  },

  // =========================================================================
  // H06
  // =========================================================================
  H06: {
    code: 'H06',
    pageKey: 'paragonH06',
    titleSq: 'Qeverisja institucionale',
    titleEn: 'Institutional governance',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 13,
      vq: 4,
      nic: 3,
      ie: 6,
      gi: 0,
      summarySq: '13 zëra në regjistrin forenzik: VQ 4 · NIC 3 · IE 6 · GI 0.',
      summaryEn: '13 items in the forensic register: VQ 4 · NIC 3 · IE 6 · GI 0.',
      comparatorDomainSq: 'Krahasuesit: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Comparators: N/A — not assessable',
    },
    indicators: [
      {
        id: 'h06-01',
        code: 'H06-01',
        indicatorSq: 'Indeksi i Transparencës Proaktive 2024',
        indicatorEn: 'Proactive Transparency Index 2024',
        valueSq: '10.5 nga 12',
        valueEn: '10.5 of 12',
        scopeYearSq: 'Bashkia Shkodër, monitorimi dhjetor 2024',
        scopeYearEn: 'Bashkia Shkodër, monitoring December 2024',
        sourceDateSq: 'IDP (Komisioneri për të Drejtën e Informimit…), Indeksi i Transparencës Proaktive 2024 (PDF 28.02.2025)',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h06-02',
        code: 'H06-02',
        indicatorSq: 'Opinioni financiar i KLSH',
        indicatorEn: 'KLSH financial opinion',
        valueSq: 'i pamodifikuar',
        valueEn: 'unmodified',
        scopeYearSq: 'Bashkia Shkodër, 2021–2022 — vetëm kontekst historik i administratës së mëparshme (D9-A)',
        scopeYearEn: 'Bashkia Shkodër, 2021–2022 — historical context of the previous administration only (D9-A)',
        sourceDateSq: 'KLSH, Raport përfundimtar auditimi në Bashkinë Shkodër, Prill 2024 (D8-A: data e kopertinës)',
        sourceDateEn: 'KLSH, Final audit report on Bashkia Shkodër, April 2024 (D8-A: cover date)',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h06-03',
        code: 'H06-03',
        indicatorSq: 'Opinioni i përputhshmërisë i KLSH',
        indicatorEn: 'KLSH compliance opinion',
        valueSq: 'i modifikuar',
        valueEn: 'modified',
        scopeYearSq: 'Bashkia Shkodër, 2021–2022 — vetëm kontekst historik (D9-A)',
        scopeYearEn: 'Bashkia Shkodër, 2021–2022 — historical context only (D9-A)',
        sourceDateSq: 'si H06-02',
        sourceDateEn: 'as H06-02',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
    ],
    notes: [],
    crossReferences: [
      {
        id: 'h06-xref-h08',
        textSq: 'Zbatimi i investimeve 2024: shih H08 (G6.1-A).',
        textEn: '2024 investment execution: see H08 (G6.1-A).',
        targetPage: 'paragonH08',
        targetUrl: '/?page=paragonH08',
        targetLabelSq: 'Hap faqen H08',
        targetLabelEn: 'Open H08 page',
      },
    ],
    gaps: [
      { id: 'h06-07', code: 'H06-07', labelSq: 'SIGMA në nivel bashkiak', labelEn: 'SIGMA at municipal level' },
      { id: 'h06-08', code: 'H06-08', labelSq: 'EQI (Indeksi Evropian i Cilësisë së Qeverisjes)', labelEn: 'EQI' },
      { id: 'h06-09', code: 'H06-09', labelSq: 'Kënaqësia e qytetarëve', labelEn: 'Citizen satisfaction' },
      {
        id: 'h06-12',
        code: 'H06-12',
        labelSq: 'Rekrutimi mbi bazë merite, shërbimet digjitale, vazhdimësia institucionale',
        labelEn: 'Merit recruitment, digital services, continuity',
      },
    ],
  },

  // =========================================================================
  // H07
  // =========================================================================
  H07: {
    code: 'H07',
    pageKey: 'paragonH07',
    titleSq: 'Infrastruktura, mjedisi dhe qëndrueshmëria territoriale',
    titleEn: 'Infrastructure, environment and territorial resilience',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 17,
      vq: 11,
      nic: 2,
      ie: 4,
      gi: 0,
      summarySq: '17 zëra në regjistrin forenzik: VQ 11 · NIC 2 · IE 4 · GI 0.',
      summaryEn: '17 items in the forensic register: VQ 11 · NIC 2 · IE 4 · GI 0.',
      comparatorDomainSq: 'Krahasuesit: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Comparators: N/A — not assessable',
    },
    indicators: [
      {
        id: 'h07-09',
        code: 'H07-09',
        indicatorSq: 'Aktivizimet e hartëzimit të shpejtë CEMS për përmbytje që nga 03.2023',
        indicatorEn: 'CEMS rapid-mapping flood activations since 03.2023',
        valueSq: '1 (EMSR856, janar 2026)',
        valueEn: '1 (EMSR856, January 2026)',
        scopeYearSq: 'AOI Velipojë, Liqeni i Shkodrës, Buna — vëzhgim satelitor zyrtar',
        scopeYearEn: 'AOI Velipojë, Lake Shkodër, Buna — official satellite observation',
        sourceDateSq: 'Copernicus EMS Rapid Mapping, EMSR856 (aktivizimi 09.01.2026)',
        sourceDateEn: 'Copernicus EMS Rapid Mapping, EMSR856 (activation 09.01.2026)',
        gradeSq: 'A',
        provenanceSq: 'E1 (G5-A)',
        verdictSq: 'VQ',
      },
      {
        id: 'h07-12',
        code: 'H07-12',
        indicatorSq: 'Ujësjellës brenda banesës',
        indicatorEn: 'Piped water inside dwelling',
        valueSq: '20,225 nga 31,639 (63.92%)',
        valueEn: '20,225 of 31,639 (63.92%)',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023 — SHKODRA, Tab. 2.21 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h07-03',
        code: 'H07-03',
        indicatorSq: 'Pjesa e popullsisë në zonën e përmbytjes 100-vjeçare',
        indicatorEn: 'Population share in 100-year flood zone',
        valueSq: '1.01% (2020)',
        scopeYearSq: 'GHSL UC ID 101 — e modeluar, vetëm kontekst',
        scopeYearEn: 'GHSL UC ID 101 — modelled, context only',
        sourceDateSq: 'JRC GHS-UCDB R2024A V1.2',
        gradeSq: 'A',
        provenanceSq: 'jashtë E1–E5 (shtresë hapësinore e modeluar)',
        provenanceEn: 'outside E1–E5 (modelled spatial layer)',
        verdictSq: 'VQ',
      },
    ],
    notes: [],
    crossReferences: [
      {
        id: 'h07-xref-h10',
        textSq: 'Zona Ramsar dhe Rezervati i Biosferës UNESCO: shih H10 (G6.3-A).',
        textEn: 'Ramsar site and UNESCO Biosphere Reserve: see H10 (G6.3-A).',
        targetPage: 'paragonH10',
        targetUrl: '/?page=paragonH10',
        targetLabelSq: 'Hap faqen H10',
        targetLabelEn: 'Open H10 page',
      },
    ],
    gaps: [
      { id: 'h07-10', code: 'H07-10', labelSq: 'PM2.5 e matur', labelEn: 'Measured PM2.5' },
      { id: 'h07-11', code: 'H07-11', labelSq: 'Norma e riciklimit të mbetjeve', labelEn: 'Waste recycling rate' },
      { id: 'h07-14', code: 'H07-14', labelSq: 'Ujërat e zeza të trajtuara / mbulimi me kanalizime', labelEn: 'Treated wastewater / sewerage coverage' },
      {
        id: 'h07-17',
        code: 'H07-17',
        labelSq: 'Transporti publik, infrastruktura për biçikleta/këmbësorë, hapësirat e gjelbra',
        labelEn: 'Public transport, cycling/pedestrian, green spaces',
      },
    ],
  },

  // =========================================================================
  // H08
  // =========================================================================
  H08: {
    code: 'H08',
    pageKey: 'paragonH08',
    titleSq: 'Kapaciteti fiskal dhe mobilizimi i burimeve',
    titleEn: 'Fiscal and resource-mobilization capacity',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 21,
      vq: 12,
      nic: 5,
      ie: 4,
      gi: 0,
      summarySq: '21 zëra në regjistrin forenzik: VQ 12 · NIC 5 · IE 4 · GI 0.',
      summaryEn: '21 items in the forensic register: VQ 12 · NIC 5 · IE 4 · GI 0.',
      comparatorDomainSq: 'Krahasuesit në nivel fushe: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Domain-level comparators: N/A — not assessable',
      comparatorContextSq: 'Referencë e pjesshme kombëtare në nivel zëri vetëm si kontekst: mesatarja kombëtare 7,303 ALL = 100.',
      comparatorContextEn: 'Item-level partial national reference only: national mean 7,303 ALL = 100.',
    },
    indicatorsHeadingNoteSq: 'Treguesit raportohen ndaras dhe nuk mesatarizohen kurrë.',
    indicatorsHeadingNoteEn: 'Indicators are reported separately and never averaged.',
    indicators: [
      {
        id: 'h08-01',
        code: 'H08-01',
        indicatorSq: 'Të ardhurat e veta si pjesë e financimit, fakt 2023',
        indicatorEn: 'Own revenues share of spending by funding source, 2023 outturn',
        valueSq: '37% (transferta 62%)',
        valueEn: '37% (transfers 62%)',
        scopeYearSq: 'Bashkia Shkodër, 2023',
        scopeYearEn: 'Bashkia Shkodër, 2023',
        sourceDateSq: 'Ministria e Financave, Financat publike vendore — Raporti 2023, Maj 2024, Fig. 35, f. 55',
        sourceDateEn: 'Ministry of Finance, Local Public Finances — 2023 Report, May 2024, Fig. 35, p. 55',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h08-02',
        code: 'H08-02',
        indicatorSq: 'Të ardhurat e veta vendore, mesatare e planifikuar 2024–2026',
        indicatorEn: 'Own local revenues, planned average 2024–2026',
        valueSq: '39.8%',
        scopeYearSq: 'Bashkia Shkodër, plan 2024–2026',
        scopeYearEn: 'Bashkia Shkodër, plan 2024–2026',
        sourceDateSq: 'Bashkia Shkodër, PBA 2024–2026, §1.3.2',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h08-03',
        code: 'H08-03',
        indicatorSq: 'Pesha e shpenzimeve operative, 2022',
        indicatorEn: 'Operating expenditure share, 2022',
        valueSq: '37%',
        scopeYearSq: 'Bashkia Shkodër, 2022',
        scopeYearEn: 'Bashkia Shkodër, 2022',
        sourceDateSq: 'KLSH, raport auditimi, Prill 2024, f. 22',
        sourceDateEn: 'KLSH, audit report, April 2024, p. 22',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h08-05',
        code: 'H08-05',
        indicatorSq: 'Realizimi i planit të të ardhurave të veta 2024',
        indicatorEn: 'Own-revenue plan execution 2024',
        valueSq: '106% (1,030,466 ndaj planit 970,216 mijë lekë)',
        valueEn: '106% (1,030,466 vs plan 970,216 thousand ALL)',
        scopeYearSq: 'Bashkia Shkodër, 2024',
        scopeYearEn: 'Bashkia Shkodër, 2024',
        sourceDateSq: 'Bashkia Shkodër, Raport i monitorimit 12 M 2024 (Shkurt 2025)',
        sourceDateEn: 'Bashkia Shkodër, 12 M 2024 Monitoring Report (February 2025)',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h08-11',
        code: 'H08-11',
        indicatorSq: 'Shpenzimet për investime kapitale ndaj shpenzimeve të përgjithshme 2024',
        indicatorEn: 'Capital investment share of total expenditure 2024',
        valueSq: '12%',
        scopeYearSq: 'Bashkia Shkodër, 2024',
        scopeYearEn: 'Bashkia Shkodër, 2024',
        sourceDateSq: 'si H08-05, treguesi 4',
        sourceDateEn: 'as H08-05, indicator 4',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h08-13',
        code: 'H08-13',
        indicatorSq: 'Zbatimi i investimeve 2024 (raporti i bashkisë)',
        indicatorEn: '2024 investment execution (municipal report)',
        valueSq: '35% / 86% (me transferta); 27% / 89% (pa transferta)',
        valueEn: '35% / 86% (with transfers); 27% / 89% (without transfers)',
        scopeYearSq: 'Bashkia Shkodër, 2024',
        scopeYearEn: 'Bashkia Shkodër, 2024',
        sourceDateSq: 'si H08-05',
        sourceDateEn: 'as H08-05',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'NIC',
      },
      {
        id: 'h08-14',
        code: 'H08-14',
        indicatorSq: 'Zbatimi i investimeve 2024 (media)',
        indicatorEn: '2024 investment execution (media)',
        valueSq: '33% (225 nga 689 mln lekë)',
        valueEn: '33% (225 of 689 mln ALL)',
        scopeYearSq: 'Bashkia Shkodër, 2024',
        scopeYearEn: 'Bashkia Shkodër, 2024',
        sourceDateSq: 'ShkodraWeb (Monitor), 21.03.2025',
        gradeSq: 'B',
        provenanceSq: 'E5, jo-pikëzuese (kontekst)',
        provenanceEn: 'E5, non-scoring context',
        verdictSq: 'NIC',
      },
    ],
    notes: [
      {
        id: 'h08-n1',
        textSq:
          'H08-01 (Ministria e Financave 37%) dhe H08-02 (PBA 39.8%) kanë periudhë dhe bazë të ndryshme — mbahen ndaras, nuk mesatarizohen kurrë (R5-A, D-06).',
        textEn:
          'H08-01 (MoF 37%) and H08-02 (PBA 39.8%) are different period and basis — keep separate, never average (R5-A, D-06).',
      },
      {
        id: 'h08-n2',
        textSq:
          'H08-03 është treguesi KLSH 37% për peshën e shpenzimeve operative — mbahet i ndarë nga 37% i Ministrisë së Financave (H08-01).',
        textEn:
          'H08-03 is the KLSH 37% operating-expenditure item — keep distinct from the MoF 37% (H08-01).',
      },
      {
        id: 'h08-n3',
        textSq:
          'H08-13 dhe H08-14 paraqiten të etiketuara sipas burimit dhe nuk bashkohen. H08-06 (21%, raporti i monitorimit 2024, bazë tjetër) nuk krahasohet drejtpërdrejt me H08-01 ose H08-02. H08-15 (performanca buxhetore MF) mbetet provizore E5, jo-pikëzuese (D10-A).',
        textEn:
          'H08-13 and H08-14 are shown labelled by source, not merged. H08-06 (21%, 2024 monitoring report, different basis) is not directly compared with H08-01 or H08-02. H08-15 MoF budget performance stays provisional E5, non-scoring (D10-A).',
      },
    ],
    crossReferences: [],
    gaps: [
      { id: 'h08-19', code: 'H08-19', labelSq: 'Shpenzimet për mirëmbajtje', labelEn: 'Maintenance expenditure' },
      { id: 'h08-20', code: 'H08-20', labelSq: 'Përfundimi i investimeve publike', labelEn: 'Public investment completion' },
      { id: 'h08-21', code: 'H08-21', labelSq: 'Rezultatet e projekteve me financim nga BE', labelEn: 'EU-funded project outcomes' },
    ],
  },

  // =========================================================================
  // H09
  // =========================================================================
  H09: {
    code: 'H09',
    pageKey: 'paragonH09',
    titleSq: 'Mjedisi qytetar, shoqëror dhe etik',
    titleEn: 'Civic, social and ethical environment',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 14,
      vq: 5,
      nic: 2,
      ie: 5,
      gi: 2,
      summarySq: '14 zëra në regjistrin forenzik: VQ 5 · NIC 2 · IE 5 · GI 2.',
      summaryEn: '14 items in the forensic register: VQ 5 · NIC 2 · IE 5 · GI 2.',
      comparatorDomainSq: 'Krahasuesit: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Comparators: N/A — not assessable',
    },
    indicators: [
      {
        id: 'h09-03',
        code: 'H09-03',
        indicatorSq: 'Transparenca proaktive (IDP 2024)',
        indicatorEn: 'Proactive transparency (IDP 2024)',
        valueSq: '10.5 nga 12',
        valueEn: '10.5 of 12',
        scopeYearSq: 'Bashkia Shkodër, monitorimi dhjetor 2024',
        scopeYearEn: 'Bashkia Shkodër, monitoring December 2024',
        sourceDateSq: 'IDP, Indeksi i Transparencës Proaktive 2024 (PDF 28.02.2025)',
        gradeSq: 'A',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h09-07',
        code: 'H09-07',
        indicatorSq: 'UNDP ReLOaD3',
        indicatorEn: 'UNDP ReLOaD3',
        valueSq:
          'Shkodër bashki partnere; 3 projekte të OSHC-ve: 1,500,000 + 1,483,300 + 1,585,000 = 4,568,300 lekë',
        valueEn:
          'Shkodër partner municipality; 3 CSO projects: 1,500,000 + 1,483,300 + 1,585,000 = 4,568,300 ALL',
        scopeYearSq: 'Bashkia Shkodër, 2025–2026',
        scopeYearEn: 'Bashkia Shkodër, 2025–2026',
        sourceDateSq: 'UNDP Albania, 24.07.2025 dhe 03.08.2026',
        sourceDateEn: 'UNDP Albania, 24.07.2025 and 03.08.2026',
        gradeSq: 'A (G3-B, 20.12.2026, 08:20)',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h09-10',
        code: 'H09-10',
        indicatorSq: 'Përkatësia fetare, etnike dhe gjuha (kontekst kohezioni shoqëror)',
        indicatorEn: 'Religion, ethnicity and language (social-cohesion context)',
        valueSq: 'myslimanë 72,734 (47.09%); katolikë 67,271 (43.55%)',
        valueEn: 'Muslim 72,734 (47.09%); Catholic 67,271 (43.55%)',
        scopeYearSq: 'Qarku Shkodër, Censi 2023 — vetëm kontekst',
        scopeYearEn: 'Qarku Shkodër, Census 2023 — context only',
        sourceDateSq: 'INSTAT, Censi 2023 — SHKODRA, Tab. 1.12–1.14 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
    ],
    notes: [],
    crossReferences: [],
    gaps: [
      { id: 'h09-01', code: 'H09-01', labelSq: 'Besimi institucional', labelEn: 'Institutional trust' },
      { id: 'h09-08', code: 'H09-08', labelSq: 'Pjesëmarrja në votime', labelEn: 'Voter turnout' },
      { id: 'h09-12', code: 'H09-12', labelSq: 'Njohja e meritës', labelEn: 'Merit recognition' },
      { id: 'h09-13', code: 'H09-13', labelSq: 'Barazia dhe drejtësia e perceptuar', labelEn: 'Perceived equality and fairness' },
      { id: 'h09-14', code: 'H09-14', labelSq: 'Bashkëpunimi komunitar', labelEn: 'Community cooperation' },
    ],
    gapsFootnoteSq: 'Perceptimet subjektive nuk trajtohen si fakte objektive.',
    gapsFootnoteEn: 'Subjective perceptions are not treated as objective facts.',
  },

  // =========================================================================
  // H10
  // =========================================================================
  H10: {
    code: 'H10',
    pageKey: 'paragonH10',
    titleSq: 'Potenciali strategjik zhvillimor',
    titleEn: 'Strategic developmental potential',
    recognitionStatus: 'not_yet_determined',
    recognitionBadgeSq: UNDECIDED_BADGE_SQ,
    recognitionBadgeEn: UNDECIDED_BADGE_EN,
    ledger: {
      hasPerItemCounts: true,
      totalItems: 18,
      vq: 9,
      nic: 3,
      ie: 5,
      gi: 1,
      summarySq: '18 zëra në regjistrin forenzik: VQ 9 · NIC 3 · IE 5 · GI 1.',
      summaryEn: '18 items in the forensic register: VQ 9 · NIC 3 · IE 5 · GI 1.',
      comparatorDomainSq: 'Krahasuesit në nivel fushe: N/A — e pavlerësueshme',
      comparatorDomainEn: 'Domain-level comparators: N/A — not assessable',
      comparatorContextSq: 'Kontekst në nivel zëri vetëm për H10-05: Qarku 5,952 banorë të kthyer.',
      comparatorContextEn: 'Item-level context for H10-05 only: Qarku 5,952 returnees.',
    },
    indicators: [
      {
        id: 'h10-01',
        code: 'H10-01',
        indicatorSq: 'Zona Ramsar 1598 «Liqeni i Shkodrës dhe Lumi Buna»',
        indicatorEn: 'Ramsar site 1598 "Lake Shkodër and River Buna"',
        valueSq: '49,562 ha; caktuar 02.02.2006',
        valueEn: '49,562 ha; designated 02.02.2006',
        scopeYearSq: 'Shkodër + Malësi e Madhe',
        scopeYearEn: 'Shkodër + Malësi e Madhe',
        sourceDateSq: 'Ramsar Information Sheet, site 1598',
        gradeSq: 'A (sipërfaqja) / B (data)',
        gradeEn: 'A (area) / B (date)',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h10-03',
        code: 'H10-03',
        indicatorSq: 'Rezervati i Biosferës UNESCO «Shkodër Lake»',
        indicatorEn: 'UNESCO Biosphere Reserve "Shkodër Lake"',
        valueSq: '142,578 ha; caktuar 05.06.2026',
        valueEn: '142,578 ha; designated 05.06.2026',
        scopeYearSq: 'Shkodër + Malësi e Madhe',
        scopeYearEn: 'Shkodër + Malësi e Madhe',
        sourceDateSq: 'UNESCO MAB ICC, sesioni 38 (caktimet 2026); faqet zyrtare të ruajtura 20.12.2026',
        sourceDateEn: 'UNESCO MAB ICC, session 38 (2026 designations); official pages saved 20.12.2026',
        gradeSq: 'A (G3-B)',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
      {
        id: 'h10-05',
        code: 'H10-05',
        indicatorSq: 'Banorë të kthyer nga jashtë pas 01.01.2011',
        indicatorEn: 'Returnees from abroad since 01.01.2011',
        valueSq: '4,058',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023 — SHKODRA, Tab. 2.9 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h10-09',
        code: 'H10-09',
        indicatorSq: 'Lidhja fizike e internetit në familje',
        indicatorEn: 'Household physical internet connection',
        valueSq: '25,969 nga 33,267 NjEF (78.06%)',
        valueEn: '25,969 of 33,267 households (78.06%)',
        scopeYearSq: 'Bashkia Shkodër, Censi 2023',
        scopeYearEn: 'Bashkia Shkodër, Census 2023',
        sourceDateSq: 'INSTAT, Censi 2023 — SHKODRA, Tab. 2.18 (2024)',
        gradeSq: 'A',
        provenanceSq: 'E2',
        verdictSq: 'VQ',
      },
      {
        id: 'h10-12',
        code: 'H10-12',
        indicatorSq: 'Konventa e Kryetarëve',
        indicatorEn: 'Covenant of Mayors',
        valueSq: 'nënshkruese që nga 2010 (aderimi 30.04.2010); 1 nga 9 faza badge të përfunduara',
        valueEn: 'signatory since 2010 (adhesion 30.04.2010); 1 of 9 badge phases completed',
        scopeYearSq: 'Bashkia Shkodër',
        scopeYearEn: 'Bashkia Shkodër',
        sourceDateSq: 'Global Covenant of Mayors, faqja «Shkoder»; lista e nënshkruesve EU Covenant (ruajtur 20.12.2026)',
        sourceDateEn: 'Global Covenant of Mayors, "Shkoder" page; EU Covenant signatories list (saved 20.12.2026)',
        gradeSq: 'A (G3-B)',
        provenanceSq: 'E3',
        verdictSq: 'VQ',
      },
    ],
    notes: [],
    crossReferences: [
      {
        id: 'h10-xref-h07',
        textSq: 'Shtëpia parësore e Zonës Ramsar dhe Rezervatit të Biosferës UNESCO është H10 (G6.3-A); H07 mban vetëm referencë të kryqëzuar.',
        textEn: 'Ramsar and Biosphere Reserve primary home is H10 (G6.3-A); H07 keeps only a cross-reference.',
        targetPage: 'paragonH07',
        targetUrl: '/?page=paragonH07',
        targetLabelSq: 'Shih H07',
        targetLabelEn: 'See H07',
      },
    ],
    gaps: [
      { id: 'h10-15', code: 'H10-15', labelSq: 'Rizhvillimi industrial', labelEn: 'Industrial redevelopment' },
      { id: 'h10-16', code: 'H10-16', labelSq: 'Kapaciteti i inovacionit', labelEn: 'Innovation capacity' },
      { id: 'h10-17', code: 'H10-17', labelSq: 'Diversifikimi i turizmit', labelEn: 'Tourism diversification' },
      { id: 'h10-18', code: 'H10-18', labelSq: 'Rrjetet e diasporës', labelEn: 'Diaspora networks' },
    ],
  },
};
