import heroNewsroomImg from '../src/assets/images/showcase_hero_newsroom_1797959581435.jpg';
import shkoderAerialImg from '../src/assets/images/showcase_shkoder_aerial_1797959581193.jpg';
import b2bAdvisoryImg from '../src/assets/images/showcase_b2b_advisory_1797959581224.jpg';
import digitalMediaImg from '../src/assets/images/showcase_digital_media_1797959581304.jpg';

export const SHOWCASE_IMAGES = {
  hero: heroNewsroomImg,
  shkoderAerial: shkoderAerialImg,
  b2bAdvisory: b2bAdvisoryImg,
  digitalMedia: digitalMediaImg,
};

export interface RegistrationYearRow {
  year: number;
  total: number;
  shpk: number;
  sha: number;
  pf: number;
}

/**
 * VERIFIED QKB SNAPSHOT DATA — Qarku Shkodër
 * Source: format.qkb.gov.al (snapshot: 22 December 2026)
 * Aggregate public registry statistics only. No personal contacts or invented metrics.
 */
export const QKB_SUMMARY = {
  snapshotDateSq: '22 dhjetor 2026',
  snapshotDateEn: '22 December 2026',
  totalActive: 23224,
  corporateTotal: 3672,
  shaCount: 65,
  shpkCount: 3607,
  soleProprietors: 19552,
  foreignAndJvCorps: 416,
  foreignAndJvSha: 8,
  foreignAndJvShpk: 408,
  newReg2025_2026: 1654,
  newReg2025: 846,
  newReg2026: 808,
  estimatedGdpDisplay: '~€1.45B',
  auditedDomesticShpkPre2025: 2980,
};

export const REGISTRATION_TREND_2017_2026: RegistrationYearRow[] = [
  { year: 2017, total: 1048, shpk: 101, sha: 0, pf: 947 },
  { year: 2018, total: 954, shpk: 111, sha: 0, pf: 843 },
  { year: 2019, total: 684, shpk: 80, sha: 0, pf: 604 },
  { year: 2020, total: 625, shpk: 87, sha: 1, pf: 537 },
  { year: 2021, total: 733, shpk: 106, sha: 0, pf: 627 },
  { year: 2022, total: 765, shpk: 107, sha: 0, pf: 658 },
  { year: 2023, total: 677, shpk: 117, sha: 0, pf: 560 },
  { year: 2024, total: 851, shpk: 150, sha: 0, pf: 701 },
  { year: 2025, total: 846, shpk: 136, sha: 0, pf: 710 },
  { year: 2026, total: 808, shpk: 133, sha: 2, pf: 673 },
];

export const OWNERSHIP_STRUCTURE = [
  {
    key: 'albanian',
    labelSq: 'Shqiptare (100%)',
    labelEn: 'Albanian (100%)',
    count: 22448,
    pct: 96.7,
    color: '#0f172a',
  },
  {
    key: 'foreign',
    labelSq: 'E Huaj (100%)',
    labelEn: 'Foreign (100%)',
    count: 548,
    pct: 2.4,
    color: '#06b6d4',
  },
  {
    key: 'jointVenture',
    labelSq: 'E Përbashkët (JV)',
    labelEn: 'Joint Venture',
    count: 164,
    pct: 0.7,
    color: '#e4191e',
  },
  {
    key: 'stateOwned',
    labelSq: 'Shtetërore',
    labelEn: 'State-Owned',
    count: 64,
    pct: 0.3,
    color: '#64748b',
  },
];

export const SECTOR_BREAKDOWN_SHPK = [
  { key: 'construction', labelSq: 'Ndërtim & Pasuri të Paluajtshme', labelEn: 'Construction & Real Estate', count: 1139 },
  { key: 'other', labelSq: 'Të tjera / Shumë-sektorëshe', labelEn: 'Other / Multi-Sector', count: 869 },
  { key: 'tourism', labelSq: 'Turizëm, Hoteleri & Ushqim', labelEn: 'Tourism, Hospitality & Food Service', count: 293 },
  { key: 'agri', labelSq: 'Agrobiznes, Ushqim, Dru & Mobilje', labelEn: 'Agribusiness, Food, Wood & Furniture', count: 201 },
  { key: 'transport', labelSq: 'Transport & Logjistikë', labelEn: 'Transport & Logistics', count: 155 },
  { key: 'trade', labelSq: 'Tregti, Pakicë & Import-Eksport', labelEn: 'Trade, Retail & Import-Export', count: 97 },
  { key: 'textiles', labelSq: 'Këpucë, Veshje & Tekstile', labelEn: 'Footwear, Garments & Textiles', count: 84 },
  { key: 'energy', labelSq: 'Energji, Shërbime & Karburante', labelEn: 'Energy, Utilities & Fuel', count: 65 },
  { key: 'healthcare', labelSq: 'Shëndetësi, Klinika & Farmaci', labelEn: 'Healthcare, Clinics & Pharmacy', count: 27 },
  { key: 'it', labelSq: 'IT, Telekom, Media & Marketing', labelEn: 'IT, Telecom, Media & Marketing', count: 26 },
  { key: 'professional', labelSq: 'Shërbime Profesionale, Financiare & Ligjore', labelEn: 'Professional, Financial & Legal Services', count: 17 },
  { key: 'manufacturing', labelSq: 'Prodhim & Industri', labelEn: 'Manufacturing & Industrial', count: 7 },
];

