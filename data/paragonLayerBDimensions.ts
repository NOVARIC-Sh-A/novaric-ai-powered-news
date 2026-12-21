// Layer B dimension register B01–B08. Inventory counts only — never scores or weights.

export interface LayerBGap {
  sq: string;
  en: string;
  badge: 'not_determinable' | 'awaiting_primary_data';
}

export interface LayerBIndicator {
  code: string;
  sq: string;
  en: string;
  verification: string;
}

export interface LayerBDimension {
  id: 'B01' | 'B02' | 'B03' | 'B04' | 'B05' | 'B06' | 'B07' | 'B08';
  titleSq: string;
  titleEn: string;
  driverSummarySq: string;
  driverSummaryEn: string;
  drivers: string;
  requirementSq: string;
  requirementEn: string;
  scopeSq: string;
  scopeEn: string;
  gaps: LayerBGap[];
  indicators: LayerBIndicator[];
  disclosureSq?: string;
  disclosureEn?: string;
}

export const LAYER_B_CORE_RULE = {
  sq: 'Shtresa B përshkruan kapacitetin e lidershipit që kërkon Habitati, JO kapacitetin e ndonjë individi. Mos supozo se performanca institucionale vendos automatikisht kompetencën individuale të lidershipit.',
  en: 'Layer B describes the leadership capability required by the Habitat, NOT any individual’s capability. Do not assume institutional performance automatically establishes individual leadership competence.',
} as const;

export const LAYER_B_INVENTORY = {
  sq: 'Numërime inventari vetëm — JO pikë ose pesha: 75 zëra drejtues të ngrirë të Shtresës A (5 H01 + 7 H02 + 63 zëra VQ H03–H10; 0 zëra NIC/IE/GI) të hartëzuara në 145 lidhje cilësore H→B në 8 dimensione (B01–B08), të çiftuara me 33 tregues institucionalë të vëzhgueshëm verifikimi (P7-05).',
  en: 'Inventory counts only — NOT scores or weights: 75 frozen Layer A driver items (5 H01 + 7 H02 + 63 H03–H10 VQ items; 0 NIC/IE/GI items) mapped to 145 qualitative H→B links across 8 dimensions (B01–B08), paired with 33 institutional observable verification indicators (P7-05).',
} as const;

export const LAYER_B_VERIFICATION_HIERARCHY = [
  {
    code: 'V1',
    sq: 'Regjistra zyrtarë parësorë (INSTAT, raportet PBA/12M të Bashkisë Shkodër, vendimet e këshillit).',
    en: 'Primary official records (INSTAT, Bashkia Shkodër PBA/12M reports, council decisions).',
  },
  {
    code: 'V2',
    sq: 'Mbikëqyrje e pavarur institucionale (KLSH, KMSHC, Prefekti; raportet ODIHR klasifikohen si raporte vëzhguesish, jo vendime gjyqësore).',
    en: 'Independent institutional oversight (KLSH, KMSHC, Prefect; ODIHR reports classified as observer reports, not court rulings).',
  },
  {
    code: 'V3',
    sq: 'Regjistra zyrtarë ndërkombëtarë/partnerësh (UNESCO, Ramsar, CEMS, ReLOaD3).',
    en: 'Official international/partner records (UNESCO, Ramsar, CEMS, ReLOaD3).',
  },
] as const;

