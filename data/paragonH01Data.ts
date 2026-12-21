// Static forensic demographic dossier data for PARAGON® Shkodër 2027 — Habitat Point H01
// PREVIEW ONLY · DRAFT — pending Dr Alban Gj. THIKA approval
// Zero API calls · Zero composite scores · Zero median age · Strict territorial scope separation

export type H01VerdictKey = 'verified_qualified' | 'insufficient_evidence';

export interface BilingualText {
  sq: string;
  en: string;
}

export interface H01KeyFigure {
  id: string;
  labelSq: string;
  labelEn: string;
  value: string;
  scopeSq: string;
  scopeEn: string;
  source: string;
  provenance: string;
  isComparisonNote?: boolean;
}

export interface H01TerritoryRow {
  id: string;
  territorySq: string;
  territoryEn: string;
  scopeTagSq: string;
  scopeTagEn: string;
  census2011: string;
  census2023: string;
  change12y: string;
  source: string;
  provenance: string;
}

export interface H01AdminUnitRow {
  unit: string;
  population2023: number;
  sharePct: string;
  boundaryCheckPending?: boolean;
  source: string;
  provenance: string;
}

export interface H01DensityCandidate {
  id: string;
  sourceLabelSq: string;
  sourceLabelEn: string;
  areaKm2: string;
  impliedDensity: string;
  provenance: string;
  noteSq: string;
  noteEn: string;
}

export interface H01ForensicRow {
  id: string;
  indicatorSq: string;
  indicatorEn: string;
  value: string;
  scopeSq: string;
  scopeEn: string;
  source: string;
  referenceDate: string;
  provenance: string;
  verdictKey: H01VerdictKey;
  verdictSq: string;
  verdictEn: string;
  discrepancyRef: string;
}

export interface H01DiscrepancyEntry {
  code: string;
  titleSq: string;
  titleEn: string;
  detailSq: string;
  detailEn: string;
  statusSq: string;
  statusEn: string;
}

export interface H01PyramidBand {
  ageGroup: string;
  total: number;
  men: number;
  women: number;
}

export interface H01AgeRatioRow {
  id: string;
  indicatorSq: string;
  indicatorEn: string;
  municipality: string;
  cityUnit: string;
  source: string;
  provenance: string;
}

export interface H01ComparatorAgeingRow {
  city: string;
  countrySq: string;
  countryEn: string;
  ageingIndex: string;
  oldAgeDep: string;
  youthDep: string;
  qualificationSq: string;
  qualificationEn: string;
  source: string;
  provenance: string;
}

export interface H01LongitudinalPoint {
  year: number;
  value: number;
  label?: string;
  source: string;
  provenance: string;
}

export interface H01LongitudinalSeries {
  id: string;
  nameSq: string;
  nameEn: string;
  scopeSq: string;
  scopeEn: string;
  color: string;
  dashed?: boolean;
  points: H01LongitudinalPoint[];
  changeNoteSq?: string;
  changeNoteEn?: string;
}

export interface H01ComparatorMatchRow {
  city: string;
  countrySq: string;
  countryEn: string;
  matchTypeSq: string;
  matchTypeEn: string;
  basisSq: string;
  basisEn: string;
}

export interface H01GhslCityRow {
  city: string;
  countrySq: string;
  countryEn: string;
  population2025: number;
  noteSq: string;
  noteEn: string;
}

export interface H01NonGhslCityRow {
  city: string;
  countrySq: string;
  countryEn: string;
  censusYear: string;
  population: string;
  scopeSq: string;
  scopeEn: string;
}

export const H01_META = {
  code: 'H01',
  headerSq: 'H01 · Fushë Habitati',
  headerEn: 'Habitat domain',
  titleSq: 'Shëndeti demografik dhe dinamika e popullsisë',
  titleEn: 'Demographic Health and Population Dynamics',
  descriptionSq:
    'Mat qëndrueshmërinë demografike të Shkodrës: ndryshimin e popullsisë, migracionin, strukturën e moshës, zëvendësimin e forcës punëtore dhe shpërndarjen qytet–fshat.',
  descriptionEn:
    "Measures Shkodër's demographic sustainability: population change, migration, age structure, workforce replacement and urban–rural distribution.",
  verdictBadgeSq:
    'QËNDRUESHMËRIA DEMOGRAFIKE — NUK ËSHTË ARRITUR (miratuar 20 dhjetor 2026, 07:47 Tiranë · M1, M2a, M3, M4, M5: NUK ËSHTË ARRITUR)',
  verdictBadgeEn:
    'DEMOGRAPHIC SUSTAINABILITY — NOT ACHIEVED (approved 20 Dec 2026, 07:47 Tirana · M1, M2a, M3, M4, M5: NOT ACHIEVED)',
  draftStampSq:
    'Kërkim i brendshëm — regjistrat H01–H10 të ngrirë v1.0 më 20 dhjetor 2026. Pa pikë të përbërë. Nuk është publikuar.',
  draftStampEn:
    'Internal research — H01–H10 registers frozen v1.0 on 20 December 2026. No composite score. Not published.',
  draftRibbon:
    'Kërkim i brendshëm — regjistrat H01–H10 të ngrirë v1.0 më 20 dhjetor 2026. Pa pikë të përbërë. Nuk është publikuar. · Internal research — H01–H10 registers frozen v1.0 on 20 December 2026. No composite score. Not published.',
  comparatorLineSq:
    'Qytete krahasuese: Lezhë, Elbasan — përputhje e plotë · Struga, Nikšić — përputhje e pjesshme',
  comparatorLineEn:
    'Comparator cities: Lezhë, Elbasan — full match · Struga, Nikšić — partial match',
  cardFootnote:
    'Burimi / Source: INSTAT, Census 2023, Qarqe/Bashki: SHKODRA (Grade A/B); BE27: Eurostat (vetëm kontekst). Prejardhja / Provenance: E4. Regjistri i ngrirë v1.0 (20 dhjetor 2026).',
  cardFooterLeftSq: 'Regjistri V01–V30: 30 të verifikuara me kusht (VQ 30 · IE 0) · E4',
  cardFooterLeftEn: 'Register V01–V30: 30 verified with qualification (VQ 30 · IE 0) · E4',
  cardFooterRightSq: 'Faqja H01',
  cardFooterRightEn: 'H01 page',
};