export const DIGITAL_VISIBILITY_FUNNEL = {
  totalAudited: 3672,
  publicContact: 1796,
  publicContactPct: 48.9,
  emailFound: 1520,
  emailPct: 41.4,
  phoneFound: 1747,
  phonePct: 47.6,
  verifiedWebsite: 70,
  verifiedWebsitePct: 1.9,
  verifiedSocial: 63,
  verifiedSocialPct: 1.7,
  socialChannels: [
    { name: 'Facebook', count: 46 },
    { name: 'Instagram', count: 46 },
    { name: 'YouTube / TikTok / WhatsApp', count: 31 },
    { name: 'LinkedIn', count: 23 },
    { name: 'X', count: 9 },
  ],
};

export interface ServicePillar {
  id: string;
  number: string;
  titleSq: string;
  titleEn: string;
  summarySq: string;
  summaryEn: string;
  deliverablesSq: string[];
  deliverablesEn: string[];
  anchorLabelSq: string;
  anchorLabelEn: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'media',
    number: '01',
    titleSq: 'Media me AI, Brand & Marketing Social',
    titleEn: 'AI-Powered Media, Brand & Social Marketing',
    summarySq:
      'Prodhim editorial redaksional, karta vizuale 4:5 të markës, fushata dygjuhëshe SQ/EN dhe shpërndarje e koordinuar në Facebook, Instagram, X, WhatsApp Channels dhe Telegram.',
    summaryEn:
      'Editorial newsroom production, 4:5 branded share cards, bilingual SQ/EN campaigns, and synchronized multi-channel visibility across Facebook, Instagram, X, WhatsApp Channels, and Telegram.',
    deliverablesSq: [
      'Karta editoriale dhe komunikate dygjuhëshe SQ/EN',
      'Shpërndarje shumë-kanalshe me stil të unifikuar redaksional',
      'Përmbajtje korporative e verifikuar dhe e miratuar nga njeriu',
    ],
    deliverablesEn: [
      'Bilingual SQ/EN editorial cards and announcements',
      'Multi-channel distribution with unified newsroom styling',
      'Verification-first, human-approved corporate publishing',
    ],
    anchorLabelSq: 'Kërkoni konsultim',
    anchorLabelEn: 'Request a Consultation',
  },
  {
    id: 'intelligence',
    number: '02',
    titleSq: 'Inteligjencë Rajonale & Sektoriale e Tregut',
    titleEn: 'Regional Market & Sector Intelligence',
    summarySq:
      'Kërkim i strukturuar mbi regjistrat publikë, hartëzim sektorial dhe krahasim i dukshmërisë digjitale për bizneset shqiptare, rajonale dhe të huaja ose të përbashkëta.',
    summaryEn:
      'Structured public-registry research, sector mapping, and digital-visibility benchmarking for Albanian, regional, and foreign/joint-venture businesses.',
    deliverablesSq: [
      'Analiza agregate mbi QKB dhe trendet sektoriale 10-vjeçare',
      'Krahasim i gatishmërisë digjitale sipas sektorit',
      'Raporte strategjike për vendimmarrje ekzekutive',
    ],
    deliverablesEn: [
      'Aggregate QKB registry and 10-year sector trend analysis',
      'Sector-level digital visibility benchmarking',
      'Executive briefings supporting market entry and positioning',
    ],
    anchorLabelSq: 'Kërkoni konsultim',
    anchorLabelEn: 'Request a Consultation',
  },
  {
    id: 'workforce',
    number: '03',
    titleSq: 'Këshillim për Fuqinë Punëtore & Rekrutim',
    titleEn: 'Workforce & Recruitment Advisory',
    summarySq:
      'Mbështetje e strukturuar për punëdhënësit, këshillim mbi korridoret e talentit dhe procese komunikimi dygjuhëshe EN/SQ për kompani në rritje.',
    summaryEn:
      'Structured employer support, talent-corridor advisory, and bilingual EN/SQ communication workflows for growing companies.',
    deliverablesSq: [
      'Strukturim i prezantimit të punëdhënësit në SQ/EN',
      'Rrjedha komunikimi të qarta për rekrutimin B2B',
      'Përputhje me standardet e transparencës (pa premtime të fiksuara)',
    ],
    deliverablesEn: [
      'Bilingual SQ/EN employer positioning and role briefs',
      'Structured B2B recruitment communication workflows',
      'Transparent advisory without outcome or timeline guarantees',
    ],
    anchorLabelSq: 'Kërkoni konsultim',
    anchorLabelEn: 'Request a Consultation',
  },
  {
    id: 'modernization',
    number: '04',
    titleSq: 'Modernizim me AI & Operacional',
    titleEn: 'AI & Operational Modernization',
    summarySq:
      'Ridizajnim i proceseve të punës dhe modernizim i pranisë digjitale me synimin për të ulur ngarkesën e përsëritshme administrative dhe operacionale deri në 40%.',
    summaryEn:
      'Workflow redesign and digital-presence modernization aimed at cutting repetitive administrative and operational workload by up to 40%.',
    deliverablesSq: [
      'Audit i rrjedhave administrative dhe identifikim i pengesave',
      'Modernizim uebi dygjuhësh dhe automatizim i raportimit',
      'Standardizim i dokumentacionit dhe komunikimit të brendshëm',
    ],
    deliverablesEn: [
      'Administrative workflow audit and bottleneck mapping',
      'Bilingual web presence and reporting modernization',
      'Standardized internal documentation and communication',
    ],
    anchorLabelSq: 'Kërkoni konsultim',
    anchorLabelEn: 'Request a Consultation',
  },
];