export const LAYER_B_DIMENSIONS: LayerBDimension[] = [
  {
    id: 'B01',
    titleSq: 'Formimi intelektual',
    titleEn: 'Intellectual formation',
    driverSummarySq: '21 zëra, 8 fusha — numërim inventari, jo pikë.',
    driverSummaryEn: '21 items, 8 domains — inventory count, not a score.',
    drivers:
      'H01: M1, M2a · H02: H02-a, H02-d, H02-g · H03 (VQ): H03-01, 02, 03, 11 · H04 (VQ): H04-03, 07, 08, 09 · H05 (VQ): H05-01 · H07 (VQ): H07-07 · H08 (VQ): H08-02, 04, 06, 07, 08 · H10 (VQ): H10-07.',
    requirementSq:
      'Aftësia për të lexuar saktë evidencën zyrtare demografike, arsimore, fiskale dhe mjedisore dhe për të bazuar vendimet mbi të — duke dalluar të vëzhguarën nga e vlerësuara (M2a), qarkun nga bashkia (H02-a, H03-11, H04-07…09, H05-01), planin nga realizimi (H08-02), emetimet e modeluara nga përqendrimet e matura (H07-07), dhe raportet fiskale me baza të ndryshme (H08-06).',
    requirementEn:
      'Ability to read official demographic, educational, fiscal and environmental evidence accurately and base decisions on it — distinguishing observed vs estimated (M2a), qark vs municipality (H02-a, H03-11, H04-07…09, H05-01), plan vs outturn (H08-02), modelled emissions vs measured concentrations (H07-07), and different-basis fiscal ratios (H08-06).',
    scopeSq:
      'Leximi institucional i statistikave zyrtare, dallimi i shtrirjeve territoriale dhe fiskale, dhe kërkesat formale për të dhëna që mungojnë.',
    scopeEn:
      'Institutional reading of official statistics, distinction of territorial and fiscal scopes, and formal requests for missing data.',
    gaps: [
      {
        sq: 'Niveli i punësimit bashkiak (H02-a)',
        en: 'Municipal employment level (H02-a)',
        badge: 'not_determinable',
      },
      {
        sq: 'H03-16…20, H04-20',
        en: 'H03-16…20, H04-20',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'Vlera e referencës B01',
        en: 'B01 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B01-I1',
        sq: 'Dokumente strategjie/buxheti që citojnë të dhëna zyrtare me burim, vit dhe shtrirje.',
        en: 'Strategy/budget documents citing official data with source, year and scope.',
        verification: 'V1',
      },
      {
        code: 'B01-I2',
        sq: 'Dallim i qartë plan/realizim dhe qark/bashki.',
        en: 'Explicit plan/outturn and qark/municipality distinction.',
        verification: 'V1',
      },
      {
        code: 'B01-I3',
        sq: 'Kërkesa formale për të dhëna që mungojnë drejt INSTAT.',
        en: 'Formal requests for missing data to INSTAT.',
        verification: 'V1',
      },
      {
        code: 'B01-I4',
        sq: 'Rishikim i dokumentuar i vendimit pas evidencës së re.',
        en: 'Documented decision revision after new evidence.',
        verification: 'V1',
      },
    ],
  },
  {
    id: 'B02',
    titleSq: 'Integriteti moral',
    titleEn: 'Moral integrity',
    driverSummarySq: '5 zëra të listuar, 4 fusha — numërim inventari, jo pikë.',
    driverSummaryEn: '5 listed items, 4 domains — inventory count, not a score.',
    drivers: 'H02: H02-e (FN-H02-1) · H06 (VQ): H06-01, H06-03 · H08 (VQ): H08-09 · H09 (VQ): H09-03.',
    requirementSq:
      'Pajtueshmëri me rregullat dhe standardet, transparencë proaktive (10.5/12), ndjekje e gjetjeve të pajtueshmërisë së KLSH, disiplinë financiare, duke u mbështetur vetëm në evidencë të korroboruar.',
    requirementEn:
      'Rule and standard compliance, proactive transparency (10.5/12), follow-up on KLSH compliance findings, financial discipline, relying only on corroborated evidence.',
    scopeSq:
      'Transparenca proaktive, ndjekja e rekomandimeve të auditimit, deklarimet e interesit dhe përdorimi vetëm i evidencës së korroboruar.',
    scopeEn:
      'Proactive transparency, audit-recommendation follow-up, interest declarations, and use of corroborated evidence only.',
    disclosureSq:
      'Zbulim i gjerësisë së hollë të evidencës (P8-02/P8-03): 5 drejtues të listuar → 4 të dedublikuar (H06-01 = H09-03 është i njëjti zë transparence IDP) → 3 zëra VQ duke përjashtuar shënimin e pakorroboruar E5/C H02-e (FN-H02-1): H06-01/H09-03 (IDP 10.5/12), H06-03 (KLSH 2021–2022, administrata e mëparshme, F-06-4 / D9), dhe H08-09 (vetë-raportim bashkiak). Gjerësia e ngushtë e evidencës pasqyron të dhënat e ngrira të disponueshme, jo rëndësinë e dimensionit.',
    disclosureEn:
      'Thin-Evidence Breadth Disclosure (P8-02/P8-03): 5 listed drivers → 4 deduplicated (H06-01 = H09-03 is the same IDP transparency item) → 3 VQ items excluding uncorroborated E5/C footnote H02-e (FN-H02-1): H06-01/H09-03 (IDP 10.5/12), H06-03 (KLSH 2021–2022, previous administration, F-06-4 / D9), and H08-09 (municipal self-report). Narrow evidence breadth reflects available frozen data, not dimension importance.',
    gaps: [
      {
        sq: 'H02-e (rihyrje vetëm përmes R3-B)',
        en: 'H02-e (re-entry only via R3-B)',
        badge: 'not_determinable',
      },
      {
        sq: 'H09-12, H09-13',
        en: 'H09-12, H09-13',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'Vlera e referencës B02',
        en: 'B02 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B02-I1',
        sq: 'Publikim proaktiv sipas programit të transparencës.',
        en: 'Proactive publication under the transparency programme.',
        verification: 'V1/V2',
      },
      {
        code: 'B02-I2',
        sq: 'Regjistër i ndjekjes së rekomandimeve të KLSH.',
        en: 'KLSH recommendation follow-up register.',
        verification: 'V1/V2',
      },
      {
        code: 'B02-I3',
        sq: 'Deklarime publike interesi dhe trajtim i konfliktit të interesit.',
        en: 'Public interest declarations and conflict-of-interest handling.',
        verification: 'V1/V2',
      },
      {
        code: 'B02-I4',
        sq: 'Vendime gjyqësore përfundimtare ose gjetje administrative të pavarura vetëm siç janë regjistruar.',
        en: 'Final court decisions or independent administrative findings only as recorded.',
        verification: 'V2',
      },
    ],
  },
  {
    id: 'B03',
    titleSq: 'Pjekuria psikologjike',
    titleEn: 'Psychological maturity',
    driverSummarySq: '2 zëra VQ në 1 fushë (H07) — numërim inventari, jo pikë.',
    driverSummaryEn: '2 VQ items in 1 domain (H07) — inventory count, not a score.',
    drivers:
      'H07 (VQ): H07-03 (ekspozimi i modeluar GHSL ndaj përmbytjes 100-vjeçare, vetëm kontekst) dhe H07-09 (aktivizimi i përmbytjes Copernicus CEMS EMSR856, Janar 2026).',
    requirementSq:
      'Sjellje dhe vendimmarrje institucionale e qëndrueshme dhe e matur në situata rreziku dhe emergjence civile.',
    requirementEn:
      'Steady, measured institutional conduct and decision-making in risk and civil-emergency situations.',
    scopeSq:
      'Planet lokale të emergjencës civile, vendimet e dokumentuara të emergjencës dhe komunikimi zyrtar i krizës.',
    scopeEn:
      'Local civil-emergency plans, documented emergency decisions, and official crisis communication.',
    disclosureSq:
      'Zbulim i evidencës së hollë dhe kufi strikt joklinik: vetëm 2 drejtues VQ në 1 fushë (H07): H07-03 (ekspozimi i modeluar GHSL ndaj përmbytjes 100-vjeçare, vetëm kontekst) dhe H07-09 (aktivizimi i përmbytjes Copernicus CEMS EMSR856, Janar 2026). STRIKTËSISHT JOKLINIKE DHE JODIAGNOSTIKE: asnjë test psikologjik, asnjë inferencë klinike, asnjë pretendim patologjie personaliteti; sjellja në krizë është e papërcaktueshme nga të dhënat e Habitatit.',
    disclosureEn:
      'Thin-Evidence & Strict Non-Clinical Disclosure: only 2 VQ drivers in 1 domain (H07): H07-03 (GHSL modelled 100-year flood exposure, context only) and H07-09 (Copernicus CEMS EMSR856 flood activation, January 2026). STRICTLY NON-CLINICAL & NON-DIAGNOSTIC: no psychological test, no clinical inference, no personality-pathology claim; crisis conduct is Not determinable from Habitat data.',
    gaps: [
      {
        sq: 'H07-15 (përmbytjet 2022–2023) është NIC',
        en: 'H07-15 (2022–2023 floods) is NIC',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'Sjellja në krizë dhe vlera e referencës B03',
        en: 'Crisis conduct and B03 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B03-I1',
        sq: 'Plane lokale të emergjencës civile dhe vendime të dokumentuara emergjence.',
        en: 'Local civil-emergency plans and documented emergency decisions.',
        verification: 'V1',
      },
      {
        code: 'B03-I2',
        sq: 'Raporte zyrtare pas-ngjarjes për përmbytjet me mësime të dokumentuara.',
        en: 'Official post-event flood reports with documented lessons.',
        verification: 'V1/V2',
      },
      {
        code: 'B03-I3',
        sq: 'Komunikime publike zyrtare të krizës, të datuara.',
        en: 'Dated official public crisis communications.',
        verification: 'V1',
      },
    ],
  },
  {
    id: 'B04',
    titleSq: 'Kompetenca profesionale',
    titleEn: 'Professional competence',
    driverSummarySq: '35 të listuar / 33 të dedublikuar (H04-01=H07-12 dhe H08-12↔H10-13); 9 fusha — numërim inventari, jo pikë.',
    driverSummaryEn: '35 listed / 33 deduplicated (H04-01=H07-12 and H08-12↔H10-13); 9 domains — inventory count, not a score.',
    drivers:
      'H01: M3, M4 · H02: H02-a, b, c, f · H03 (VQ): H03-04, 06, 08 · H04 (VQ): H04-01, 02, 04, 05 · H05 (VQ): H05-06 · H06 (VQ): H06-02, 03, 05 · H07 (VQ): H07-01…07, 12, 13 · H08 (VQ): H08-01…05, 11, 12 · H10 (VQ): H10-09, 13.',
    requirementSq:
      'Planifikimi, menaxhimi dhe ofrimi i shërbimeve bashkiake, investimeve kapitale dhe buxheteve (shërbime sociale/parashkollore, ujë/kanalizime, programe punësimi, rrjeti i muzeve H05-06 = 12,500, planifikim urban, ekzekutim fiskal, dixhitalizim dhe fonde të jashtme).',
    requirementEn:
      'Planning, managing and delivering municipal services, capital investments and budgets (social/pre-school services, water/sanitation, employment programmes, museum network H05-06 = 12,500, urban planning, fiscal execution, digitalisation and external funds).',
    scopeSq:
      'Shërbimet, investimet kapitale, ekzekutimi i buxhetit, programet e punësimit dhe fondet e jashtme brenda kompetencës bashkiake.',
    scopeEn:
      'Services, capital investment, budget execution, employment programmes, and external funds within municipal competence.',
    gaps: [
      {
        sq: 'H08-13 (ekzekutimi i investimeve) është NIC',
        en: 'H08-13 (investment execution) is NIC',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'H07-14, H07-17, H08-19, H08-20',
        en: 'H07-14, H07-17, H08-19, H08-20',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'H05-08 (~25,000, IE) e përjashtuar nga drejtuesit; vlera e referencës B04',
        en: 'H05-08 (~25,000, IE) excluded from drivers; B04 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B04-I1',
        sq: 'Ekzekutimi zyrtar i buxhetit dhe i planit të të ardhurave.',
        en: 'Official budget and revenue-plan execution.',
        verification: 'V1',
      },
      {
        code: 'B04-I2',
        sq: 'Ekzekutim investimesh i korroboruar në mënyrë të pavarur.',
        en: 'Independently corroborated investment execution.',
        verification: 'V1+V2',
      },
      {
        code: 'B04-I3',
        sq: 'Opinionet e auditimit financiar dhe të pajtueshmërisë të KLSH.',
        en: 'KLSH financial and compliance audit opinions.',
        verification: 'V2',
      },
      {
        code: 'B04-I4',
        sq: 'Projekte shërbimi të dokumentuara.',
        en: 'Documented service projects.',
        verification: 'V1',
      },
      {
        code: 'B04-I5',
        sq: 'Rezultatet e programeve të punësimit të AKPA.',
        en: 'AKPA employment programme outcomes.',
        verification: 'V1',
      },
    ],
  },
  {
    id: 'B05',
    titleSq: 'Inteligjenca sociale',
    titleEn: 'Social intelligence',
    driverSummarySq: '16 zëra, 8 fusha — numërim inventari, jo pikë.',
    driverSummaryEn: '16 items, 8 domains — inventory count, not a score.',
    drivers:
      'H01: M2a, M5 · H02: H02-c, d · H03 (VQ): H03-04, 09 · H04 (VQ): H04-05, 06 · H07 (VQ): H07-09 · H08 (VQ): H08-12 · H09 (VQ): H09-04, 05, 07, 10 · H10 (VQ): H10-03, 05.',
    requirementSq:
      'Ndërtimi i bashkëpunimit me qytetarët, të kthyerit, punëdhënësit, OSHC-të (ReLOaD3, H09-07), Universitetin e Shkodrës, njësitë e largëta malore (M5), aktorët qendrorë dhe ndërkufitarë; konsultim publik i verifikueshëm.',
    requirementEn:
      'Building cooperation with citizens, returnees, employers, CSOs (ReLOaD3, H09-07), University of Shkodër, remote mountain units (M5), central and cross-border actors; verifiable public consultation.',
    scopeSq:
      'Konsultimi publik, marrëveshjet me OSHC/universitet/bashki fqinje, dhe koordinimi me AKPA e punëdhënësit.',
    scopeEn:
      'Public consultation, agreements with CSOs/university/neighbouring municipalities, and coordination with AKPA and employers.',
    gaps: [
      {
        sq: 'H09-05 nuk ka data/procesverbale; H10-04 është NIC',
        en: 'H09-05 lacks dates/minutes; H10-04 is NIC',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'H09-01, H09-08, H09-14',
        en: 'H09-01, H09-08, H09-14',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'Vlera e referencës B05',
        en: 'B05 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B05-I1',
        sq: 'Konsultime publike me njoftim, datë, procesverbal dhe pjesëmarrje.',
        en: 'Public consultations with notice, date, minutes and attendance.',
        verification: 'V1',
      },
      {
        code: 'B05-I2',
        sq: 'Marrëveshje/projekte bashkëpunimi me OSHC, universitet, bashki fqinje/ndërkufitare.',
        en: 'Cooperation agreements/projects with CSOs, university, neighbouring/cross-border municipalities.',
        verification: 'V1/V3',
      },
      {
        code: 'B05-I3',
        sq: 'Vendime/programe të këshillit për njësitë e largëta dhe grupet në nevojë.',
        en: 'Council decisions/programmes for remote units and groups in need.',
        verification: 'V1',
      },
      {
        code: 'B05-I4',
        sq: 'Koordinim i dokumentuar me AKPA dhe punëdhënësit.',
        en: 'Documented coordination with AKPA and employers.',
        verification: 'V1',
      },
    ],
  },
  {
    id: 'B06',
    titleSq: 'Ndërgjegjja kulturore dhe historike',
    titleEn: 'Cultural and historical consciousness',
    driverSummarySq: '12 zëra, 7 fusha — numërim inventari, jo pikë.',
    driverSummaryEn: '12 items, 7 domains — inventory count, not a score.',
    drivers:
      'H01: M5 · H03 (VQ): H03-05 · H05 (VQ): H05-01, 02, 05, 06 · H07 (VQ): H07-04 · H08 (VQ): H08-07, 08 · H09 (VQ): H09-10 · H10 (VQ): H10-01, 03.',
    requirementSq:
      'Njohja dhe kujdestaria e trashëgimisë kulturore, historike dhe natyrore të Shkodrës (statusi UNESCO H05-05, muzetë H05-06 = 12,500, Zona Ramsar 1598 H10-01, Rezerva e Biosferës UNESCO 142,578 ha H10-03, njësitë malore M5).',
    requirementEn:
      'Knowledge and stewardship of Shkodër’s cultural, historical and natural heritage (UNESCO status H05-05, museums H05-06 = 12,500, Ramsar Site 1598 H10-01, UNESCO Biosphere Reserve 142,578 ha H10-03, mountain units M5).',
    scopeSq:
      'Planet e mbrojtjes së trashëgimisë dhe muzeve, të dhënat e vizitorëve të etiketuara sipas burimit, dhe masat lokale për Ramsar dhe Rezervën e Biosferës.',
    scopeEn:
      'Heritage and museum protection plans, visitor data labelled by source, and local measures for Ramsar and the Biosphere Reserve.',
    gaps: [
      {
        sq: 'Hendeku më i madh i matjes — nuk ekziston instrument i vlefshëm lidershipi (P7-04)',
        en: 'Largest measurement gap — no validated leadership instrument exists (P7-04)',
        badge: 'not_determinable',
      },
      {
        sq: 'H05-08 (~25,000, IE) mbahet e ndarë; H05-07, H05-10, H05-11',
        en: 'H05-08 (~25,000, IE) kept separate; H05-07, H05-10, H05-11',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'Vlera e referencës B06',
        en: 'B06 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B06-I1',
        sq: 'Plane mbrojtjeje/menaxhimi të trashëgimisë dhe muzeve.',
        en: 'Heritage and museum protection/management plans.',
        verification: 'V1',
      },
      {
        code: 'B06-I2',
        sq: 'Të dhëna zyrtare të vizitorëve të muzeve të etiketuara sipas burimit dhe statusit, të pabashkuara sipas D7-C.',
        en: 'Official museum visitor data labelled by source and status, unmerged per D7-C.',
        verification: 'V1',
      },
      {
        code: 'B06-I3',
        sq: 'Masa lokale të dokumentuara për Ramsar dhe Rezervën e Biosferës brenda kompetencës bashkiake.',
        en: 'Documented local measures for Ramsar and the Biosphere Reserve within municipal competence.',
        verification: 'V1/V3',
      },
      {
        code: 'B06-I4',
        sq: 'Programe kulturore për njësitë malore dhe komunitetet.',
        en: 'Cultural programmes for mountain units and communities.',
        verification: 'V1',
      },
    ],
  },
  {
    id: 'B07',
    titleSq: 'Vizioni strategjik',
    titleEn: 'Strategic vision',
    driverSummarySq: '29 të listuar / 28 të dedublikuar (H08-12↔H10-13); 8 fusha — numërim inventari, jo pikë.',
    driverSummaryEn: '29 listed / 28 deduplicated (H08-12↔H10-13); 8 domains — inventory count, not a score.',
    drivers:
      'H01: M1, M2a, M3, M4 · H02: H02-b, g · H03 (VQ): H03-01, 02, 05, 09 · H04 (VQ): H04-03, 04 · H05 (VQ): H05-02 · H07 (VQ): H07-01, 02, 03, 06, 08 · H08 (VQ): H08-11, 12 · H10 (VQ): H10-01, 03, 05, 07, 09, 10, 11, 12, 13.',
    requirementSq:
      'Ndërtimi i strategjive afatgjata që lidhin tendencat demografike, kapitalin njerëzor, qëndrueshmërinë hapësinore, investimin kapital, financimin e jashtëm dhe angazhimet klimatike/energjetike (Covenant of Mayors, H10-12).',
    requirementEn:
      'Building long-term strategies linking demographic trends, human capital, spatial resilience, capital investment, external funding, and climate/energy commitments (Covenant of Mayors, H10-12).',
    scopeSq:
      'Dokumentet strategjike të miratuara, lidhja me PBA dhe buxhetin vjetor, dhe raportimi i angazhimeve klimatike.',
    scopeEn:
      'Approved strategic documents, the link to the PBA and annual budget, and reporting of climate commitments.',
    gaps: [
      {
        sq: 'H10-15…18 (rizhvillim industrial, inovacion, diversifikim turizmi, rrjete diaspore)',
        en: 'H10-15…18 (industrial redevelopment, innovation, tourism diversification, diaspora networks)',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'H10-06 (IPA CBC) është NIC; vlera e referencës B07',
        en: 'H10-06 (IPA CBC) is NIC; B07 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B07-I1',
        sq: 'Dokument strategjik i miratuar me objektiva, afate dhe tregues.',
        en: 'Approved strategic document with objectives, timelines and indicators.',
        verification: 'V1',
      },
      {
        code: 'B07-I2',
        sq: 'Lidhje e dokumentuar ndërmjet strategjisë, PBA-së dhe buxhetit vjetor.',
        en: 'Documented link between strategy, PBA and annual budget.',
        verification: 'V1',
      },
      {
        code: 'B07-I3',
        sq: 'Raportimi i angazhimeve të Covenant of Mayors.',
        en: 'Reporting of Covenant of Mayors commitments.',
        verification: 'V1/V3',
      },
      {
        code: 'B07-I4',
        sq: 'Projekte me financim të jashtëm me rezultate të dokumentuara.',
        en: 'Externally funded projects with documented outcomes.',
        verification: 'V1',
      },
    ],
  },
  {
    id: 'B08',
    titleSq: 'Përgjegjësia institucionale',
    titleEn: 'Institutional responsibility',
    driverSummarySq: '25 të listuar / 23 të dedublikuar (H04-01=H07-12 dhe H06-01=H09-03); të 10 fushat — numërim inventari, jo pikë.',
    driverSummaryEn: '25 listed / 23 deduplicated (H04-01=H07-12 and H06-01=H09-03); all 10 domains — inventory count, not a score.',
    drivers:
      'H01: M3, M5 · H02: H02-e, f · H03 (VQ): H03-06 · H04 (VQ): H04-01, 06 · H05 (VQ): H05-05 · H06 (VQ): H06-01, 02, 03, 05 · H07 (VQ): H07-09, 12, 13 · H08 (VQ): H08-01, 03, 05, 09, 10 · H09 (VQ): H09-03, 04, 05 · H10 (VQ): H10-11, 12.',
    requirementSq:
      'Ushtrim i rregullt, transparent dhe i llogaridhënës i përgjegjësive statutore dhe administrative (buxhet vjetor i balancuar, pajtueshmëri auditimi, ekzekutim investimesh, shërbime bazë, emergjenca civile, angazhime klimatike, konsultim publik).',
    requirementEn:
      'Regular, transparent and accountable exercise of statutory and administrative responsibilities (balanced annual budget, audit compliance, investment execution, basic services, civil emergencies, climate commitments, public consultation).',
    scopeSq:
      'Buxheti vjetor, raportimi i ekzekutimit, kufijtë e shpenzimeve, transparenca dhe rekrutimi meritë.',
    scopeEn:
      'Annual budget, execution reporting, spending limits, transparency, and merit recruitment.',
    gaps: [
      {
        sq: 'H06-12 (rekrutimi meritë, vazhdimësia institucionale)',
        en: 'H06-12 (merit recruitment, institutional continuity)',
        badge: 'awaiting_primary_data',
      },
      {
        sq: 'H06-13 (llogaridhënia e këshillit) dhe H02-e; vlera e referencës B08',
        en: 'H06-13 (council accountability) and H02-e; B08 benchmark value',
        badge: 'not_determinable',
      },
    ],
    indicators: [
      {
        code: 'B08-I1',
        sq: 'Buxhet vjetor i miratuar dhe i ekzekutuar pa deficit, me raportim.',
        en: 'Approved and executed deficit-free annual budget with reporting.',
        verification: 'V1',
      },
      {
        code: 'B08-I2',
        sq: 'Raport vjetor i konsoliduar i ekzekutimit të buxhetit, i miratuar nga këshilli.',
        en: 'Council-approved annual consolidated budget-execution report.',
        verification: 'V1',
      },
      {
        code: 'B08-I3',
        sq: 'Pajtueshmëri me kufijtë e miratuar të shpenzimeve.',
        en: 'Compliance with approved spending limits.',
        verification: 'V1/V2',
      },
      {
        code: 'B08-I4',
        sq: 'Transparencë proaktive dhe konsultim publik i dokumentuar.',
        en: 'Proactive transparency and documented public consultation.',
        verification: 'V1/V2',
      },
      {
        code: 'B08-I5',
        sq: 'Të dhëna për rekrutimin meritë dhe vazhdimësinë administrative (KMSHC).',
        en: 'Merit recruitment and administrative continuity data (KMSHC).',
        verification: 'V1/V2',
      },
    ],
  },
];