export const H01_KEY_FIGURES: H01KeyFigure[] = [
  {
    id: 'city-2023',
    labelSq: 'Njësia administrative e qytetit (Census 2023)',
    labelEn: 'City administrative unit (Census 2023)',
    value: '61,633',
    scopeSq: 'Njësia administrative Qyteti Shkodër',
    scopeEn: 'Shkodër city administrative unit',
    source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, Tab. 3.1, p. 108',
    provenance: 'E4',
  },
  {
    id: 'municipality-2023',
    labelSq: 'Bashkia (Census 2023)',
    labelEn: 'Municipality (Census 2023)',
    value: '102,434',
    scopeSq: 'Bashkia Shkodër',
    scopeEn: 'Shkodër Municipality',
    source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, Tab. 2.1 p. 84 & Tab. 2.2 p. 85',
    provenance: 'E4',
  },
  {
    id: 'prefecture-2023',
    labelSq: 'Qarku (Census 2023)',
    labelEn: 'Prefecture (Census 2023)',
    value: '154,479',
    scopeSq: 'Qarku Shkodër',
    scopeEn: 'Shkodër Prefecture',
    source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, S1 p. 9 & Tab. 2.2 p. 85',
    provenance: 'E4',
  },
  {
    id: 'change-12y',
    labelSq: 'Ndryshimi 12-vjeçar, bashkia (Census 2011 → Census 2023)',
    labelEn: '12-year change, municipality (Census 2011 → Census 2023)',
    value: '−24.5% (135,612 → 102,434)',
    scopeSq: 'Bashkia Shkodër (kufij të harmonizuar 2015)',
    scopeEn: 'Shkodër Municipality (harmonised 2015 boundaries)',
    source: 'INSTAT, Census 2011 & Census 2023, Qarqe/Bashki: SHKODRA, Tab. 2.2, p. 85',
    provenance: 'E4',
  },
  {
    id: 'annualised-rate',
    labelSq: 'Norma vjetore e derivuar nga ky ndryshim 12-vjeçar',
    labelEn: 'Annualised rate derived from that 12-year change',
    value: '−2.31% / vit (kompound) · per year (compound)',
    scopeSq: 'Bashkia Shkodër (Qarku −2.73%/vit)',
    scopeEn: 'Shkodër Municipality (Prefecture −2.73%/yr)',
    source: 'Llogaritje e derivuar PARAGON® nga Census 2011→2023 (INSTAT Tab. 2.2, p. 85 · Grade A counts / B rate)',
    provenance: 'E4',
  },
  {
    id: 'eu27-separate',
    labelSq: 'Krahasim i veçantë evropian (vetëm kontekst)',
    labelEn: 'Separate European comparison (context only)',
    value: 'BE27 +0.18% / vit · EU27 +0.18% / year',
    scopeSq:
      'Eurostat 1 Jan 2012 → 1 Jan 2024 (vetëm kontekst; burim, periudhë dhe bazë tjetër; nuk është pjesë e ndryshimit të censusit të Shkodrës)',
    scopeEn:
      'Eurostat 1 Jan 2012 → 1 Jan 2024 (context only; different source, period and base; not part of the Shkodër census change)',
    source: 'Eurostat (demo_gind), 1 Jan 2012 → 1 Jan 2024',
    provenance: 'E4',
    isComparisonNote: true,
  },
  {
    id: 'mean-age',
    labelSq: 'A01 Mosha mesatare (jo mediane), bashkia 2023 · Indeksi i plakjes 58.7 → 131.6',
    labelEn: 'A01 Mean age (not median), municipality 2023 · Ageing index 58.7 → 131.6',
    value: '43.00 vjet / 43.00 years (DR-13)',
    scopeSq: 'Bashkia Shkodër',
    scopeEn: 'Shkodër Municipality',
    source: 'Llogaritur nga PARAGON® mbi INSTAT Census 2023, Tab. 2.1, p. 84 (ndjeshmëria 42.96–43.04 · Grade A/B)',
    provenance: 'E4',
  },
];

// B2 — Harmonised territories
export const H01_HARMONISED_TERRITORIES: H01TerritoryRow[] = [
  {
    id: 'city',
    territorySq: 'Njësia administrative Qyteti Shkodër',
    territoryEn: 'Shkodër City Administrative Unit',
    scopeTagSq: 'Qyteti / City unit',
    scopeTagEn: 'Administrative unit 1 of 11',
    census2011: '77,075',
    census2023: '61,633',
    change12y: '−20.0%',
    source: 'INSTAT, Census 2011 & Census 2023, Tab. 3.1, p. 108',
    provenance: 'E4',
  },
  {
    id: 'municipality',
    territorySq: 'Bashkia Shkodër (11 njësi administrative)',
    territoryEn: 'Shkodër Municipality (11 administrative units)',
    scopeTagSq: 'Bashkia / Municipality',
    scopeTagEn: 'LAU-2 / Law 115/2014',
    census2011: '135,612',
    census2023: '102,434',
    change12y: '−24.5%',
    source: 'INSTAT, Census 2011 & Census 2023, Tab. 2.1 p. 84 & Tab. 2.2 p. 85',
    provenance: 'E4',
  },
  {
    id: 'prefecture',
    territorySq: 'Qarku Shkodër (5 bashki)',
    territoryEn: 'Shkodër Prefecture (5 municipalities)',
    scopeTagSq: 'Qarku / Prefecture',
    scopeTagEn: 'NUTS-3 (AL015)',
    census2011: '215,347',
    census2023: '154,479',
    change12y: '−28.3%',
    source: 'INSTAT, Census 2011 & Census 2023, S1 p. 9 & Tab. 2.2 p. 85',
    provenance: 'E4',
  },
  {
    id: 'ghsl',
    territorySq: 'Qendra urbane e modeluar GHSL (jo kufi administrativ)',
    territoryEn: 'GHSL modelled urban centre (not an administrative boundary)',
    scopeTagSq: 'E modeluar / Modelled',
    scopeTagEn: '1 km² grid (JRC GHSL)',
    census2011: '85,803 (2010)',
    census2023: '82,511 (2020) · 77,144 (2025)',
    change12y: 'Nuk bashkohet me censusin / Not joined to census',
    source: 'European Commission JRC — Global Human Settlement Layer (GHSL)',
    provenance: 'E4',
  },
];