export type NewsCategoryKey = 'all' | 'politics' | 'economy' | 'culture' | 'press' | 'euLabour';

export interface ShowcaseNewsItem {
  id: string;
  category: Exclude<NewsCategoryKey, 'all'>;
  categoryLabelSq: string;
  categoryLabelEn: string;
  titleSq: string;
  titleEn: string;
  summarySq: string;
  summaryEn: string;
  dateIso: string;
  sourceLabel: string;
  url: string;
  imageUrl: string;
  isExamplePreview: boolean;
  authorName?: string;
}

/**
 * Preview fallback stories — explicitly labeled [Example Preview] / [Pamje Shembull].
 * Never presented as live reporting when preview sandboxing blocks wp-json fetch.
 */
export const EXAMPLE_PREVIEW_STORIES: ShowcaseNewsItem[] = [
  {
    id: 'preview-economy-qkb-2026',
    category: 'economy',
    categoryLabelSq: 'Ekonomi',
    categoryLabelEn: 'Economy',
    titleSq: 'Qarku Shkodër: 23,224 biznese aktive dhe vetëm 1.9% me faqe interneti të verifikuar',
    titleEn: 'Shkodër County: 23,224 active businesses and only 1.9% with verified live websites',
    summarySq:
      'Analiza e të dhënave agregate të QKB-së (22 dhjetor 2026) tregon se nga 3,672 korporata aktive SH.A. dhe SH.P.K., vetëm 70 kanë një faqe uebi aktive të verifikuar.',
    summaryEn:
      'Aggregate QKB registry analysis (22 December 2026) shows that among 3,672 active SH.A. and SH.P.K. corporations, only 70 maintain a verified live company website.',
    dateIso: '2026-12-22T09:00:00+01:00',
    sourceLabel: 'QKB / NOVARIC® Media House',
    url: 'https://media.novaric.al',
    imageUrl: SHOWCASE_IMAGES.shkoderAerial,
    isExamplePreview: true,
    authorName: 'Alban THIKA',
  },
  {
    id: 'preview-press-media-house',
    category: 'press',
    categoryLabelSq: 'Komunikata',
    categoryLabelEn: 'Press Releases',
    titleSq: 'NOVARIC® Media House zgjeron formatin e kartave editoriale 4:5 për shpërndarje shumë-kanalshe',
    titleEn: 'NOVARIC® Media House expands 4:5 editorial card format for multi-channel distribution',
    summarySq:
      'Një komunikatë e vetme dygjuhëshe SQ/EN kthehet menjëherë në paketë të sinkronizuar për Instagram, Facebook, X, WhatsApp Channels dhe Telegram me miratim njerëzor.',
    summaryEn:
      'A single bilingual SQ/EN briefing converts directly into a synchronized package for Instagram, Facebook, X, WhatsApp Channels, and Telegram under human editorial sign-off.',
    dateIso: '2026-12-20T14:30:00+01:00',
    sourceLabel: 'NOVARIC® Media House',
    url: 'https://media.novaric.al',
    imageUrl: SHOWCASE_IMAGES.digitalMedia,
    isExamplePreview: true,
    authorName: 'Alban THIKA',
  },
  {
    id: 'preview-eu-labour-mobility',
    category: 'euLabour',
    categoryLabelSq: 'BE & Lëvizshmëria e Punës',
    categoryLabelEn: 'EU & Labour Mobility',
    titleSq: 'Kompanitë rajonale forcojnë komunikimin dygjuhësh për bashkëpunimet dhe talentin në BE',
    titleEn: 'Regional enterprises standardize bilingual communications for EU partnerships and talent',
    summarySq:
      'Praktikat e strukturuara të rekrutimit dhe prezantimit korporativ ndihmojnë bizneset të komunikojnë me qartësi me partnerët evropianë, pa premtime afatesh të fiksuara.',
    summaryEn:
      'Structured employer positioning and transparent bilingual workflows help growing companies communicate clearly with European partners without fixed timeline guarantees.',
    dateIso: '2026-12-18T11:15:00+01:00',
    sourceLabel: 'NOVARIC® Market Desk',
    url: 'https://media.novaric.al',
    imageUrl: SHOWCASE_IMAGES.b2bAdvisory,
    isExamplePreview: true,
  },
  {
    id: 'preview-politics-transparency',
    category: 'politics',
    categoryLabelSq: 'Politikë',
    categoryLabelEn: 'Politics',
    titleSq: 'Transparenca e të dhënave publike si themel për vendimmarrjen vendore 2027',
    titleEn: 'Public registry transparency as a foundation for 2027 municipal decision-making',
    summarySq:
      'Përdorimi i regjistrave zyrtarë agregatë dhe verifikimi editorial mundësojnë debat publik më të qartë dhe të bazuar në fakte të verifikueshme.',
    summaryEn:
      'Using aggregate official registries and editorial verification enables clearer civic debate grounded in verifiable public records.',
    dateIso: '2026-12-15T16:45:00+01:00',
    sourceLabel: 'NOVARIC® AI-Powered News',
    url: 'https://media.novaric.al',
    imageUrl: SHOWCASE_IMAGES.hero,
    isExamplePreview: true,
  },
  {
    id: 'preview-culture-narrative',
    category: 'culture',
    categoryLabelSq: 'Kulturë',
    categoryLabelEn: 'Culture',
    titleSq: 'Arkitektura dhe trashëgimia urbane e Shkodrës si kapital identitar në ekonominë e shërbimeve',
    titleEn: 'Shkodër’s urban heritage as identity capital in a modern service economy',
    summarySq:
      'Ndërmarrjet e turizmit, hotelerisë dhe kulturës përbëjnë shtyllën e dytë më të madhe të korporatave vendase të audituara në Qarkun Shkodër.',
    summaryEn:
      'Tourism, hospitality, and food-service enterprises represent the second-largest sector among audited domestic SH.P.K. corporations in Shkodër County.',
    dateIso: '2026-12-12T10:20:00+01:00',
    sourceLabel: 'NOVARIC® Media House',
    url: 'https://media.novaric.al',
    imageUrl: SHOWCASE_IMAGES.shkoderAerial,
    isExamplePreview: true,
  },
  {
    id: 'preview-economy-modernization',
    category: 'economy',
    categoryLabelSq: 'Ekonomi',
    categoryLabelEn: 'Economy',
    titleSq: 'Modernizimi operacional me AI: si po ulet ngarkesa e përsëritshme administrative deri në 40%',
    titleEn: 'Operational AI modernization: reducing repetitive administrative workload by up to 40%',
    summarySq:
      'Kombinimi i standardizimit dokumentar me rrjedha digjitale dygjuhëshe u mundëson ekipeve ekzekutive të fokusohen në rritje dhe klientë.',
    summaryEn:
      'Combining standardized documentation with bilingual digital workflows enables leadership teams to redirect capacity toward clients and core operations.',
    dateIso: '2026-12-10T09:05:00+01:00',
    sourceLabel: 'NOVARIC® Advisory Desk',
    url: 'https://media.novaric.al',
    imageUrl: SHOWCASE_IMAGES.b2bAdvisory,
    isExamplePreview: true,
  },
];