export const H01_ADMIN_UNITS: H01AdminUnitRow[] = [
  { unit: 'Shkodër (qyteti / city)', population2023: 61633, sharePct: '60.17%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Rrethinat', population2023: 15968, sharePct: '15.59%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Guri i Zi', population2023: 6315, sharePct: '6.16%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Postribë', population2023: 4744, sharePct: '4.63%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Bërdicë', population2023: 4062, sharePct: '3.97%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Velipojë', population2023: 3647, sharePct: '3.56%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Ana e Malit', population2023: 2652, sharePct: '2.59%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Dajç', population2023: 2494, sharePct: '2.43%', source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Shalë', population2023: 584, sharePct: '0.57%', boundaryCheckPending: true, source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Pult', population2023: 245, sharePct: '0.24%', boundaryCheckPending: true, source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
  { unit: 'Shosh', population2023: 90, sharePct: '0.09%', boundaryCheckPending: true, source: 'INSTAT Census 2023, Tab. 3.1, p. 108', provenance: 'E4' },
];

// B3 — Density (V04 — Verified with qualification under H01-D5)
export const H01_DENSITY_CANDIDATES: H01DensityCandidate[] = [
  {
    id: 'land-area',
    sourceLabelSq: 'Sipërfaqja mbi tokë (poligonet e INSTAT — H01-D5)',
    sourceLabelEn: 'Land area (INSTAT polygons — H01-D5)',
    areaKm2: '872.71 km²',
    impliedDensity: '117.4 banorë/km²',
    provenance: 'E4',
    noteSq:
      'Grade B · E4 · Kualifikim: asnjë burim nuk shpreh me fjalë «tokë kundrejt sipërfaqes gjithsej»; ndarja provohet gjeometrikisht nga vetë poligonet e INSTAT-it.',
    noteEn:
      'Grade B · E4 · Qualification: no source states "land vs total" in words; the split is proven geometrically from INSTAT\'s own polygons.',
  },
  {
    id: 'total-area-water',
    sourceLabelSq: 'Sipërfaqja gjithsej përfshirë ujin (poligonet e INSTAT — H01-D5)',
    sourceLabelEn: 'Total area including water (INSTAT polygons — H01-D5)',
    areaKm2: '911.35 km²',
    impliedDensity: '112.3–112.4 banorë/km²',
    provenance: 'E4',
    noteSq:
      'Grade B · E4 · Përfshin sipërfaqet ujore sipas gjeometrisë së poligoneve të INSTAT-it (H01-D5).',
    noteEn:
      'Grade B · E4 · Includes water surfaces per INSTAT polygon geometry (H01-D5).',
  },
];

// B4 — Forensic Register (Exact 30 rows: 30 Verified with qualification, 0 Insufficient evidence; V04 moved under H01-D5)
export const H01_FORENSIC_REGISTER: H01ForensicRow[] = [
  {
    id: 'V01',
    indicatorSq: 'Popullsia rezidente — Bashkia Shkodër',
    indicatorEn: 'Resident population — Shkodër Municipality',
    value: '102,434',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 2.2 p. 85',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-01',
  },
  {
    id: 'V02',
    indicatorSq: 'Popullsia rezidente — Njësia administrative e qytetit',
    indicatorEn: 'Resident population — City administrative unit',
    value: '61,633',
    scopeSq: 'Njësia e qytetit',
    scopeEn: 'City unit',
    source: 'INSTAT Census 2023, Tab. 3.1 p. 108',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-01',
  },
  {
    id: 'V03',
    indicatorSq: 'Popullsia rezidente — Qarku Shkodër',
    indicatorEn: 'Resident population — Shkodër Prefecture',
    value: '154,479',
    scopeSq: 'Qarku',
    scopeEn: 'Prefecture',
    source: 'INSTAT Census 2023, S1 p. 9 & Tab. 2.2 p. 85',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-01',
  },
  {
    id: 'V04',
    indicatorSq: 'Dendësia e popullsisë — Bashkia Shkodër',
    indicatorEn: 'Population density — Shkodër Municipality',
    value: '117.4/km² (tokë, 872.71 km²) · 112.3–112.4/km² (gjithsej me ujë, 911.35 km²)',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'Poligonet e INSTAT (H01-D5): 872.71 km² tokë / 911.35 km² gjithsej me ujë (Grade B)',
    referenceDate: '2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kusht',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-02, DR-28',
  },
  {
    id: 'V05',
    indicatorSq: 'Ndryshimi 12-vjeçar i popullsisë (2011 → 2023) — Bashkia',
    indicatorEn: '12-year population change (2011 → 2023) — Municipality',
    value: '−24.5% (135,612 → 102,434)',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2011 & Census 2023, Tab. 2.2 p. 85',
    referenceDate: '2011–2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kusht',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-03, DR-04',
  },
  {
    id: 'V06',
    indicatorSq: 'Norma vjetore e derivuar (kompound) — Bashkia',
    indicatorEn: 'Derived annualised rate (compound) — Municipality',
    value: '−2.31% / vit',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'Derivuar nga INSTAT Census 2011→2023, Tab. 2.2 p. 85 (Grade B)',
    referenceDate: '2011–2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kusht',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-03',
  },
  {
    id: 'V07',
    indicatorSq: 'Ndryshimi 12-vjeçar — Njësia e qytetit (2011 → 2023)',
    indicatorEn: '12-year change — City administrative unit (2011 → 2023)',
    value: '−20.0% (77,075 → 61,633)',
    scopeSq: 'Njësia e qytetit',
    scopeEn: 'City unit',
    source: 'INSTAT Census 2011 & Census 2023, Tab. 3.1 p. 108',
    referenceDate: '2011–2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-04',
  },
  {
    id: 'V08',
    indicatorSq: 'Ndryshimi 12-vjeçar — Qarku Shkodër (2011 → 2023)',
    indicatorEn: '12-year change — Shkodër Prefecture (2011 → 2023)',
    value: '−28.3% (215,347 → 154,479)',
    scopeSq: 'Qarku',
    scopeEn: 'Prefecture',
    source: 'INSTAT Census 2011 & Census 2023, S1 p. 9',
    referenceDate: '2011–2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-04',
  },
  {
    id: 'V09',
    indicatorSq: 'Rakordimi i 11 njësive administrative',
    indicatorEn: 'Reconciliation across all 11 administrative units',
    value: '102,434 (61,633 qytet + 40,801 të tjera)',
    scopeSq: 'Bashkia (11 njësi)',
    scopeEn: 'Municipality (11 units)',
    source: 'INSTAT Census 2023, Tab. 3.1 p. 108',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-05',
  },
  {
    id: 'V10',
    indicatorSq: 'Struktura gjinore — Bashkia Shkodër',
    indicatorEn: 'Sex composition — Shkodër Municipality',
    value: '50,225 M / 52,209 F (96.2 M / 100 F)',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-06',
  },
  {
    id: 'V11',
    indicatorSq: 'Mosha mesatare (jo mediane) — Bashkia',
    indicatorEn: 'Mean age (not median) — Municipality',
    value: '≈ 43.0 vjet (42.96–43.04)',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'Llogaritur nga PARAGON® mbi INSTAT Census 2023, Tab. 2.1 p. 84',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-13',
  },
  {
    id: 'V12',
    indicatorSq: 'Indeksi i plakjes (65+ / 0–14 × 100) — Bashkia',
    indicatorEn: 'Ageing index (65+ / 0–14 × 100) — Municipality',
    value: '131.6 për 100',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 2.2 p. 85',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-07',
  },
  {
    id: 'V13',
    indicatorSq: 'Indeksi i plakjes — Njësia e qytetit',
    indicatorEn: 'Ageing index — City administrative unit',
    value: '145.4 për 100',
    scopeSq: 'Njësia e qytetit',
    scopeEn: 'City unit',
    source: 'INSTAT Census 2023, Tab. 3.1 p. 108',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-07',
  },
  {
    id: 'V14',
    indicatorSq: 'Raporti i varësisë së të rinjve (0–14 / 15–64)',
    indicatorEn: 'Youth dependency ratio (0–14 / 15–64)',
    value: '24.8 (Bashkia) · 23.3 (Qyteti)',
    scopeSq: 'Bashkia & Njësia e qytetit',
    scopeEn: 'Municipality & City unit',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-08',
  },
  {
    id: 'V15',
    indicatorSq: 'Raporti i varësisë së të moshuarve (65+ / 15–64)',
    indicatorEn: 'Old-age dependency ratio (65+ / 15–64)',
    value: '32.6 (Bashkia) · 33.9 (Qyteti)',
    scopeSq: 'Bashkia & Njësia e qytetit',
    scopeEn: 'Municipality & City unit',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-08',
  },
  {
    id: 'V16',
    indicatorSq: 'Raporti total i varësisë demografike',
    indicatorEn: 'Total demographic dependency ratio',
    value: '57.4 (Bashkia) · 57.2 (Qyteti)',
    scopeSq: 'Bashkia & Njësia e qytetit',
    scopeEn: 'Municipality & City unit',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-08',
  },
  {
    id: 'V17',
    indicatorSq: 'Zëvendësimi gjeneracional (15–24 për 100 të moshës 55–64)',
    indicatorEn: 'Generational replacement (15–24 per 100 aged 55–64)',
    value: '73.1 për 100',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-10',
  },
  {
    id: 'V18',
    indicatorSq: 'Zëvendësimi i forcës punëtore (20–29 për 100 të moshës 60–69)',
    indicatorEn: 'Workforce replacement (20–29 per 100 aged 60–69)',
    value: '74.2 për 100',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-10',
  },
  {
    id: 'V19',
    indicatorSq: 'Pesha e fëmijëve 0–14 vjeç',
    indicatorEn: 'Share of children aged 0–14',
    value: '15.7% (16,125 banorë)',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-07',
  },
  {
    id: 'V20',
    indicatorSq: 'Gratë 15–49 vjeç & raporti fëmijë 0–4 për 1,000 gra',
    indicatorEn: 'Women aged 15–49 & children 0–4 per 1,000 women',
    value: '20,791 gra · 241.3 / 1,000',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-11',
  },
  {
    id: 'V21',
    indicatorSq: 'Fëmijë të lindur (gra 45–54) & gra 25–34 pa fëmijë',
    indicatorEn: 'Mean children ever born (45–54) & childless women (25–34)',
    value: '2.33 fëmijë · 39.5% pa fëmijë',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Qarqe/Bashki: SHKODRA',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-11',
  },
  {
    id: 'V22',
    indicatorSq: 'Norma e Përgjithshme e Lindshmërisë (GFR) — Qarku',
    indicatorEn: 'General Fertility Rate (GFR) — Prefecture',
    value: '46.7 (2023) · 50.1 (2024)',
    scopeSq: 'Qarku',
    scopeEn: 'Prefecture',
    source: 'INSTAT, Statistikat Demografike Rajonale',
    referenceDate: '2023–2024',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-11',
  },
  {
    id: 'V23',
    indicatorSq: 'Lindjet dhe vdekjet — Qarku Shkodër (2013 vs 2024)',
    indicatorEn: 'Births and deaths — Shkodër Prefecture (2013 vs 2024)',
    value: '2,412 / 1,741 (2013) → 1,509 / 1,742 (2024)',
    scopeSq: 'Qarku',
    scopeEn: 'Prefecture',
    source: 'INSTAT, Statistikat e Lëvizjes Natyrore',
    referenceDate: '2013–2024',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-14',
  },
  {
    id: 'V24',
    indicatorSq: 'Shtesa natyrore — Qarku & Bashkia (2024)',
    indicatorEn: 'Natural change — Prefecture & Municipality (2024)',
    value: '−233 (Qarku 2024) · −184 (Bashkia 2024)',
    scopeSq: 'Qarku & Bashkia (ndaras)',
    scopeEn: 'Prefecture & Municipality (separate)',
    source: 'INSTAT & INSTAT GeoData 2024 (+497 në Qark në 2014)',
    referenceDate: '2024',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-14',
  },
  {
    id: 'V25',
    indicatorSq: 'Jetëgjatësia në lindje (Veri 2024) & HALE kombëtare (2023)',
    indicatorEn: 'Life expectancy at birth (Northern 2024) & national HALE (2023)',
    value: '79.2 vjet (M 77.4 / F 81.1) · HALE 68.3',
    scopeSq: 'Rajoni Verior / Shqipëri kombëtare',
    scopeEn: 'Northern region / Albania national',
    source: 'INSTAT 2024; WHO 2023 (Shqipëri, kombëtare)',
    referenceDate: '2023–2024',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-15',
  },
  {
    id: 'V26',
    indicatorSq: 'Shtetësia — Bashkia Shkodër',
    indicatorEn: 'Citizenship — Shkodër Municipality',
    value: '102,010 shqiptare · 424 të huaj/pa shtetësi (0.41%)',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Qarqe/Bashki: SHKODRA',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-16',
  },
  {
    id: 'V27',
    indicatorSq: 'Vendlindja — Bashkia Shkodër',
    indicatorEn: 'Place of birth — Shkodër Municipality',
    value: '92,334 Qarku Shkodër · 8,789 qark tjetër · 1,311 jashtë vendit',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Qarqe/Bashki: SHKODRA',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-16',
  },
  {
    id: 'V28',
    indicatorSq: 'Të kthyerit që nga 2011 dhe në 2023 — Bashkia',
    indicatorEn: 'Returnees since 2011 and in 2023 — Municipality',
    value: '4,058 që nga 2011 · 967 në 2023',
    scopeSq: 'Bashkia',
    scopeEn: 'Municipality',
    source: 'INSTAT Census 2023, Qarqe/Bashki: SHKODRA',
    referenceDate: '18.09.2023',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-17',
  },
  {
    id: 'V29',
    indicatorSq: 'Migracioni neto — Qarku Shkodër (Eurostat)',
    indicatorEn: 'Net migration rate — Shkodër Prefecture (Eurostat)',
    value: '≈ −18.3‰ (2021–22) · −23.3‰ (2024)',
    scopeSq: 'Qarku',
    scopeEn: 'Prefecture',
    source: 'Eurostat demo_r_gind3 (vlera 2023 është artefakt ri-bazimi)',
    referenceDate: '2021–2024',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-17, DR-20',
  },
  {
    id: 'V30',
    indicatorSq: 'Qendra urbane e modeluar GHSL (1990–2025)',
    indicatorEn: 'GHSL modelled urban centre (1990–2025)',
    value: '79,602 (1990) → 88,853 (2000) → 77,144 (2025)',
    scopeSq: 'Qendër urbane GHSL (e modeluar)',
    scopeEn: 'GHSL urban centre (modelled)',
    source: 'European Commission JRC GHSL (modelim hapësinor 1 km²)',
    referenceDate: '1990–2025',
    provenance: 'E4',
    verdictKey: 'verified_qualified',
    verdictSq: 'Verifikuar me kualifikim',
    verdictEn: 'Verified with qualification',
    discrepancyRef: 'DR-20',
  },
];

export const H01_DISCREPANCY_REGISTER: H01DiscrepancyEntry[] = [
  {
    code: 'DR-01',
    titleSq: 'Ndarja e detyrueshme e 3 fushëveprimeve territoriale (Qytet / Bashki / Qark)',
    titleEn: 'Mandatory separation of 3 territorial scopes (City unit / Municipality / Prefecture)',
    detailSq:
      'Burimet dytësore shpesh ngatërrojnë 61,633 (njësia e qytetit), 102,434 (Bashkia) dhe 154,479 (Qarku). Çdo shifër mban etiketën e saj të saktë territoriale.',
    detailEn:
      'Secondary sources frequently conflate 61,633 (city unit), 102,434 (Municipality) and 154,479 (Prefecture). Every figure keeps its exact territorial label.',
    statusSq: 'I zgjidhur me ndarje fushëveprimi',
    statusEn: 'Resolved via scope separation',
  },
  {
    code: 'DR-02',
    titleSq: 'Sipërfaqja e Bashkisë dhe dendësia e popullsisë (V04 · H01-D5)',
    titleEn: 'Municipality area and population density (V04 · H01-D5)',
    detailSq:
      'V04 kaloi nga evidencë e pamjaftueshme në verifikuar me kusht sipas H01-D5: 117.4/km² mbi tokë (872.71 km²) dhe 112.3–112.4/km² mbi sipërfaqen gjithsej përfshirë ujin (911.35 km²), Grade B · E4. Kualifikim: asnjë burim nuk shpreh me fjalë «tokë kundrejt sipërfaqes gjithsej»; ndarja provohet gjeometrikisht nga vetë poligonet e INSTAT-it.',
    detailEn:
      'V04 moved from insufficient evidence to verified with qualification under H01-D5: 117.4/km² on land (872.71 km²) and 112.3–112.4/km² on total area including water (911.35 km²), Grade B · E4. Qualification: no source states "land vs total" in words; the split is proven geometrically from INSTAT\'s own polygons.',
    statusSq: 'Verifikuar me kusht (H01-D5)',
    statusEn: 'Verified with qualification (H01-D5)',
  },
  {
    code: 'DR-03',
    titleSq: 'Norma vjetore kompound e derivuar vs. vlerësime vjetore intercensore',
    titleEn: 'Derived compound annual rate vs. annual intercensal estimates',
    detailSq:
      '−2.31% në vit (Bashkia) dhe −2.73% në vit (Qarku) derivohen matematikisht nga ndryshimi 12-vjeçar i censusit (135,612 → 102,434) dhe nuk duhet përzier me serinë vjetore të Eurostatit për BE27 (+0.18%/vit — vetëm kontekst).',
    detailEn:
      '−2.31% per year (Municipality) and −2.73% per year (Prefecture) are mathematically derived from the 12-year census change (135,612 → 102,434) and must not be conflated with the Eurostat annual series for EU27 (+0.18%/yr — context only).',
    statusSq: 'E kualifikuar',
    statusEn: 'Qualified',
  },
  {
    code: 'DR-04',
    titleSq: 'Reforma territoriale 2015 (Ligji 115/2014) dhe metoda e censusit',
    titleEn: '2015 territorial reform (Law 115/2014) and census methodology',
    detailSq:
      'Krahasimi 2011→2023 në nivel bashkie bazohet në kufijtë e harmonizuar pas Ligjit 115/2014 dhe në konceptin e vendbanimit të zakonshëm.',
    detailEn:
      'The 2011→2023 municipal comparison relies on post-Law 115/2014 harmonised boundaries and the usual-residence census definition.',
    statusSq: 'E kualifikuar',
    statusEn: 'Qualified',
  },
  {
    code: 'DR-05',
    titleSq: 'Kufijtë e njësive malore (Pult, Shalë, Shosh)',
    titleEn: 'Highland unit boundary check (Pult, Shalë, Shosh)',
    detailSq:
      'Shuma e 11 njësive rakordon saktësisht në 102,434, por kufijtë hapësinorë për Pult (245), Shalë (584) dhe Shosh (90) mbajnë shënimin «kontroll kufiri në pritje».',
    detailEn:
      'The 11 units reconcile exactly to 102,434, but spatial boundaries for Pult (245), Shalë (584) and Shosh (90) carry a "boundary check pending" flag.',
    statusSq: 'Kontroll kufiri në pritje',
    statusEn: 'Boundary check pending',
  },
  {
    code: 'DR-06',
    titleSq: 'Rakordimi i plotë i tabelave gjinore dhe grup-moshave',
    titleEn: 'Full reconciliation of sex and 5-year age-band tables',
    detailSq:
      '77 nga 77 kontrolle rakordimi në Tab. 2.1 p. 84 kaluan pa diferencë (50,225 meshkuj + 52,209 femra = 102,434; raporti 96.2 meshkuj për 100 femra).',
    detailEn:
      '77 of 77 reconciliation checks on Tab. 2.1 p. 84 passed with zero variance (50,225 men + 52,209 women = 102,434; sex ratio 96.2 men per 100 women).',
    statusSq: 'E rakorduar (77/77)',
    statusEn: 'Reconciled (77/77)',
  },
  {
    code: 'DR-07',
    titleSq: 'Indeksi i plakjes në nivel bashkie vs. njësie qyteti',
    titleEn: 'Ageing index at municipality vs. city-unit level',
    detailSq:
      'Indeksi i plakjes është 131.6 për Bashkinë dhe 145.4 për Njësinë e Qytetit; nuk duhet cituar pa emërtimin e nivelit territorial.',
    detailEn:
      'Ageing index stands at 131.6 for the Municipality and 145.4 for the City unit; never cite without stating the territorial level.',
    statusSq: 'E kualifikuar',
    statusEn: 'Qualified',
  },
  {
    code: 'DR-08',
    titleSq: 'Varësia demografike ≠ varësia ekonomike',
    titleEn: 'Demographic dependency ≠ economic dependency',
    detailSq:
      'Raportet 24.8 / 32.6 / 57.4 (Bashkia) janë raporte grup-moshash, jo raporte punësimi apo kontribuesish; varësia ekonomike reale mbetet N/A — e pavlerësueshme.',
    detailEn:
      'Ratios 24.8 / 32.6 / 57.4 (Municipality) are age-group ratios, not employment or contributor ratios; actual economic dependency remains N/A — not assessable.',
    statusSq: 'Kualifikim metodologjik',
    statusEn: 'Methodological qualification',
  },
  {
    code: 'DR-10',
    titleSq: 'Raportet e zëvendësimit gjeneracional (15–24/55–64 dhe 20–29/60–69)',
    titleEn: 'Generational replacement ratios (15–24/55–64 and 20–29/60–69)',
    detailSq:
      'Llogaritur drejtpërdrejt nga 18 grup-moshat e Tab. 2.1 p. 84 (73.1 dhe 74.2 për 100), pa supozime mbi pjesëmarrjen në tregun e punës.',
    detailEn:
      'Computed directly from the 18 age bands of Tab. 2.1 p. 84 (73.1 and 74.2 per 100), with no labour-force participation assumptions.',
    statusSq: 'E kualifikuar',
    statusEn: 'Qualified',
  },
  {
    code: 'DR-11',
    titleSq: 'Mungesa e TFR bashkiake dhe përdorimi i treguesve zëvendësues',
    titleEn: 'Absence of municipal TFR and use of proxy fertility indicators',
    detailSq:
      'TFR në nivel bashkie është N/A — e pavlerësueshme. Raportohen vetëm treguesit e verifikuar të censusit (241.3 fëmijë 0–4/1,000 gra; 2.33 fëmijë gra 45–54; 39.5% gra 25–34 pa fëmijë) dhe GFR e Qarkut.',
    detailEn:
      'Municipal TFR is N/A — not assessable. Only verified census indicators (241.3 children 0–4/1,000 women; 2.33 children women 45–54; 39.5% childless women 25–34) and Prefecture GFR are reported.',
    statusSq: 'TFR mbetet N/A',
    statusEn: 'TFR remains N/A',
  },
  {
    code: 'DR-13',
    titleSq: 'Tërheqja e moshës mediane — shfaqet vetëm mosha mesatare',
    titleEn: 'Withdrawal of median age — mean age only shown',
    detailSq:
      'Për shkak të mungesës së mikro-të-dhënave me moshë njëvjeçare në publikimin e Tabelës 2.1, çdo shifër për moshën mediane është tërhequr. Shfaqet vetëm mosha mesatare e llogaritur nga PARAGON® (≈ 43.0 vjet; intervali i ndjeshmërisë 42.96–43.04).',
    detailEn:
      'Due to the absence of single-year-of-age microdata in published Table 2.1, any median-age figure is withdrawn. Only the PARAGON®-calculated mean age is shown (≈ 43.0 years; sensitivity range 42.96–43.04).',
    statusSq: 'Mosha mediane e tërhequr',
    statusEn: 'Median age withdrawn',
  },
  {
    code: 'DR-14',
    titleSq: 'Shtesa natyrore: Qarku vs. Bashkia dhe seri e paplotë vjetore',
    titleEn: 'Natural change: Prefecture vs. Municipality and incomplete single-year series',
    detailSq:
      'Shtesa natyrore në Qark është negative çdo vit që nga 2020 (−233 në 2024; +497 në 2014). Në nivel bashkie raportohet vetëm −184 për vitin 2024 (INSTAT GeoData); nuk publikohen vlera të tjera njëvjeçare të pambështetura.',
    detailEn:
      'Prefecture natural change has been negative every year since 2020 (−233 in 2024; +497 in 2014). At municipality level only −184 for 2024 (INSTAT GeoData) is shown; no other unsupported single-year values are published.',
    statusSq: 'E kualifikuar',
    statusEn: 'Qualified',
  },
  {
    code: 'DR-15',
    titleSq: 'Jetëgjatësia në nivel rajonal/kombëtar (jo bashkiak)',
    titleEn: 'Life expectancy at regional/national level (not municipal)',
    detailSq:
      '79.2 vjet i përket Rajonit Verior (INSTAT 2024) dhe 68.3 vjet HALE i përket Shqipërisë në nivel kombëtar (WHO 2023); asnjëra nuk është matje bashkiake.',
    detailEn:
      '79.2 years applies to the Northern region (INSTAT 2024) and 68.3 years HALE applies to Albania nationally (WHO 2023); neither is a municipal measurement.',
    statusSq: 'Kualifikim fushëveprimi',
    statusEn: 'Scope qualification',
  },
  {
    code: 'DR-16',
    titleSq: 'Klasifikimi i shtetësisë dhe vendlindjes në Census 2023',
    titleEn: 'Citizenship and place-of-birth classification in Census 2023',
    detailSq:
      'Të dhënat mbulojnë popullsinë rezidente të Bashkisë (102,434); banorët e lindur jashtë vendit (1,311) përfshijnë edhe shtetas shqiptarë të kthyer me fëmijë të lindur jashtë.',
    detailEn:
      'Data cover Municipality resident population (102,434); residents born abroad (1,311) include returning Albanian citizens and children born abroad.',
    statusSq: 'E kualifikuar',
    statusEn: 'Qualified',
  },
  {
    code: 'DR-17',
    titleSq: 'Artefakti i ri-bazimit 2023 në serinë e migracionit neto (Eurostat)',
    titleEn: '2023 re-basing artefact in Eurostat net-migration series',
    detailSq:
      'Vlera e vitit 2023 për migracionin neto të Qarkut në Eurostat pasqyron rregullimin teknik të ri-bazimit pas Censusit 2023 dhe nuk përdoret si fluks real vjetor; raportohen 2021–22 (≈ −18.3‰) dhe 2024 (−23.3‰).',
    detailEn:
      'The 2023 Prefecture net-migration value in Eurostat reflects the post-Census-2023 technical re-basing adjustment and is not used as an actual annual flow; 2021–22 (≈ −18.3‰) and 2024 (−23.3‰) are reported.',
    statusSq: 'Artefakt i izoluar',
    statusEn: 'Artefact isolated',
  },
  {
    code: 'DR-20',
    titleSq: 'Ndërprerjet e serive kohore (2020 dendësia Eurostat, 2023 ri-bazimi, GHSL i modeluar)',
    titleEn: 'Time-series breaks (2020 Eurostat density break, 2023 re-basing, GHSL modelled)',
    detailSq:
      'Shifrat para dhe pas ri-bazimit 2023 nuk krahasohen drejtpërdrejt; seria GHSL (1990–2025) është modelim hapësinor dhe vizatohet si vijë e ndërprerë e ndarë nga kufijtë administrativë.',
    detailEn:
      'Pre- and post-2023 re-basing figures are not directly comparable; the GHSL series (1990–2025) is spatially modelled and plotted as a separate dashed line.',
    statusSq: 'Ndërprerje të shënuara në grafik',
    statusEn: 'Breaks annotated on chart',
  },
  {
    code: 'DR-28',
    titleSq: 'Ndarja gjeometrike e poligoneve të INSTAT (H01-D5) dhe kufijtë kadastralë',
    titleEn: 'Geometric split of INSTAT polygons (H01-D5) and cadastral boundaries',
    detailSq:
      'Për V04, ndarja 872.71 km² (tokë → 117.4/km²) kundrejt 911.35 km² (gjithsej përfshirë ujin → 112.3–112.4/km²) u provua gjeometrikisht nga vetë poligonet e INSTAT-it (H01-D5; Grade B · E4), duke e kaluar V04 në «Verifikuar me kusht» (VQ 30, IE 0). Kufijtë kadastralë për Pult/Shalë/Shosh mbeten me kontroll në pritje.',
    detailEn:
      'For V04, the split between 872.71 km² (land → 117.4/km²) and 911.35 km² (total including water → 112.3–112.4/km²) was proven geometrically from INSTAT\'s own polygons (H01-D5; Grade B · E4), moving V04 to "Verified with qualification" (VQ 30, IE 0). Cadastral boundary checks for Pult/Shalë/Shosh remain pending.',
    statusSq: 'V04 i verifikuar me kusht (H01-D5)',
    statusEn: 'V04 verified with qualification (H01-D5)',
  },
];

// B5 — Population pyramid (exact 18 five-year groups, Tab. 2.1 p. 84)
export const H01_PYRAMID_BANDS: H01PyramidBand[] = [
  { ageGroup: '0–4', total: 5017, men: 2644, women: 2373 },
  { ageGroup: '5–9', total: 5466, men: 2839, women: 2627 },
  { ageGroup: '10–14', total: 5642, men: 2909, women: 2733 },
  { ageGroup: '15–19', total: 6120, men: 3051, women: 3069 },
  { ageGroup: '20–24', total: 5985, men: 2920, women: 3065 },
  { ageGroup: '25–29', total: 6121, men: 3083, women: 3038 },
  { ageGroup: '30–34', total: 6179, men: 3254, women: 2925 },
  { ageGroup: '35–39', total: 5752, men: 2973, women: 2779 },
  { ageGroup: '40–44', total: 5288, men: 2528, women: 2760 },
  { ageGroup: '45–49', total: 5832, men: 2677, women: 3155 },
  { ageGroup: '50–54', total: 7250, men: 3222, women: 4028 },
  { ageGroup: '55–59', total: 7793, men: 3743, women: 4050 },
  { ageGroup: '60–64', total: 8772, men: 4158, women: 4614 },
  { ageGroup: '65–69', total: 7540, men: 3712, women: 3828 },
  { ageGroup: '70–74', total: 5451, men: 2673, women: 2778 },
  { ageGroup: '75–79', total: 3897, men: 1876, women: 2021 },
  { ageGroup: '80–84', total: 2755, men: 1281, women: 1474 },
  { ageGroup: '85+', total: 1574, men: 682, women: 892 },
];

export const H01_PYRAMID_TOTALS = {
  total: 102434,
  men: 50225,
  women: 52209,
  sexRatio: '96.2',
  reconciliationBadgeSq: '77 nga 77 kontrolle rakordimi të kaluara',
  reconciliationBadgeEn: '77 of 77 reconciliation checks passed',
  source: 'INSTAT, Census 2023, Qarqe/Bashki: SHKODRA, Tab. 2.1, p. 84',
  provenance: 'E4',
};

// B6 — DEM02 Generational structure, age ratios & comparator ageing
export const H01_AGE_RATIOS: H01AgeRatioRow[] = [
  {
    id: 'ageing',
    indicatorSq: 'Indeksi i plakjes (65+ për 100 fëmijë 0–14)',
    indicatorEn: 'Ageing index (65+ per 100 children 0–14)',
    municipality: '131.6',
    cityUnit: '145.4',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    provenance: 'E4',
  },
  {
    id: 'youth-dep',
    indicatorSq: 'Raporti i varësisë së të rinjve (0–14 për 100 të moshës 15–64)',
    indicatorEn: 'Youth dependency ratio (0–14 per 100 aged 15–64)',
    municipality: '24.8',
    cityUnit: '23.3',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    provenance: 'E4',
  },
  {
    id: 'old-age-dep',
    indicatorSq: 'Raporti i varësisë së të moshuarve (65+ për 100 të moshës 15–64)',
    indicatorEn: 'Old-age dependency ratio (65+ per 100 aged 15–64)',
    municipality: '32.6',
    cityUnit: '33.9',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    provenance: 'E4',
  },
  {
    id: 'total-dep',
    indicatorSq: 'Raporti total i varësisë demografike (0–14 & 65+ për 100 të moshës 15–64)',
    indicatorEn: 'Total demographic dependency ratio (0–14 & 65+ per 100 aged 15–64)',
    municipality: '57.4',
    cityUnit: '57.2',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 3.1 p. 108',
    provenance: 'E4',
  },
];

export const H01_COMPARATOR_AGEING: H01ComparatorAgeingRow[] = [
  {
    city: 'Shkodër',
    countrySq: 'Shqipëri (Bashkia)',
    countryEn: 'Albania (Municipality)',
    ageingIndex: '131.6',
    oldAgeDep: '32.6',
    youthDep: '24.8',
    qualificationSq: 'Referenca bazë · Census 2023',
    qualificationEn: 'Baseline reference · Census 2023',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84',
    provenance: 'E4',
  },
  {
    city: 'Lezhë',
    countrySq: 'Shqipëri (Bashkia)',
    countryEn: 'Albania (Municipality)',
    ageingIndex: '120.2',
    oldAgeDep: '31.5',
    youthDep: '26.2',
    qualificationSq: 'Përputhje e plotë · Census 2023',
    qualificationEn: 'Full match · Census 2023',
    source: 'INSTAT Census 2023, Qarqe/Bashki: LEZHA',
    provenance: 'E4',
  },
  {
    city: 'Elbasan',
    countrySq: 'Shqipëri (Bashkia)',
    countryEn: 'Albania (Municipality)',
    ageingIndex: '123.8',
    oldAgeDep: '29.2',
    youthDep: '23.6',
    qualificationSq: 'Përputhje e plotë · Census 2023',
    qualificationEn: 'Full match · Census 2023',
    source: 'INSTAT Census 2023, Qarqe/Bashki: ELBASANI',
    provenance: 'E4',
  },
  {
    city: 'Korçë',
    countrySq: 'Shqipëri (Bashkia)',
    countryEn: 'Albania (Municipality)',
    ageingIndex: '193.7',
    oldAgeDep: '41.0',
    youthDep: '21.2',
    qualificationSq: 'Kontekst kombëtar · Census 2023',
    qualificationEn: 'National context · Census 2023',
    source: 'INSTAT Census 2023, Qarqe/Bashki: KORÇA',
    provenance: 'E4',
  },
  {
    city: 'Nikšić',
    countrySq: 'Mali i Zi (Komuna)',
    countryEn: 'Montenegro (Municipality)',
    ageingIndex: '112.8',
    oldAgeDep: '29.0',
    youthDep: '25.7',
    qualificationSq: 'I kualifikuar (kufij/burim tjetër kombëtar) · Census 2023',
    qualificationEn: 'Qualified (different national boundary/source) · Census 2023',
    source: 'MONSTAT Census 2023',
    provenance: 'E4',
  },
  {
    city: 'Ptuj',
    countrySq: 'Slloveni (Komuna)',
    countryEn: 'Slovenia (Municipality)',
    ageingIndex: '≈ 173',
    oldAgeDep: '36.6',
    youthDep: '21.1',
    qualificationSq: 'I kualifikuar (komunë BE / kufij tjetër)',
    qualificationEn: 'Qualified (EU municipality / different boundaries)',
    source: 'SURS / Eurostat',
    provenance: 'E4',
  },
  {
    city: 'Struga & qytete të tjera të direktivës / other directive cities',
    countrySq: 'Maqedonia e Veriut / Rajoni',
    countryEn: 'North Macedonia / Region',
    ageingIndex: 'N/A',
    oldAgeDep: 'N/A',
    youthDep: 'N/A',
    qualificationSq: 'N/A — e pavlerësueshme (të dhëna të pakrahasueshme ose të paekstraktuara)',
    qualificationEn: 'N/A — not assessable (unextracted or non-comparable age structure)',
    source: 'Në pritje të ekstraktimit zyrtar',
    provenance: 'E4',
  },
];

// B8 — Longitudinal series 1990–2026 (strictly separate lines per scope, never joined across scopes)
export const H01_LONGITUDINAL_SERIES: H01LongitudinalSeries[] = [
  {
    id: 'prefecture-census',
    nameSq: 'Qarku Shkodër — Census (2011, 2023)',
    nameEn: 'Shkodër Prefecture — Census (2011, 2023)',
    scopeSq: 'Qarku / Prefecture (Census)',
    scopeEn: 'Prefecture census',
    color: '#2F384B',
    points: [
      { year: 2011, value: 215347, source: 'INSTAT Census 2011', provenance: 'E4' },
      { year: 2023, value: 154479, source: 'INSTAT Census 2023, S1 p. 9', provenance: 'E4' },
    ],
    changeNoteSq: '−28.3% (2011 → 2023)',
    changeNoteEn: '−28.3% (2011 → 2023)',
  },
  {
    id: 'prefecture-eurostat-pre',
    nameSq: 'Qarku Shkodër — Eurostat 1 Jan (para ri-bazimit: 2014–2023)',
    nameEn: 'Shkodër Prefecture — Eurostat 1 Jan (pre-re-basing: 2014–2023)',
    scopeSq: 'Qarku / Prefecture (Eurostat 1 Jan, para ri-bazimit)',
    scopeEn: 'Prefecture Eurostat 1 Jan (pre-re-basing)',
    color: '#64748B',
    points: [
      { year: 2014, value: 208952, source: 'Eurostat demo_r_pjangrp3 (1 Jan 2014)', provenance: 'E4' },
      { year: 2020, value: 172686, source: 'Eurostat demo_r_pjangrp3 (1 Jan 2020)', provenance: 'E4' },
      { year: 2023, value: 157816, source: 'Eurostat demo_r_pjangrp3 (1 Jan 2023)', provenance: 'E4' },
    ],
  },
  {
    id: 'prefecture-eurostat-post',
    nameSq: 'Qarku Shkodër — Eurostat 1 Jan (pas ri-bazimit: 2024–2025)',
    nameEn: 'Shkodër Prefecture — Eurostat 1 Jan (post-re-basing: 2024–2025)',
    scopeSq: 'Qarku / Prefecture (Eurostat 1 Jan, pas ri-bazimit)',
    scopeEn: 'Prefecture Eurostat 1 Jan (post-re-basing)',
    color: '#475569',
    points: [
      { year: 2024, value: 153253, source: 'Eurostat demo_r_pjangrp3 (1 Jan 2024)', provenance: 'E4' },
      { year: 2025, value: 149496, source: 'Eurostat demo_r_pjangrp3 (1 Jan 2025)', provenance: 'E4' },
    ],
  },
  {
    id: 'municipality-census',
    nameSq: 'Bashkia Shkodër — Census (2011, 2023)',
    nameEn: 'Shkodër Municipality — Census (2011, 2023)',
    scopeSq: 'Bashkia / Municipality (Census)',
    scopeEn: 'Municipality census',
    color: '#009AE4',
    points: [
      { year: 2011, value: 135612, source: 'INSTAT Census 2011 (kufij të harmonizuar)', provenance: 'E4' },
      { year: 2023, value: 102434, source: 'INSTAT Census 2023, Tab. 2.2 p. 85', provenance: 'E4' },
    ],
    changeNoteSq: '−24.5% (12-vjeçar) · ≈ −2.3% / vit kompound',
    changeNoteEn: '−24.5% (12-year) · ≈ −2.3% / yr compound',
  },
  {
    id: 'city-census',
    nameSq: 'Njësia e qytetit Shkodër — Census (2011, 2023)',
    nameEn: 'Shkodër City Administrative Unit — Census (2011, 2023)',
    scopeSq: 'Njësia e qytetit / City unit (Census)',
    scopeEn: 'City unit census',
    color: '#0284C7',
    points: [
      { year: 2011, value: 77075, source: 'INSTAT Census 2011', provenance: 'E4' },
      { year: 2023, value: 61633, source: 'INSTAT Census 2023, Tab. 3.1 p. 108', provenance: 'E4' },
    ],
    changeNoteSq: '−20.0% (2011 → 2023)',
    changeNoteEn: '−20.0% (2011 → 2023)',
  },
  {
    id: 'ghsl-urban',
    nameSq: 'Qendra urbane GHSL — e modeluar (1990–2025)',
    nameEn: 'GHSL urban centre — modelled (1990–2025)',
    scopeSq: 'GHSL (e modeluar / modelled)',
    scopeEn: 'GHSL modelled urban centre',
    color: '#334155',
    dashed: true,
    points: [
      { year: 1990, value: 79602, source: 'JRC GHSL 1990 (modeluar)', provenance: 'E4' },
      { year: 2000, value: 88853, source: 'JRC GHSL 2000 (modeluar)', provenance: 'E4' },
      { year: 2010, value: 85803, source: 'JRC GHSL 2010 (modeluar)', provenance: 'E4' },
      { year: 2020, value: 82511, source: 'JRC GHSL 2020 (modeluar)', provenance: 'E4' },
      { year: 2025, value: 77144, source: 'JRC GHSL 2025 (modeluar)', provenance: 'E4' },
    ],
  },
];

// B9 — Comparator cities (NO ranking, NO peer set chosen, NO better/worse colours)
export const H01_COMPARATOR_MATCH_TABLE: H01ComparatorMatchRow[] = [
  {
    city: 'Lezhë',
    countrySq: 'Shqipëri',
    countryEn: 'Albania',
    matchTypeSq: 'Përputhje e plotë',
    matchTypeEn: 'Full match',
    basisSq:
      'I njëjti kuadër ligjor (Ligji 115/2014), i njëjti Census 2023 INSTAT dhe e njëjta metodologji e banimit të zakonshëm në nivel bashkie.',
    basisEn:
      'Same legal framework (Law 115/2014), same INSTAT 2023 Census and identical usual-residence municipal methodology.',
  },
  {
    city: 'Elbasan',
    countrySq: 'Shqipëri',
    countryEn: 'Albania',
    matchTypeSq: 'Përputhje e plotë',
    matchTypeEn: 'Full match',
    basisSq:
      'I njëjti kuadër ligjor (Ligji 115/2014), qendër rajonale bashkiake e madhësisë së krahasueshme me të dhëna të plota INSTAT Census 2023.',
    basisEn:
      'Same legal framework (Law 115/2014), comparable regional municipal centre with complete INSTAT 2023 Census tables.',
  },
  {
    city: 'Struga',
    countrySq: 'Maqedonia e Veriut',
    countryEn: 'North Macedonia',
    matchTypeSq: 'Përputhje e pjesshme',
    matchTypeEn: 'Partial match',
    basisSq:
      'Qytet rajonal ndërkufitar me profil të ngjashëm demografik, por me vit tjetër censusi (2021) dhe përkufizim të ndryshëm komunal.',
    basisEn:
      'Cross-border regional town with comparable demographic profile, but different census year (2021) and municipal boundary definition.',
  },
  {
    city: 'Nikšić',
    countrySq: 'Mali i Zi',
    countryEn: 'Montenegro',
    matchTypeSq: 'Përputhje e pjesshme',
    matchTypeEn: 'Partial match',
    basisSq:
      'Komunë fqinje me Census 2023 (MONSTAT) dhe dinamikë të ngjashme emigracioni, por me juridiksion dhe kufij komunalë të ndryshëm.',
    basisEn:
      'Neighbouring municipality with 2023 Census (MONSTAT) and similar out-migration dynamics, but distinct jurisdiction and municipal boundaries.',
  },
];

export const H01_GHSL_COMPARATORS: H01GhslCityRow[] = [
  { city: 'Shkodër', countrySq: 'Shqipëri', countryEn: 'Albania', population2025: 77144, noteSq: 'Referenca bazë (GHSL e modeluar)', noteEn: 'Baseline reference (GHSL modelled)' },
  { city: 'Elbasan', countrySq: 'Shqipëri', countryEn: 'Albania', population2025: 68429, noteSq: 'Qendër urbane GHSL 2025', noteEn: 'GHSL 2025 urban centre' },
  { city: 'Nikšić', countrySq: 'Mali i Zi', countryEn: 'Montenegro', population2025: 52875, noteSq: 'Qendër urbane GHSL 2025', noteEn: 'GHSL 2025 urban centre' },
  { city: 'Bitola', countrySq: 'Maqedonia e Veriut', countryEn: 'North Macedonia', population2025: 59416, noteSq: 'Qendër urbane GHSL 2025', noteEn: 'GHSL 2025 urban centre' },
  { city: 'Ioannina', countrySq: 'Greqi', countryEn: 'Greece', population2025: 94900, noteSq: 'Qendër urbane GHSL 2025', noteEn: 'GHSL 2025 urban centre' },
  { city: 'Klagenfurt', countrySq: 'Austri', countryEn: 'Austria', population2025: 80261, noteSq: 'Qendër urbane GHSL 2025', noteEn: 'GHSL 2025 urban centre' },
  { city: 'Olomouc', countrySq: 'Çeki', countryEn: 'Czechia', population2025: 82848, noteSq: 'Qendër urbane GHSL 2025', noteEn: 'GHSL 2025 urban centre' },
];

export const H01_NON_GHSL_COMPARATORS: H01NonGhslCityRow[] = [
  { city: 'Lezhë', countrySq: 'Shqipëri', countryEn: 'Albania', censusYear: '2023', population: '51,354', scopeSq: 'Bashkia (INSTAT)', scopeEn: 'Municipality (INSTAT)' },
  { city: 'Elbasan (bashkia / municipality)', countrySq: 'Shqipëri', countryEn: 'Albania', censusYear: '2023', population: '115,101', scopeSq: 'Bashkia (INSTAT)', scopeEn: 'Municipality (INSTAT)' },
  { city: 'Korçë', countrySq: 'Shqipëri', countryEn: 'Albania', censusYear: '2023', population: '60,754', scopeSq: 'Bashkia (INSTAT)', scopeEn: 'Municipality (INSTAT)' },
  { city: 'Struga', countrySq: 'Maqedonia e Veriut', countryEn: 'North Macedonia', censusYear: '2021', population: '50,980', scopeSq: 'Komuna (SSO 2021)', scopeEn: 'Municipality (SSO 2021)' },
  { city: 'Ohrid', countrySq: 'Maqedonia e Veriut', countryEn: 'North Macedonia', censusYear: '2021', population: '51,428', scopeSq: 'Komuna (SSO 2021)', scopeEn: 'Municipality (SSO 2021)' },
  { city: 'Nikšić', countrySq: 'Mali i Zi', countryEn: 'Montenegro', censusYear: '2023', population: '65,705', scopeSq: 'Komuna (MONSTAT 2023)', scopeEn: 'Municipality (MONSTAT 2023)' },
];

// B10 — Sources and limitations
export const H01_SOURCES_LIST = [
  {
    code: 'SRC-01',
    titleSq: 'INSTAT — Censusi i Popullsisë dhe Banesave 2023, Qarqe/Bashki: SHKODRA (Tab. 2.1 p. 84, Tab. 2.2 p. 85, Tab. 3.1 p. 108, S1 p. 9)',
    titleEn: 'INSTAT — Population and Housing Census 2023, Prefectures/Municipalities: SHKODRA (Tab. 2.1 p. 84, Tab. 2.2 p. 85, Tab. 3.1 p. 108, S1 p. 9)',
    grade: 'E4',
  },
  {
    code: 'SRC-02',
    titleSq: 'INSTAT — Censusi i Popullsisë dhe Banesave 2011 (seritë e harmonizuara pas Ligjit 115/2014)',
    titleEn: 'INSTAT — Population and Housing Census 2011 (harmonised series following Law 115/2014)',
    grade: 'E4',
  },
  {
    code: 'SRC-03',
    titleSq: 'INSTAT — Statistikat e Lëvizjes Natyrore (lindje, vdekje, GFR), Jetëgjatësia Rajonale 2024 dhe INSTAT GeoData',
    titleEn: 'INSTAT — Vital Statistics (births, deaths, GFR), Regional Life Expectancy 2024 and INSTAT GeoData',
    grade: 'E4',
  },
  {
    code: 'SRC-04',
    titleSq: 'Eurostat — Popullsia më 1 Janar (demo_r_pjangrp3), Migracioni neto i Qarkut (demo_r_gind3) dhe EU27 (demo_gind)',
    titleEn: 'Eurostat — Population on 1 January (demo_r_pjangrp3), Prefecture net migration (demo_r_gind3) and EU27 (demo_gind)',
    grade: 'E4',
  },
  {
    code: 'SRC-05',
    titleSq: 'Komisioni Evropian JRC — Global Human Settlement Layer (GHSL, qendra urbane të modeluara 1990–2025)',
    titleEn: 'European Commission JRC — Global Human Settlement Layer (GHSL, modelled urban centres 1990–2025)',
    grade: 'E4',
  },
  {
    code: 'SRC-06',
    titleSq: 'OBSH / WHO — Jetëgjatësia e shëndetshme në lindje (HALE, Shqipëri, kombëtare, 2023); MONSTAT (2023); SSO (2021); SURS',
    titleEn: 'WHO — Healthy life expectancy at birth (HALE, Albania, national, 2023); MONSTAT (2023); SSO (2021); SURS',
    grade: 'E4',
  },
];

// B7 — Verified frozen v1.0 cohort-survival net migration residual (Eurostat NUTS3 AL015, Qarku Shkodër, 2015→2025)
export const H01_COHORT_SURVIVAL_MIGRATION = {
  scopeSq: 'Qarku Shkodër (NUTS3 AL015)',
  scopeEn: 'Shkodër County (NUTS3 AL015)',
  period: '2015–2025',
  source: 'Eurostat NUTS3 AL015 (modeli kohortë-mbijetesë / cohort-survival model)',
  provenance: 'E4',
  summarySq:
    'Bilanci neto i migracionit (modeli kohortë-mbijetesë, Eurostat AL015, Qarku Shkodër, 2015–2025): −54,062 banorë; 64.1% (−34,671) në moshën 15–39 vjeç; 83.3% (−45,045) në moshën e punës 15–64 vjeç; norma mesatare vjetore e pastër −15.51‰ (duke përjashtuar thyerjen e ribazimit të Censusit 2023).',
  summaryEn:
    'Net migration residual (cohort-survival model, Eurostat AL015, Shkodër County, 2015–2025): −54,062 residents; 64.1% (−34,671) aged 15–39; 83.3% (−45,045) working age 15–64; clean annual mean rate −15.51‰ (excluding the 2023 census-rebase break).',
  metrics: [
    {
      id: 'residual-total',
      labelSq: 'Bilanci neto (2015–2025)',
      labelEn: 'Net migration residual (2015–2025)',
      value: '−54,062',
    },
    {
      id: 'aged-15-39',
      labelSq: 'Mosha 15–39 vjeç',
      labelEn: 'Aged 15–39',
      value: '64.1% (−34,671)',
    },
    {
      id: 'aged-15-64',
      labelSq: 'Mosha e punës 15–64 vjeç',
      labelEn: 'Working age 15–64',
      value: '83.3% (−45,045)',
    },
    {
      id: 'clean-annual-rate',
      labelSq: 'Norma mesatare vjetore e pastër',
      labelEn: 'Clean annual mean rate',
      value: '−15.51‰',
    },
  ],
} as const;