export interface ReadinessQuestion {
  id: string;
  pillarId: 'media' | 'intelligence' | 'workforce' | 'modernization';
  titleSq: string;
  titleEn: string;
  options: Array<{
    score: number;
    labelSq: string;
    labelEn: string;
  }>;
}

export const READINESS_QUESTIONS: ReadinessQuestion[] = [
  {
    id: 'website',
    pillarId: 'media',
    titleSq: '1. Prania në ueb & gatishmëria dygjuhëshe (SQ / EN)',
    titleEn: '1. Website & Bilingual Readiness (SQ / EN)',
    options: [
      { score: 0, labelSq: 'Nuk kemi faqe interneti aktive', labelEn: 'No live company website' },
      { score: 10, labelSq: 'Faqe bazike vetëm në një gjuhë', labelEn: 'Basic single-language website' },
      { score: 18, labelSq: 'Faqe aktive, por e papërditësuar ose jo mobile-first', labelEn: 'Live website, needs modernization or mobile polish' },
      { score: 25, labelSq: 'Faqe moderne, e verifikuar dhe dygjuhëshe SQ/EN', labelEn: 'Modern, verified bilingual SQ/EN website' },
    ],
  },
  {
    id: 'social',
    pillarId: 'media',
    titleSq: '2. Konsistenca e kanaleve sociale & shpërndarjes',
    titleEn: '2. Social Channel Consistency',
    options: [
      { score: 0, labelSq: 'Nuk kemi kanale zyrtare aktive', labelEn: 'No active official social channels' },
      { score: 10, labelSq: 'Postime sporadike pa dizajn të unifikuar', labelEn: 'Occasional posts without unified visual identity' },
      { score: 18, labelSq: 'Aktivë në 1–2 kanale me identitet bazik', labelEn: 'Active on 1–2 channels with basic branding' },
      { score: 25, labelSq: 'Shpërndarje e koordinuar në kanale kryesore (IG/FB/X/WA/TG)', labelEn: 'Coordinated publishing across IG/FB/X/WA/TG' },
    ],
  },
  {
    id: 'intelligence',
    pillarId: 'intelligence',
    titleSq: '3. Njohja e tregut rajonal & krahasimi me konkurrentët',
    titleEn: '3. Regional Market Visibility & Benchmarking',
    options: [
      { score: 0, labelSq: 'Vendime të bazuara vetëm në intuitë', labelEn: 'Decisions rely mainly on informal intuition' },
      { score: 10, labelSq: 'Të dhëna të pjesshme nga burime jo të strukturuara', labelEn: 'Ad-hoc checks from unstructured sources' },
      { score: 18, labelSq: 'Monitorim periodik i sektorit lokal', labelEn: 'Periodic monitoring of the local sector' },
      { score: 25, labelSq: 'Të dhëna publike të strukturuara dhe raporte krahasuese', labelEn: 'Structured public-registry data and regular benchmarking' },
    ],
  },
  {
    id: 'automation',
    pillarId: 'modernization',
    titleSq: '4. Automatizimi i proceseve administrative & komunikimit',
    titleEn: '4. Administrative & Workflow Automation',
    options: [
      { score: 0, labelSq: 'Pothuajse të gjitha proceset janë manuale', labelEn: 'Nearly all administrative workflows are manual' },
      { score: 10, labelSq: 'Disa shabllone bazike, pa rrjedha të integruara', labelEn: 'Basic templates without integrated workflows' },
      { score: 18, labelSq: 'Mjete digjitale të pjesshme për raportim & komunikim', labelEn: 'Partial digital tooling for reporting & messaging' },
      { score: 25, labelSq: 'Rrjedha të modernizuara me mbikëqyrje njerëzore', labelEn: 'Modernized, human-supervised digital workflows' },
    ],
  },
];

export const OFFICIAL_CHANNELS = [
  {
    id: 'x',
    name: 'X',
    handle: '@novaric_media',
    url: 'https://x.com/novaric_media',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: 'NOVARIC® Media House',
    url: 'https://www.instagram.com/novaric_media',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'NOVARIC® Media House',
    url: 'https://www.facebook.com/novaricmedia',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Channel',
    handle: 'NOVARIC® Media House – Lajme Shqip',
    url: 'https://media.novaric.al',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: 't.me/novaric_media',
    url: 'https://t.me/novaric_media',
  },
];

export const SHOWCASE_COPY = {
  sq: {
    brandTitle: 'NOVARIC® Showcase',
    slogan: 'Shaping Narrative for a Smarter Society.',
    nav: {
      overview: 'Përmbledhje',
      marketData: 'Të dhënat e tregut',
      mediaStudio: 'Studio mediatike',
      partner: 'Partneriteti',
      portal: 'Portali',
    },
    hero: {
      kicker: 'NOVARIC® Media House · Shkodër 2026–2027',
      headline: 'Ktheni Inteligjencën e Tregut dhe Median me AI në Performancë të Matshme Biznesi.',
      subheadline:
        'NOVARIC® bashkon të dhëna të verifikuara rajonale, prodhim editorial e social me inteligjencë artificiale dhe këshillim modern operacional për të përmirësuar performancën e biznesit dhe për të ulur ngarkesën e përsëritshme operacionale deri në 40%.',
      primaryCta: 'Eksploroni të dhënat Shkodër 2026–2027',
      secondaryCta: 'Hapni Studion e Kartave Mediatike',
      inquiryLink: 'Kontakt i drejtpërdrejtë B2B',
      pillarsHeading: 'Katër shtyllat tona B2B',
      pillarsIntro:
        'Shërbime të strukturuara për biznese shqiptare, rajonale dhe të huaja — pa tarifa të sajuara dhe pa premtime të pajustifikuara.',
    },
    market: {
      kicker: 'QKB · format.qkb.gov.al · Gjendja më 22 dhjetor 2026',
      heading: 'Qarku Shkodër 2026–2027: Tregu & Gatishmëria Digjitale',
      intro:
        'Vetëm statistika zyrtare agregate nga Regjistri Kombëtar i Biznesit (QKB) dhe auditi i dukshmërisë korporative të NOVARIC®. Asnjë numër telefoni personal apo email privat nuk publikohet.',
      kpis: [
        { label: 'Biznese aktive gjithsej', sub: 'Qarku Shkodër (QKB)' },
        { label: 'Subjekte korporative', sub: '65 SH.A. + 3,607 SH.P.K.' },
        { label: 'Person Fizik', sub: 'Ndërmarrje individuale aktive' },
        { label: 'Korporata të huaja & JV', sub: '8 SH.A. + 408 SH.P.K.' },
        { label: 'Regjistrime të reja 2025–2026', sub: '846 në 2025 · 808 në 2026' },
        { label: 'PBB rajonale e vlerësuar 2026', sub: 'Vlerësim rajonal' },
      ],
      regChartTitle: 'Trendi 10-vjeçar i regjistrimeve (2017–2026)',
      regChartSubtitle: 'Përfshin SH.A. (1 në 2020; 2 në 2026), SH.P.K. dhe Person Fizik.',
      toggles: { all: 'Të gjitha', shpk: 'SH.P.K.', pf: 'Person Fizik' },
      ownershipTitle: 'Struktura e pronësisë (23,224 biznese aktive)',
      ownershipSubtitle: 'Ndarja e plotë e kapitalit në Qarkun Shkodër.',
      sectorTitle: 'Sektorët e SH.P.K.-ve vendase (2,980 të audituara para 2025)',
      sectorSubtitle: 'Korporata vendase të konsoliduara para vitit 2025 sipas aktivitetit kryesor.',
      funnelTitle: 'Hinka e hendekut të dukshmërisë digjitale (3,672 korporata aktive)',
      funnelSubtitle: 'Auditi i plotë i SH.A. + SH.P.K. në Qarkun Shkodër.',
      funnelLabels: {
        audited: 'Korporata aktive të audituara',
        contact: 'Kontakt publik i verifikueshëm',
        website: 'Faqe interneti aktive e verifikuar',
        social: 'Prani zyrtare në rrjete sociale',
        contactDetail: 'Email: 1,520 (41.4%) · Telefon/Celular: 1,747 (47.6%)',
        socialHeading: 'Ndarja sipas platformave zyrtare (63 korporata)',
      },
      takeawayHeading: 'Mundësia më e qartë e rritjes për vitin 2027',
      takeawayBody:
        'Me vetëm 70 faqe interneti aktive të verifikuara nga 3,672 korporata (1.9% — nën 2%), bizneset e Shkodrës kanë hapësirën më të qartë rajonale për të fituar dukshmëri profesionale, besueshmëri dygjuhëshe dhe efikasitet operacional.',
      takeawayCta: 'Vlerësoni gatishmërinë tuaj',
    },
    media: {
      kicker: 'NOVARIC® AI-Powered News · media.novaric.al',
      heading: 'Salla e Lajmeve & Studio e Kartave 4:5',
      intro:
        'Shihni si NOVARIC® Media House shndërron një lajm ose komunikatë biznesi në kartë editoriale 4:5 dhe shpërndarje shumë-kanalshe të sinkronizuar.',
      fallbackBanner:
        'Pamje Paraprake — lidhet automatikisht me media.novaric.al kur publikohet në media.novaric.al/novaric-showcase',
      liveBanner: 'Lidhje e drejtpërdrejtë aktive me media.novaric.al',
      loadingLabel: 'Po ngarkohet furnizimi nga media.novaric.al...',
      refreshBtn: 'Rifresko',
      searchPlaceholder: 'Kërko artikull ose temë...',
      emptyState: 'Asnjë artikull nuk përputhet me filtrin aktual.',
      previewBtn: 'Shiko Kartën Mediatike',
      exampleBadge: '[Pamje Shembull]',
      categories: {
        all: 'Të gjitha',
        politics: 'Politikë',
        economy: 'Ekonomi',
        culture: 'Kulturë',
        press: 'Komunikata',
        euLabour: 'BE & Lëvizshmëria',
      },
      cardStudio: {
        title: 'Studio e Kartës 4:5 (1080×1350)',
        close: 'Mbyll',
        captionHeading: 'Shpërndarje shumë-kanalshe',
        copyBtn: 'Kopjo tekstin',
        copiedBtn: 'U kopjua',
        disclaimer:
          'Përmbajtje editoriale e verifikuar dhe e miratuar nga njeriu · NOVARIC® Media House · Të dhënat agregate nuk përbëjnë këshillë juridike apo garanci rezultati.',
        scanQr: 'Skano për media.novaric.al',
      },
    },
    partner: {
      kicker: 'Vetë-vlerësim klient-side · Pa ruajtje të dhënash personale',
      heading: 'Vetë-kontrolli i Gatishmërisë AI & Digjitale 2027',
      intro:
        'Katër pyetje të shpejta për të krahasuar biznesin tuaj me mesataren korporative të Qarkut Shkodër (vetëm 1.9% me faqe uebi aktive të verifikuar). Asnjë dokument nuk kërkohet dhe asnjë e dhënë personale nuk ruhet.',
      scoreLabel: 'Rezultati i gatishmërisë',
      benchmarkNote:
        'Krahasim me Qarkun Shkodër: vetëm 70 nga 3,672 korporata aktive (1.9%) kanë një faqe interneti të verifikuar.',
      recommendedLabel: 'Shtylla e rekomanduar NOVARIC®',
      resetBtn: 'Rifillo testin',
      emailBtn: 'Diskutoni rezultatet me email',
      completeHint: 'Përgjigjuni të 4 pyetjeve për të parë krahasimin e plotë.',
      contactHeading: 'Partneritet & Kontakte Zyrtare',
      contactCards: [
        { title: 'Partneritete B2B & Media', value: 'contact@media.novaric.al', href: 'mailto:contact@media.novaric.al' },
        { title: 'Kërkesa për Shtyp', value: 'press@novaric.eu', href: 'mailto:press@novaric.eu' },
        { title: 'Portali i Lajmeve', value: 'media.novaric.al', href: 'https://media.novaric.al' },
        { title: 'Faqja Korporative', value: 'novaric.eu', href: 'https://novaric.eu' },
      ],
      channelsHeading: 'Kanale Zyrtare të NOVARIC® Media House',
      methodologyToggle: 'Metodologjia, Privatësia & Standardet Editoriale',
      methodologyItems: [
        'Burimi i të dhënave: Regjistri Kombëtar i Biznesit (QKB), format.qkb.gov.al — fotografi e të dhënave më 22 dhjetor 2026.',
        'Vetëm statistika publike agregate: nuk publikohen numra telefoni personalë apo adresa email private të kompanive të audituara.',
        'Standardi editorial: verifikim faktik me burime të dokumentuara dhe miratim njerëzor përpara çdo publikimi.',
        'Privatësia & pajtueshmëria: vetë-kontrolli punon plotësisht në shfletuesin tuaj; nuk ruhen të dhëna dhe nuk kërkohen dokumente identiteti.',
        'Transparenca e shërbimeve: pa tarifa të shfaqura në këtë faqe, pa pretendime të paautorizuara dhe pa garanci pune, vize apo afatesh të fiksuara.',
      ],
    },
    footer: {
      rights: '© 2026 NOVARIC® Sh.A. Të gjitha të drejtat të rezervuara.',
      backToTop: 'Kthehu lart',
      backToPortal: 'Portali media.novaric.al',
    },
  },
  en: {
    brandTitle: 'NOVARIC® Showcase',
    slogan: 'Shaping Narrative for a Smarter Society.',
    nav: {
      overview: 'Overview',
      marketData: 'Market Data',
      mediaStudio: 'Media Studio',
      partner: 'Partner',
      portal: 'Portal',
    },
    hero: {
      kicker: 'NOVARIC® Media House · Shkodër 2026–2027',
      headline: 'Turn Market Intelligence & AI-Powered Media Into Measurable Business Performance.',
      subheadline:
        'NOVARIC® combines verified regional data, AI-powered editorial and social media production, and modern operational advisory to improve business performance and reduce repetitive operational workload by up to 40%.',
      primaryCta: 'Explore Shkodër 2026–2027 Data',
      secondaryCta: 'Open Media Card Studio',
      inquiryLink: 'Direct B2B Inquiry',
      pillarsHeading: 'Four Core B2B Service Pillars',
      pillarsIntro:
        'Structured advisory and media production for Albanian, regional, and foreign enterprises — with zero invented pricing and no outcome guarantees.',
    },
    market: {
      kicker: 'QKB · format.qkb.gov.al · Snapshot 22 December 2026',
      heading: 'Shkodër County 2026–2027: Business & Digital Readiness',
      intro:
        'Aggregate public statistics strictly from Albania’s National Business Registry (QKB) and NOVARIC®’s corporate visibility audit. No personal phone numbers or private emails are published.',
      kpis: [
        { label: 'Total active businesses', sub: 'Shkodër County (QKB)' },
        { label: 'Corporate entities', sub: '65 SH.A. + 3,607 SH.P.K.' },
        { label: 'Sole proprietors', sub: 'Active Person Fizik' },
        { label: 'Foreign & JV corporations', sub: '8 SH.A. + 408 SH.P.K.' },
        { label: 'New registrations 2025–2026', sub: '846 in 2025 · 808 in 2026' },
        { label: 'Estimated 2026 regional GDP', sub: 'Regional estimate' },
      ],
      regChartTitle: '10-Year Registration Trend (2017–2026)',
      regChartSubtitle: 'Includes SH.A. registrations (1 in 2020; 2 in 2026), SH.P.K., and Person Fizik.',
      toggles: { all: 'All', shpk: 'SH.P.K.', pf: 'Person Fizik' },
      ownershipTitle: 'Ownership Structure (23,224 active businesses)',
      ownershipSubtitle: 'Complete capital-origin distribution in Shkodër County.',
      sectorTitle: 'Established Domestic SH.P.K. Sectors (2,980 pre-2025 audited)',
      sectorSubtitle: 'Pre-2025 domestic corporations grouped by primary economic activity.',
      funnelTitle: 'Corporate Digital-Visibility Gap Funnel (3,672 active corporations)',
      funnelSubtitle: 'Full audit of active SH.A. + SH.P.K. entities in Shkodër County.',
      funnelLabels: {
        audited: 'Active corporations audited',
        contact: 'Verifiable public contact found',
        website: 'Verified live company website',
        social: 'Verified official social media presence',
        contactDetail: 'Email: 1,520 (41.4%) · Phone/Mobile: 1,747 (47.6%)',
        socialHeading: 'Verified official platforms (63 corporations)',
      },
      takeawayHeading: 'The clearest growth opportunity entering 2027',
      takeawayBody:
        'With only 70 verified live websites out of 3,672 active corporations (1.9% — under 2%), Shkodër businesses face an immediate opportunity to build credible bilingual web presence, consistent social visibility, and streamlined digital operations.',
      takeawayCta: 'Benchmark your readiness',
    },
    media: {
      kicker: 'NOVARIC® AI-Powered News · media.novaric.al',
      heading: 'Live Media House Newsroom & 4:5 Card Studio',
      intro:
        'See how NOVARIC® Media House transforms one editorial story or corporate announcement into a 4:5 branded share card and synchronized multi-channel distribution.',
      fallbackBanner:
        'Preview Mode — connects automatically to media.novaric.al when hosted at media.novaric.al/novaric-showcase',
      liveBanner: 'Connected to live media.novaric.al feed',
      loadingLabel: 'Fetching latest posts from media.novaric.al...',
      refreshBtn: 'Refresh',
      searchPlaceholder: 'Search stories or topics...',
      emptyState: 'No stories match the current filter.',
      previewBtn: 'Preview Media Card',
      exampleBadge: '[Example Preview]',
      categories: {
        all: 'All',
        politics: 'Politics',
        economy: 'Economy',
        culture: 'Culture',
        press: 'Press Releases',
        euLabour: 'EU & Labour Mobility',
      },
      cardStudio: {
        title: '4:5 Media Card Previewer (1080×1350)',
        close: 'Close',
        captionHeading: 'Multi-channel distribution copy',
        copyBtn: 'Copy caption',
        copiedBtn: 'Copied',
        disclaimer:
          'Verification-first, human-approved editorial content · NOVARIC® Media House · Aggregate data does not constitute legal advice or outcome guarantees.',
        scanQr: 'Scan for media.novaric.al',
      },
    },
    partner: {
      kicker: 'Client-side self-check · No personal data stored',
      heading: '2027 AI & Digital Readiness Self-Check',
      intro:
        'Four concise questions benchmarking your business against the Shkodër County corporate baseline (only 1.9% verified live websites). No documents are requested and no personal data is stored.',
      scoreLabel: 'Readiness score',
      benchmarkNote:
        'Shkodër County benchmark: only 70 of 3,672 active corporations (1.9%) maintain a verified live company website.',
      recommendedLabel: 'Recommended NOVARIC® pillar',
      resetBtn: 'Reset self-check',
      emailBtn: 'Discuss results via email',
      completeHint: 'Answer all 4 questions to view your full benchmark and recommended pillar.',
      contactHeading: 'Partner With NOVARIC® & Official Channels',
      contactCards: [
        { title: 'B2B Partnerships & Media', value: 'contact@media.novaric.al', href: 'mailto:contact@media.novaric.al' },
        { title: 'Press Inquiries', value: 'press@novaric.eu', href: 'mailto:press@novaric.eu' },
        { title: 'News Portal', value: 'media.novaric.al', href: 'https://media.novaric.al' },
        { title: 'Corporate Website', value: 'novaric.eu', href: 'https://novaric.eu' },
      ],
      channelsHeading: 'Official NOVARIC® Media House Channels',
      methodologyToggle: 'Methodology, Privacy & Editorial Standards',
      methodologyItems: [
        'Primary source: National Business Registry (QKB), format.qkb.gov.al — snapshot dated 22 December 2026.',
        'Aggregate public statistics only: no personal phone numbers or private emails of surveyed companies are published.',
        'Editorial standard: verification-first, documented sourcing, and human-approved publishing.',
        'Privacy & compliance: the self-check runs strictly client-side; zero personal data is stored and no identity documents are requested.',
        'Service transparency: zero pricing quotes displayed, no job or visa guarantees, and no fixed processing timeline claims.',
      ],
    },
    footer: {
      rights: '© 2026 NOVARIC® Sh.A. All rights reserved.',
      backToTop: 'Back to top',
      backToPortal: 'media.novaric.al portal',
    },
  },
};
