// NOVARIC® PARAGON® — SHKODËR 2027 — BEYOND THE STATUS QUO
// Consolidated Research Methodology and Scientific Integrity Framework
// Document ID: PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213
// Reference date: 13 December 2026
// Research direction: Dr. Alban Gj. THIKA
// Platform: NOVARIC® Media House (https://media.novaric.al)

export const METHODOLOGY_DOCUMENT_META = {
  documentId: 'PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213',
  referenceDateSq: '13 Dhjetor 2026',
  referenceDateEn: '13 December 2026',
  referenceDateShort: '13.12.2026',
  researchDirection: 'Dr. Alban Gj. THIKA',
  platform: 'NOVARIC® Media House',
  website: 'https://media.novaric.al',
  route: '/?page=paragonShkoder2027',
  statusSq: 'VETËM PARAPAMJE — në pritje të autorizimit shprehimor të publikimit nga Dr. Alban Gj. THIKA përmes NOVARIC® Governance & Knowledge Hub',
  statusEn: 'PREVIEW ONLY — pending explicit publication authorisation by Dr. Alban Gj. THIKA through the NOVARIC® Governance & Knowledge Hub',
  missingEvidenceSq: '«N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.»',
  missingEvidenceEn: '“N/A — Cannot be assessed due to insufficient verified evidence.”',
  radarSafeguardSq: '«Vizualizimi sasior aktivizohet vetëm pas validimit të treguesve dhe metodës së matjes.»',
  radarSafeguardEn: '“Quantitative visualisation is enabled only after validation of the indicators and measurement methodology.”',
  correctionNoticeSq:
    '«Versionet paraprake përmbanin tregues dhe pragje numerike për të cilat nuk ishte dokumentuar një metodë e mjaftueshme validimi. Këto vlera janë tërhequr dhe nuk përdoren në metodologjinë aktuale.»',
  correctionNoticeEn:
    '“Earlier versions contained numerical indicators and thresholds for which an adequate validation method was not documented. Those values have been withdrawn and are not used in the current methodology.”',
} as const;

// 03. PUBLIC EDITORIAL CONTENT — FILOZOFIA E KËRKIMIT
export const EDITORIAL_PHILOSOPHY = {
  sectionTitleSq: 'Filozofia e Kërkimit',
  sectionTitleEn: 'Research Philosophy',
  part1TitleSq: 'Nga administrimi drejt transformimit',
  part1TitleEn: 'From administration toward transformation',
  part1ParagraphsSq: [
    'NOVARIC® PARAGON® Shkodër 2027 është një nismë kërkimore që vendos habitatin, nevojat e qytetarëve dhe potencialin zhvillimor të Bashkisë Shkodër në qendër të analizës së lidershipit vendor.',
    'Pyetja themelore nuk është vetëm se kush mund ta administrojë Shkodrën, por çfarë kapacitetesh drejtuese kërkon Shkodra për të përballuar sfidat e së tashmes dhe për të ndërtuar të ardhmen e saj.',
    'Studimi dallon ndërmjet administrimit të përditshëm, transformimit strukturor dhe zhvillimit të qëndrueshëm afatgjatë.',
    'Habitati përcakton kërkesat zhvillimore. Formimi njerëzor përcakton kapacitetet e drejtuesit. Rendi juridik përcakton kufijtë e ushtrimit të pushtetit. Mjedisi politiko-institucional mundëson ose kufizon realizimin e këtyre kapaciteteve.',
    'Zhvillimi i qëndrueshëm përbën qëllimin përfundimtar — Endgame.',
  ],
  part2TitleSq: 'Parimi i invariancës së habitatit',
  part2TitleEn: 'The Habitat Invariance Principle',
  part2ParagraphsSq: [
    "Nevojat dhe potenciali i Shkodrës nuk ndryshohen për t'iu përshtatur profilit, kufizimeve, interesave apo programit të një kandidati të caktuar.",
    'Analiza e habitatit ndërtohet në mënyrë të pavarur nga identiteti i drejtuesve dhe organizatave politike.',
    "Vetëm pas përcaktimit të kërkesave të habitatit shqyrtohet se në çfarë mase kapacitetet dhe programet e dokumentuara mund t'u përgjigjen këtyre kërkesave.",
  ],
} as const;

// 04. THE FOUR INDEPENDENT RESEARCH LAYERS
export interface ResearchLayerSpec {
  id: 'layerA' | 'layerB' | 'layerC' | 'layerD';
  code: string;
  titleSq: string;
  titleEn: string;
  summarySq: string;
  summaryEn: string;
  independenceRuleSq: string;
  scopePointsSq: string[];
}

export const FOUR_RESEARCH_LAYERS: ResearchLayerSpec[] = [
  {
    id: 'layerA',
    code: 'SHTRESA A · LAYER A',
    titleSq: 'HABITATI',
    titleEn: 'Habitat Assessment',
    summarySq:
      'Analizon gjendjen aktuale, mangësitë strukturore, pasuritë dhe burimet e brendshme, kapacitetin institucional dhe potencialin e zhvillimit të qëndrueshëm të Bashkisë Shkodër në 10 fusha kanonike (H01–H10) dhe 4 dimensione diagnostike (A1–A4).',
    summaryEn:
      'Analyses current conditions, structural deficiencies, intrinsic resources, institutional capacity and sustainable development potential of the Municipality of Shkodër across 10 canonical domains (H01–H10) and 4 diagnostic dimensions (A1–A4).',
    independenceRuleSq:
      'Vlerësimi i habitatit mbetet plotësisht i pavarur nga kandidatët individualë dhe organizatat politike.',
    scopePointsSq: [
      '10 fusha kanonike të habitatit (H01–H10) pa pesha numerike arbitrare.',
      '4 dimensione diagnostike (A1–A4) për çdo fushë, pa llogaritje automatike indeksesh të përbëra.',
      'Kufizim territorial i saktë: Bashkia Shkodër (parësor), me ndarje eksplicite nga qarku, njësitë rurale dhe niveli kombëtar.',
    ],
  },
  {
    id: 'layerB',
    code: 'SHTRESA B · LAYER B',
    titleSq: 'FORMIMI DHE KAPACITETET DREJTUESE',
    titleEn: 'Human Formation and Leadership Capabilities',
    summarySq:
      'Korniza Vitruviane PARAGON® shqyrton kapacitetet e dokumentuara intelektuale, profesionale, strategjike dhe institucionale në 8 boshte (B01–B08), të bazuara ekskluzivisht në evidencë të verifikueshme publike.',
    summaryEn:
      'The PARAGON® Vitruvian framework examines documented intellectual, professional, strategic and institutional leadership capabilities across 8 dimensions (B01–B08), grounded solely in verifiable public records.',
    independenceRuleSq:
      'Atributet personale nuk mund të nxirren nga përkatësia politike, pamja fizike, astrologjia apo supozime psikologjike të pambështetura.',
    scopePointsSq: [
      '8 boshte të Modelit Vitruvian (B01–B08) si strukturë analitike pa pikëzim sintetik.',
      'Modeli me dy shina: Qeverisja operacionale (2027–2031) dhe Transformimi strategjik (përtej 2031).',
      'Standarde identike dokumentare (D01–D07) dhe prezumimi i pafajësisë për të gjithë individët.',
    ],
  },
  {
    id: 'layerC',
    code: 'SHTRESA C · LAYER C',
    titleSq: 'PËRPUTHSHMËRIA DREJTUES–HABITAT',
    titleEn: 'Leadership–Habitat Alignment',
    summarySq:
      'Shqyrton nëse dhe në çfarë mase kapacitetet dhe programet e dokumentuara të drejtimit u përgjigjen kërkesave objektive të habitatit, brenda kufijve të kompetencave ligjore (R1–R3) dhe zbatueshmërisë reale.',
    summaryEn:
      'Examines whether and to what extent documented leadership capabilities and programmes address objective habitat requirements within statutory competence boundaries (R1–R3) and real implementation feasibility.',
    independenceRuleSq:
      'Përputhshmëria vlerësohet vetëm pasi janë fiksuar kërkesat e habitatit dhe dokumentacioni i verifikuar — asnjëherë përmes pragjeve apo pikëzimeve arbitrare.',
    scopePointsSq: [
      'Dallim i qartë ndërmjet përgjegjësisë bashkiake (R1), të përbashkët (R2) dhe faktorëve të jashtëm (R3).',
      'Burimet potenciale të financimit nuk paraqiten asnjëherë si fonde të siguruara.',
      'Asnjë renditje, mbështetje elektorale apo skualifikim i individëve.',
    ],
  },
  {
    id: 'layerD',
    code: 'SHTRESA D · LAYER D',
    titleSq: 'MJEDISI POLITIKO-INSTITUCIONAL',
    titleEn: 'Political-Institutional Environment',
    summarySq:
      'Analizon strukturat e pushtetit vendor e qendror, shumicat e këshillit bashkiak, rendin juridik, marrëdhëniet ndërinstitucionale dhe kufizimet e jashtme që mundësojnë ose frenojnë zbatimin e politikave.',
    summaryEn:
      'Analyses local and central power structures, municipal council dynamics, the legal order, intergovernmental relations and external constraints that enable or limit policy execution.',
    independenceRuleSq:
      'Mjedisi politiko-institucional mbahet rreptësisht i ndarë nga kapacitetet personale dhe nuk bashkohet kurrë në një rezultat personal të drejtuesit.',
    scopePointsSq: [
      'Korniza kushtetuese dhe Ligji nr. 139/2015 «Për Vetëqeverisjen Vendore».',
      'Karta Europiane e Autonomisë Lokale (Këshilli i Europës, ETS nr. 122).',
      'Faktorë ndërqeveritarë, kohezion institucional dhe kontinuitet përtej një mandati.',
    ],
  },
];

export const CONCEPTUAL_SEQUENCE_STEPS = [
  {
    step: '01',
    labelEn: 'HABITAT REQUIREMENTS',
    labelSq: 'Kërkesat e Habitatit',
  },
  {
    step: '02',
    labelEn: 'LEADERSHIP CAPABILITIES',
    labelSq: 'Kapacitetet Drejtuese',
  },
  {
    step: '03',
    labelEn: 'LEADERSHIP–HABITAT ALIGNMENT',
    labelSq: 'Përputhshmëria Drejtues–Habitat',
  },
  {
    step: '04',
    labelEn: 'DEVELOPMENTAL OUTCOMES',
    labelSq: 'Rezultatet Zhvillimore',
  },
  {
    step: '05',
    labelEn: 'ENDGAME',
    labelSq: 'Zhvillimi i Qëndrueshëm (2047)',
  },
] as const;

// 05. CANONICAL TEN HABITAT DOMAINS (H01–H10)
export type EvidenceClassification =
  | 'VERIFIED'
  | 'PARTIALLY VERIFIED'
  | 'UNSUPPORTED'
  | 'CONTRADICTORY'
  | 'MISSING';

export interface CanonicalHabitatObservation {
  figure: string;
  labelSq: string;
  territoryScopeSq: string;
  sourceSq: string;
  classification: EvidenceClassification;
  noteSq?: string;
}

export interface CanonicalHabitatDomain {
  code: string;
  shortAxisLabelSq: string;
  nameSq: string;
  nameEn: string;
  interpretationSq: string;
  interpretationEn: string;
  a1AssetsSq: string;
  a2CurrentConditionSq: string;
  a3ConversionCapacitySq: string;
  a4SustainablePotentialSq: string;
  evidenceClassification: EvidenceClassification;
  observations: CanonicalHabitatObservation[];
  hasDetailPage?: boolean;
  detailRouteLabelSq?: string;
}

export const CANONICAL_HABITAT_DOMAINS: CanonicalHabitatDomain[] = [
  {
    code: 'H01',
    shortAxisLabelSq: 'Demografia',
    nameSq: 'Qëndrueshmëria demografike dhe dinamikat e popullsisë',
    nameEn: 'Demographic Sustainability and Population Dynamics',
    interpretationSq:
      'Studion madhësinë e popullsisë, prirjet e tkurrjes dhe migracionit, strukturën sipas moshës, zëvendësimin e brezave dhe pabarazitë territoriale urban–rural të Bashkisë Shkodër.',
    interpretationEn:
      'Examines population size, contraction and migration dynamics, age structure, generational replacement and urban–rural territorial disparities across the Municipality of Shkodër.',
    a1AssetsSq:
      'Traditë urbane qendrore, potencial për rikthimin e profesionistëve dhe rrjet aktiv i diasporës shkodrane.',
    a2CurrentConditionSq:
      'Bashkia Shkodër regjistroi 102,434 banorë në Censin 2023 (−24.5% ndaj 2011) me raport plakjeje 131.6 (65+ për 100 fëmijë 0–14) dhe tkurrje më të theksuar në njësitë rurale.',
    a3ConversionCapacitySq:
      'Kërkon koordinim shumësektorial ndërmjet politikave vendore të strehimit, arsimit, shërbimeve rurale dhe politikave kombëtare të punësimit.',
    a4SustainablePotentialSq:
      'Stabilizimi demografik dhe përshtatja institucionale me strukturën e moshës përmes ekonomisë produktive dhe cilësisë së jetesës.',
    evidenceClassification: 'PARTIALLY VERIFIED',
    hasDetailPage: true,
    detailRouteLabelSq: 'Hap dosjen e dedikuar H01 (/paragon/h01)',
    observations: [
      {
        figure: '102,434',
        labelSq: 'Popullsia rezidente (Censi 2023)',
        territoryScopeSq: 'Bashkia Shkodër',
        sourceSq: 'INSTAT, Censi i Popullsisë dhe Banesave 2023 (E4)',
        classification: 'VERIFIED',
      },
      {
        figure: '−24.5%',
        labelSq: 'Ndryshimi 12-vjeçar i popullsisë (2011 → 2023)',
        territoryScopeSq: 'Bashkia Shkodër (135,612 → 102,434)',
        sourceSq: 'INSTAT, Censet 2011 & 2023 (E4)',
        classification: 'VERIFIED',
      },
      {
        figure: '131.6',
        labelSq: 'Indeksi i plakjes (65+ për 100 fëmijë 0–14)',
        territoryScopeSq: 'Bashkia Shkodër (2023; 60.6 në 2011)',
        sourceSq: 'INSTAT, Censi 2023 (E4)',
        classification: 'VERIFIED',
      },
    ],
  },
  {
    code: 'H02',
    shortAxisLabelSq: 'Ekonomia',
    nameSq: 'Vitaliteti ekonomik dhe punësimi produktiv',
    nameEn: 'Economic Vitality and Productive Employment',
    interpretationSq:
      'Analizon strukturën e ekonomisë vendore, pagat, produktivitetin, pjesëmarrjen në tregun e punës, sipërmarrjen dhe aftësinë për të gjeneruar vende pune me vlerë të shtuar.',
    interpretationEn:
      'Analyses local economic structure, wages, productivity, labour-market participation, entrepreneurship and capacity to generate higher value-added employment.',
    a1AssetsSq:
      'Pozicion tregtar ndërkufitar, zona industriale brownfield, potencial agro-përpunues, turizëm kulturor-natyror dhe fuqi punëtore e formuar në TIK.',
    a2CurrentConditionSq:
      'Paga mesatare bruto mujore në nivel Qarku Shkodër regjistrohet 57,043 ALL; të dhënat e zbërthyera produktive dhe të produktivitetit në nivel bashkie kërkojnë verifikim shtesë.',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Diversifikimi drejt shërbimeve digjitale, prodhimit me vlerë të lartë të shtuar dhe turizmit të qëndrueshëm 12-mujor.',
    evidenceClassification: 'PARTIALLY VERIFIED',
    observations: [
      {
        figure: '57,043 ALL',
        labelSq: 'Paga mesatare bruto mujore (Qarku Shkodër)',
        territoryScopeSq: 'Qarku Shkodër (jo vetëm Bashkia)',
        sourceSq: 'INSTAT — Statistikat e Pagave Rajonale (burim parësor; krahasimet % me kombëtaren/Tiranën në verifikim)',
        classification: 'PARTIALLY VERIFIED',
      },
    ],
  },
  {
    code: 'H03',
    shortAxisLabelSq: 'Arsimi',
    nameSq: 'Arsimi dhe kapitali njerëzor',
    nameEn: 'Education and Human Capital',
    interpretationSq:
      'Vlerëson ekosistemin arsimor parauniversitar, profesional (AFP/VET) dhe universitar (UNISHK), lidhjen e aftësive me tregun e punës dhe mbajtjen e talenteve.',
    interpretationEn:
      'Evaluates pre-university, vocational (VET) and university (UNISHK) ecosystems, skills-to-labour-market alignment and talent retention.',
    a1AssetsSq:
      'Universiteti «Luigj Gurakuqi» (UNISHK), Shkolla Austriake e TIK (HTL «Peter Mahringer») dhe tradita historike arsimore e Shkodrës.',
    a2CurrentConditionSq:
      'Treguesit e zbërthyer të regjistrimeve, rrjetit shkollor rural dhe gjurmimit të të diplomuarve janë në proces verifikimi me burime parësore institucionale.',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Integrimi i UNISHK-së dhe shkollave profesionale me ekosisteme të inovacionit dhe kërkimit të aplikuar.',
    evidenceClassification: 'MISSING',
    observations: [],
  },
  {
    code: 'H04',
    shortAxisLabelSq: 'Shoqëria & Strehimi',
    nameSq: 'Struktura shoqërore, standardi i jetesës dhe strehimi',
    nameEn: 'Social Structure, Living Standards and Housing',
    interpretationSq:
      'Analizon kohezionin shoqëror, qasjen e barabartë në shërbime publike dhe sociale, përballueshmërinë e strehimit dhe dallimet e mirëqenies ndërmjet qytetit dhe njësive rurale.',
    interpretationEn:
      'Analyses social cohesion, equitable access to public and social services, housing affordability and well-being disparities between urban and rural units.',
    a1AssetsSq:
      'Rrjete solidariteti komunitar, kapital kulturor qytetar dhe fond banesash ekzistuese që kërkon vlerësim të zbërthyer.',
    a2CurrentConditionSq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme (mungon koeficienti vendor i shpërndarjes së të ardhurave në nivel bashkie).',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Përmirësim i aksesit të barabartë në shërbime bazë sociale dhe strehim të përballueshëm për familjet e reja në të 11 njësitë administrative.',
    evidenceClassification: 'MISSING',
    observations: [],
  },
  {
    code: 'H05',
    shortAxisLabelSq: 'Kultura',
    nameSq: 'Trashëgimia kulturore dhe kapitali intelektual',
    nameEn: 'Cultural Heritage and Intellectual Capital',
    interpretationSq:
      'Shqyrton ruajtjen, gjallërinë dhe integrimin zhvillimor të trashëgimisë materiale e jomateriale, institucioneve kulturore dhe prodhimit intelektual të Shkodrës.',
    interpretationEn:
      'Examines the preservation, vitality and developmental integration of tangible and intangible heritage, cultural institutions and intellectual output in Shkodër.',
    a1AssetsSq:
      'Kalaja e Rozafës, Muzeu Kombëtar i Fotografisë «Marubi», Teatri «Migjeni», Qendra Historike dhe trashëgimia muzikore e letrare.',
    a2CurrentConditionSq:
      'Kalaja e Rozafës regjistroi 157,827 vizitorë në vitin 2024; ndikimi ekonomik i integruar dhe kapaciteti menaxhues kulturor kërkojnë dokumentim të mëtejshëm.',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Shndërrimi i trashëgimisë kulturore dhe kapitalit intelektual në shtyllë të diplomacisë kulturore dhe ekonomisë kreative 12-mujore.',
    evidenceClassification: 'PARTIALLY VERIFIED',
    observations: [
      {
        figure: '157,827',
        labelSq: 'Vizitorë vjetorë në Kalanë e Rozafës (2024)',
        territoryScopeSq: 'Bashkia Shkodër — Monument Kulture',
        sourceSq: 'Ministria e Ekonomisë, Kulturës dhe Inovacionit (MEKI) / Administrata e Monumenteve (2024)',
        classification: 'VERIFIED',
      },
    ],
  },
  {
    code: 'H06',
    shortAxisLabelSq: 'Qeverisja',
    nameSq: 'Qeverisja institucionale dhe kapaciteti administrativ',
    nameEn: 'Institutional Governance and Administrative Capacity',
    interpretationSq:
      'Vlerëson profesionalizmin e administratës bashkiake, zbatimin e ligjit, planifikimin, menaxhimin e projekteve, transparencën dhe llogaridhënien institucionale.',
    interpretationEn:
      'Evaluates municipal administrative professionalism, legal compliance, planning, project execution, transparency and institutional accountability.',
    a1AssetsSq:
      'Kornizë ligjore e konsoliduar (Ligji 139/2015, Ligji 152/2013) dhe bazë profesionale lokale e diplomuar.',
    a2CurrentConditionSq:
      'Treguesit e zbatimit të ligjit të shërbimit civil, cilësisë së prokurimeve dhe kapacitetit të menaxhimit të projekteve janë në verifikim nga aktet parësore zyrtare.',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Administratë profesionale, e digjitalizuar dhe e aftë për planifikim shumëvjeçar dhe thithje të fondeve europiane.',
    evidenceClassification: 'MISSING',
    observations: [],
  },
  {
    code: 'H07',
    shortAxisLabelSq: 'Infrastruktura & Mjedisi',
    nameSq: 'Infrastruktura, planifikimi hapësinor dhe qëndrueshmëria mjedisore',
    nameEn: 'Infrastructure, Spatial Planning and Environmental Resilience',
    interpretationSq:
      'Analizon rrjetet bazë urbane e rurale, mobilitetin, planifikimin territorial, mbrojtjen nga rreziqet hidrologjike dhe menaxhimin e ekosistemeve natyrore.',
    interpretationEn:
      'Analyses urban and rural core networks, mobility, territorial planning, hydrological flood resilience and management of natural ecosystems.',
    a1AssetsSq:
      'Rezervati i Biosferës së Liqenit të Shkodrës dhe Lumit Buna (UNESCO, 142,578 ha), tradita urbane e çiklizmit dhe korridoret lidhëse rajonale.',
    a2CurrentConditionSq:
      'Ekspozimi hidrologjik në pellgun Drin–Bunë–Kir dhe gjendja e rrjeteve infrastrukturore në njësitë administrative kërkojnë të dhëna parësore të verifikuara me shtrirje të qartë territoriale.',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Planifikim hapësinor i qëndrueshëm, infrastrukturë mbrojtëse klimatike, mobilitet i gjelbër dhe shfrytëzim i mbrojtur i ekosistemit liqenor.',
    evidenceClassification: 'PARTIALLY VERIFIED',
    observations: [
      {
        figure: '142,578 ha',
        labelSq: 'Sipërfaqja e Rezervatit të Biosferës UNESCO (Liqeni i Shkodrës / Buna)',
        territoryScopeSq: 'Ekosistem ndërkufitar / Rajoni Shkodër (jo ekskluzivisht kufiri administrativ i bashkisë)',
        sourceSq: 'UNESCO — Man and the Biosphere (MAB) Programme',
        classification: 'VERIFIED',
      },
    ],
  },
  {
    code: 'H08',
    shortAxisLabelSq: 'Financat',
    nameSq: 'Autonomia fiskale dhe qëndrueshmëria financiare',
    nameEn: 'Fiscal Autonomy and Financial Sustainability',
    interpretationSq:
      'Analizon strukturën e të ardhurave vendore, varësinë nga transfertat qendrore, zbatimin e investimeve kapitale dhe qëndrueshmërinë buxhetore afatgjatë.',
    interpretationEn:
      'Analyses local revenue composition, central-transfer dependence, capital investment execution and long-term budgetary sustainability.',
    a1AssetsSq:
      'Bazë e potencialshme tatimore urbane, turizmi dhe qasje në instrumente bashkëfinancimi dhe fonde IPA III.',
    a2CurrentConditionSq:
      'Të dhënat paraprake të strukturës së buxhetit vendor tregojnë rreth 62% transferta qendrore kundrejt 37% të ardhura të veta dhe ~33% ekzekutim kapital (burime dytësore — në verifikim ndaj Thesarit/Ministrisë së Financave).',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Rritje e autonomisë fiskale, zbatim i qëndrueshëm i investimeve kapitale dhe thithje sistematike e fondeve konkurruese europiane.',
    evidenceClassification: 'PARTIALLY VERIFIED',
    observations: [
      {
        figure: '62% / 37%',
        labelSq: 'Transferta qendrore vs. të ardhura të veta (tregues paraprak)',
        territoryScopeSq: 'Bashkia Shkodër',
        sourceSq: 'Burim dytësor (Financat Vendore) — në verifikim parësor nga Ministria e Financave',
        classification: 'PARTIALLY VERIFIED',
      },
      {
        figure: '~33%',
        labelSq: 'Ekzekutimi i investimeve kapitale (2024, burim dytësor)',
        territoryScopeSq: 'Bashkia Shkodër',
        sourceSq: 'Burim dytësor — kërkon autentifikim parësor në raportin përfundimtar të Thesarit',
        classification: 'PARTIALLY VERIFIED',
      },
    ],
  },
  {
    code: 'H09',
    shortAxisLabelSq: 'Etika & Merita',
    nameSq: 'Etika qytetare, meritokracia dhe barazia e mundësive',
    nameEn: 'Civic Ethics, Meritocracy and Equality of Opportunity',
    interpretationSq:
      'Shqyrton besimin publik në institucione, integritetin e procedurave publike, konkurrencën e ndershme, barazinë e mundësive dhe pjesëmarrjen qytetare.',
    interpretationEn:
      'Examines public trust in institutions, procedural integrity, fair competition, equality of opportunity and civic participation.',
    a1AssetsSq:
      'Kulturë qytetare pluraliste, shoqëri civile lokale dhe mekanizma ligjorë për konsultimin publik dhe të drejtën e informimit.',
    a2CurrentConditionSq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme (shifrat e mëparshme të paverifikuara janë tërhequr në pritje të verifikimit të drejtpërdrejtë të akteve zyrtare).',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Forcim i meritokracisë, transparencës buxhetore e rekrutuese dhe rritje e besimit të qytetarëve te institucionet vendore.',
    evidenceClassification: 'MISSING',
    observations: [],
  },
  {
    code: 'H10',
    shortAxisLabelSq: 'Potenciali & Ndërkufiri',
    nameSq: 'Potenciali strategjik zhvillimor dhe integrimi ndërkufitar',
    nameEn: 'Strategic Development Potential and Cross-Border Integration',
    interpretationSq:
      'Analizon pozicionimin gjeo-ekonomik të Shkodrës në korridorin Adriatiko–Jonian, bashkëpunimin ndërkufitar me Malin e Zi, rrjetet e diasporës dhe konvergjencën me Bashkimin Europian.',
    interpretationEn:
      'Analyses Shkodër’s geo-economic positioning along the Adriatic–Ionian corridor, cross-border cooperation with Montenegro, diaspora networks and European Union convergence.',
    a1AssetsSq:
      'Kufiri i drejtpërdrejtë me Malin e Zi, dalja drejt Adriatikut dhe Alpeve, rrjeti ndërkombëtar i diasporës dhe programet IPA III ndërkufitare.',
    a2CurrentConditionSq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme (portofoli i verifikuar i projekteve ndërkufitare në inventarizim).',
    a3ConversionCapacitySq:
      'N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.',
    a4SustainablePotentialSq:
      'Pozicionimi i Shkodrës si nyje rajonale ndërkufitare e arsimit, ekonomisë së gjelbër, kulturës dhe integrimit europian.',
    evidenceClassification: 'MISSING',
    observations: [],
  },
];

// 06. FOUR HABITAT ASSESSMENT DIMENSIONS (A1–A4)
export const HABITAT_ASSESSMENT_DIMENSIONS = [
  {
    code: 'A1',
    titleSq: 'Pasuritë dhe burimet ekzistuese',
    titleEn: 'Intrinsic Assets and Resources',
    descriptionSq:
      'Identifikon kapitalin natyror, njerëzor, kulturor, gjeografik dhe institucional që Shkodra zotëron në mënyrë të brendshme, pavarësisht performancës aktuale qeverisëse.',
  },
  {
    code: 'A2',
    titleSq: 'Gjendja aktuale',
    titleEn: 'Current Condition',
    descriptionSq:
      'Dokumenton treguesit e verifikuar të gjendjes së tanishme, mangësitë strukturore dhe pabarazitë territoriale, duke shënuar me saktësi kur mungon evidenca e mjaftueshme.',
  },
  {
    code: 'A3',
    titleSq: 'Kapaciteti institucional për shfrytëzimin e burimeve',
    titleEn: 'Institutional Conversion Capacity',
    descriptionSq:
      'Vlerëson aftësinë aktuale organizative, rregullatore dhe teknike për t’i shndërruar pasuritë ekzistuese (A1) në rezultate të matshme publike.',
  },
  {
    code: 'A4',
    titleSq: 'Potenciali i zhvillimit të qëndrueshëm',
    titleEn: 'Sustainable Development Potential',
    descriptionSq:
      'Përcakton hapësirën realiste të përmirësimit afatgjatë drejt horizontit 2047, duke dalluar potencialin e zbatueshëm nga dëshirat e pabazuara.',
  },
] as const;

// 07. THREE-OUTLINE HABITAT RADAR
export const THREE_OUTLINE_RADAR_SPEC = [
  {
    id: 'outline1',
    number: 'Konturi 1 · Outline 1',
    titleSq: 'SHKODRA SOT',
    titleEn: 'Shkodër Today',
    strokeColor: '#2F384B',
    descriptionSq:
      'Pasqyron gjendjen aktuale të verifikuar të 10 fushave të habitatit (H01–H10) mbi bazën e treguesve parësorë të autentifikuar.',
    statusSq: 'Në pritje të validimit të shkallës së përbashkët',
  },
  {
    id: 'outline2',
    number: 'Konturi 2 · Outline 2',
    titleSq: 'KONTRIBUTI ZHVILLIMOR I MUNDSHËM',
    titleEn: 'Potential Developmental Contribution',
    strokeColor: '#009AE4',
    descriptionSq:
      'Paraqet kushtet e projektuara të habitatit që mund të arrihen përmes mobilizimit të aseteve dhe qeverisjes efektive — jo pikëzim personal i një kandidati.',
    statusSq: 'Projekt i kushtëzuar · Jo pikëzim kandidati',
  },
  {
    id: 'outline3',
    number: 'Konturi 3 · Outline 3',
    titleSq: 'HORIZONTI I KONVERGJENCËS EUROPIANE',
    titleEn: 'European Convergence Horizon (2047)',
    strokeColor: '#0F766E',
    descriptionSq:
      'Shënon horizontin afatgjatë të konvergjencës europiane (2047) në përputhje me hierarkinë e referencave E1–E4 dhe Direktivën e Zbatimit 03.',
    statusSq: 'Referenca krahasuese në përcaktim (Direktiva 03)',
  },
] as const;

// 08. EUROPEAN BENCHMARK HIERARCHY (E1–E4) & 7 COMPARATOR CRITERIA
export const EUROPEAN_BENCHMARK_HIERARCHY = [
  {
    code: 'E1',
    titleSq: 'Minimumi ligjor',
    titleEn: 'Statutory Legal Minimum',
    descriptionSq:
      'Detyrimet e panegociueshme të përcaktuara nga Kushtetuta, Ligji nr. 139/2015, Ligji nr. 152/2013 dhe standardet detyruese të sigurisë e transparencës publike.',
  },
  {
    code: 'E2',
    titleSq: 'Referenca e politikave europiane',
    titleEn: 'European Policy Reference',
    descriptionSq:
      'Standardet orientuese të politikave të Bashkimit Europian dhe Këshillit të Europës për qeverisjen vendore, mjedisin, kohezionin dhe kapitalin njerëzor.',
  },
  {
    code: 'E3',
    titleSq: 'Referenca e bashkive të krahasueshme',
    titleEn: 'Comparable Municipalities Reference',
    descriptionSq:
      'Bashki europiane me madhësi, strukturë urban–rurale dhe kontekst gjeo-ekonomik të krahasueshëm, të përzgjedhura me kritere transparente — hendeku ndaj E3 nuk nënkupton shkelje ligjore.',
  },
  {
    code: 'E4',
    titleSq: 'Kufiri i avancuar i zhvillimit europian',
    titleEn: 'Advanced European Development Frontier',
    descriptionSq:
      'Praktikat më të avancuara europiane të qëndrueshmërisë demografike, inovacionit lokal, neutralitetit klimatik dhe autonomisë fiskale (horizont orientues 2047).',
  },
] as const;

export const COMPARATOR_SELECTION_CRITERIA = [
  '1. Shkalla e popullsisë dhe pesha e qendrës urbane brenda territorit administrativ.',
  '2. Përbërja territoriale urban–rurale dhe prania e njësive periferike ose malore.',
  '3. Pozicioni gjeografik periferik ose ndërkufitar në korridoret europiane.',
  '4. Niveli i krahasueshëm i kompetencave vendore dhe autonomisë fiskale.',
  '5. Konteksti fillestar demografik dhe ekonomik i tranzicionit ose rigjenerimit.',
  '6. Disponueshmëria e të dhënave të harmonizuara (Eurostat City Statistics / LAU) me periudha të barabarta kohore.',
  '7. Prania e aseteve të krahasueshme natyrore, universitare dhe të trashëgimisë kulturore.',
] as const;

export const IMPLEMENTATION_DIRECTIVE_03_NOTE = {
  sq: 'Shënim metodologjik: Grupi përfundimtar i bashkive krahasuese dhe vlerat numerike të referencës (E1–E4) do të përcaktohen zyrtarisht në Direktivën e Zbatimit 03. Qytetet e përmendura më parë në drafte (p.sh. Janina, Alba Iulia, Klagenfurt) nuk trajtohen si standarde të finalizuara dhe dallimet ndaj tyre nuk nënkuptojnë mospërputhje ligjore.',
  en: 'Methodological note: The final comparator municipality cohort and numerical reference values (E1–E4) will be established in Implementation Directive 03. Cities referenced in earlier drafts are not treated as finalised peer benchmarks, and differences relative to peers do not imply statutory non-compliance.',
} as const;

// 09. DUAL-TRACK LEADERSHIP MODEL & 6 INSTITUTIONAL CONTINUITY MECHANISMS
export const DUAL_TRACK_LEADERSHIP = {
  track1: {
    code: 'SHINA I · TRACK I',
    titleSq: 'Qeverisja operacionale',
    titleEn: 'Operational Governance (2027–2031)',
    horizonSq: 'Horizonti i mandatit: 2027–2031',
    summarySq:
      'Siguron funksionimin e rregullt, ligjor, transparent dhe të matshëm të shërbimeve publike, menaxhimit buxhetor, mirëmbajtjes urbane–rurale dhe zbatimit të detyrimeve të Ligjit nr. 139/2015.',
    bulletsSq: [
      'Zbatim rigoroze i ligjshmërisë, prokurimeve publike dhe shërbimit civil meritokratik.',
      'Cilësi e besueshme e shërbimeve bazë në qendrën urbane dhe në të 11 njësitë administrative.',
      'Ekzekutim transparent i buxhetit dhe menaxhim efektiv i emergjencave hidrologjike e civile.',
    ],
  },
  track2: {
    code: 'SHINA II · TRACK II',
    titleSq: 'Transformimi strategjik',
    titleEn: 'Strategic Transformation (Beyond 2031)',
    horizonSq: 'Horizonte planifikimi (jo parashikime): 2037 (ndërmjetëm) · 2047 (Endgame)',
    summarySq:
      'Ndërton bazat strukturore për stabilizim demografik, ekonomi produktive, integrim universitar e ndërkufitar dhe konvergjencë europiane përtej ciklit të vetëm zgjedhor 4-vjeçar.',
    bulletsSq: [
      '2037 — Referencë e ndërmjetme planifikimi për konsolidimin e reformave strukturore dhe infrastrukturës.',
      '2047 — Horizonti Endgame i zhvillimit të qëndrueshëm (horizont planifikimi, jo parashikim determinist).',
      'Krijon kapacitete të qëndrueshme që i mbijetojnë ndërrimit të drejtuesve politikë.',
    ],
  },
  continuityMechanismsSq: [
    {
      code: 'K1',
      title: 'Planifikim strategjik shumëvjeçar',
      detail: 'Dokumente zhvillimore të miratuara me konsensus të gjerë dhe cikle rishikimi të pavarura nga kalendari zgjedhor.',
    },
    {
      code: 'K2',
      title: 'Memorie institucionale dhe arkivim i hapur',
      detail: 'Dokumentim sistematik i kontratave, studimeve të fizibilitetit, projekteve dhe treguesve bazë.',
    },
    {
      code: 'K3',
      title: 'Profesionalizim i shërbimit civil',
      detail: 'Mbrojtje e stafit teknik dhe njësive të projekteve nga qarkullimi politik pas zgjedhjeve.',
    },
    {
      code: 'K4',
      title: 'Protokolle transparente të dorëzimit institucional',
      detail: 'Inventar financiar, kontraktual dhe operativ i verifikueshëm në çdo tranzicion mandati.',
    },
    {
      code: 'K5',
      title: 'Koalicione publike me palë të interesuara',
      detail: 'Përfshirje e strukturuar e UNISHK-së, biznesit, shoqërisë civile dhe diasporës si garantë të vazhdimësisë.',
    },
    {
      code: 'K6',
      title: 'Monitorim i pavarur dhe rishikim periodik',
      detail: 'Raportim i rregullt mbi tregues të verifikueshëm dhe korrigjim i hapur i devijimeve metodologjike.',
    },
  ],
} as const;

// 10. INDEPENDENT BASELINE SCENARIO (2031 & 2047)
export const INDEPENDENT_BASELINE_SCENARIO = {
  titleSq: 'Skenari i Pavarur Bazë (2031 & 2047)',
  titleEn: 'Independent Baseline Scenario (2031 & 2047)',
  definitionSq:
    'Skenari bazë shqyrton trajektoren e mundshme të Bashkisë Shkodër në horizontet referuese 2031 dhe 2047 nën vazhdimin e prirjeve të dokumentuara dhe politikave ekzistuese, pa ndërhyrje shtesë strategjike. Ai shërben si pikë krahasimi kundrejt kontributit zhvillimor të mundshëm — asnjëherë si parashikim i garantuar.',
  fiveDistinctionsSq: [
    {
      num: '01',
      title: 'Prirjet historike të dokumentuara',
      detail: 'Seri kohore të verifikuara nga burime zyrtare (p.sh. Censet INSTAT 2011–2023), të ndara qartë nga projeksionet.',
    },
    {
      num: '02',
      title: 'Supozimet eksplicite të modelimit',
      detail: 'Çdo parametër i vazhdimësisë deklarohet hapur dhe mbetet i auditueshëm përpara çdo llogaritjeje.',
    },
    {
      num: '03',
      title: 'Projeksionet e kushtëzuara',
      detail: 'Tregojnë se çfarë ndodh nëse prirjet dhe politikat aktuale mbeten të pandryshuara — jo çfarë do të ndodhë detyrimisht.',
    },
    {
      num: '04',
      title: 'Varësitë e jashtme',
      detail: 'Identifikojnë faktorët jashtë kontrollit të bashkisë (politika makroekonomike, migracioni rajonal, tregu europian i punës, ndryshimet klimatike).',
    },
    {
      num: '05',
      title: 'Pasiguria dhe skenarët alternativë',
      detail: 'Paraqesin kufijtë e pasigurisë dhe mundësinë e trajektoreve alternative në rast të reformave ose goditjeve të jashtme.',
    },
  ],
} as const;

// 11. LEGAL AUTHORITY & IMPLEMENTATION FEASIBILITY (R1–R3 + 10 MANDATORY FIELDS)
export const LEGAL_AUTHORITY_TIERS = [
  {
    code: 'R1',
    titleSq: 'Përgjegjësi e drejtpërdrejtë bashkiake',
    titleEn: 'Direct Municipal Responsibility',
    descriptionSq:
      'Fusha ku Bashkia Shkodër ka kompetencë ligjore parësore dhe mjete të drejtpërdrejta vendimmarrjeje sipas Ligjit nr. 139/2015.',
  },
  {
    code: 'R2',
    titleSq: 'Përgjegjësi e përbashkët institucionale',
    titleEn: 'Shared Institutional Responsibility',
    descriptionSq:
      'Fusha ku rezultatet kërkojnë bashkërendim formal ndërmjet bashkisë, qeverisë qendrore, ministrive të linjës, universiteteve ose agjencive kombëtare.',
  },
  {
    code: 'R3',
    titleSq: 'Varësi nga faktorë të jashtëm',
    titleEn: 'Dependence on External Factors',
    descriptionSq:
      'Fusha të kushtëzuara ndjeshëm nga dinamika kombëtare, rajonale, ndërkombëtare, tregjet globale ose programe financimi të palëve të treta.',
  },
] as const;

export const FEASIBILITY_TEN_FIELDS_SQ = [
  '1. Baza ligjore dhe kompetenca statutore (R1 / R2 / R3).',
  '2. Aktori kryesor zbatues dhe institucionet partnere të domosdoshme.',
  '3. Kapaciteti teknik dhe burimet njerëzore të kërkuara në administratë.',
  '4. Kostot e vlerësuara dhe struktura e mundshme e financimit (fondet potenciale nuk paraqiten asnjëherë si të siguruara).',
  '5. Afati realist i përgatitjes, prokurimit dhe zbatimit.',
  '6. Kërkesat e planifikimit hapësinor, lejeve dhe vlerësimit mjedisor.',
  '7. Varësitë nga vendimmarrja e qeverisë qendrore ose këshillit bashkiak.',
  '8. Rreziqet kryesore operacionale, fiskale dhe ligjore.',
  '9. Treguesit e matshëm të zbatimit dhe mekanizmi i verifikimit.',
  '10. Qëndrueshmëria e mirëmbajtjes dhe kostove operative pas përfundimit të investimit.',
] as const;

// 12. DEVELOPMENTAL PRIORITIES & SYSTEMIC INTERDEPENDENCIES
export const PRIORITIES_AND_INTERDEPENDENCIES = {
  titleSq: 'Prioritetet Zhvillimore dhe Ndërvarësitë Sistemike',
  titleEn: 'Developmental Priorities and Systemic Interdependencies',
  principlesSq: [
    {
      title: 'Asnjë peshë numerike arbitrare mbi H01–H10',
      detail: 'Dhjetë fushat e habitatit nuk peshëzohen me koeficientë arbitrarë dhe nuk bashkohen në një pikëzim të vetëm kompozit.',
    },
    {
      title: 'Dallim ndërmjet matjes dhe prioritizimit strategjik',
      detail: 'Matja dokumenton gjendjen e çdo fushe veçmas; prioritizimi strategjik është vendim publik i argumentuar mbi sekuencën e ndërhyrjeve.',
    },
    {
      title: 'Dallim ndërmjet shoqërimit statistikor dhe shkakësisë',
      detail: 'Ndërvarësitë ndërmjet demografisë, pagave, arsimit dhe kapacitetit institucional analizohen me kujdes, pa supozuar lidhje shkakësore të pavërtetuara.',
    },
    {
      title: 'Shqyrtimi i aseteve të pashfrytëzuara',
      detail: 'Vëmendje e posaçme u kushtohet burimeve ekzistuese të Shkodrës (UNISHK, HTL, Rezervati UNESCO, Rozafa/trashëgimia kulturore, pozicioni ndërkufitar, diaspora).',
    },
  ],
} as const;

// 13. SCIENTIFIC EVIDENCE PROTOCOL
export const EVIDENCE_CLASSIFICATIONS: {
  code: EvidenceClassification;
  labelSq: string;
  descriptionSq: string;
  toneClass: string;
}[] = [
  {
    code: 'VERIFIED',
    labelSq: 'E verifikuar',
    descriptionSq: 'E dokumentuar drejtpërdrejt në burim parësor zyrtar ose akademik me shtrirje territoriale dhe periudhë kohore të qartë.',
    toneClass: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  },
  {
    code: 'PARTIALLY VERIFIED',
    labelSq: 'Pjesërisht e verifikuar',
    descriptionSq: 'E mbështetur pjesërisht, me kufizime të shkallës territoriale (p.sh. nivel Qarku), burim dytësor ose nevojë për autentifikim shtesë.',
    toneClass: 'text-amber-900 bg-amber-50 border-amber-200',
  },
  {
    code: 'UNSUPPORTED',
    labelSq: 'E pambështetur',
    descriptionSq: 'Pohim ose vlerë pa dokumentacion burimor të mjaftueshëm; nuk përdoret si fakt i provuar.',
    toneClass: 'text-slate-700 bg-slate-100 border-slate-300',
  },
  {
    code: 'CONTRADICTORY',
    labelSq: 'Kontradiktore',
    descriptionSq: 'Burime të ndryshme raportojnë vlera ose konkluzione të papërputhshme; mospërputhja dokumentohet hapur pa u fshehur.',
    toneClass: 'text-[#B91C1C] bg-rose-50 border-rose-200',
  },
  {
    code: 'MISSING',
    labelSq: 'Mungon evidenca',
    descriptionSq: 'Nuk disponohen të dhëna të verifikuara të mjaftueshme. Shënohet detyrimisht: «N/A — E pavlerësueshme për shkak të mungesës së evidencës së mjaftueshme.»',
    toneClass: 'text-slate-700 bg-slate-50 border-slate-200',
  },
];

export const FIFTEEN_EMPIRICAL_RECORD_FIELDS_SQ = [
  '1. Kodi unik i regjistrimit empirik',
  '2. Fusha e habitatit (H01–H10) ose boshti (B01–B08)',
  '3. Dimensioni diagnostik (A1–A4) ose kategoria e shtresës',
  '4. Emërtimi i saktë i treguesit',
  '5. Njësia matëse dhe përkufizimi operacional',
  '6. Shtrirja gjeografike (Bashkia / Qyteti / Njësitë / Qarku / Kombëtar)',
  '7. Periudha ose data referuese e vëzhgimit',
  '8. Vlera e raportuar ose statusi N/A',
  '9. Burimi parësor institucional ose akademik',
  '10. Referenca e saktë bibliografike / tabela / faqja / URL',
  '11. Niveli i verifikimit (VERIFIED / PARTIALLY VERIFIED / UNSUPPORTED / CONTRADICTORY / MISSING)',
  '12. Kufizimet metodologjike dhe shënimet e krahasueshmërisë',
  '13. Përputhja me mospërputhje të tjera të dokumentuara',
  '14. Data e rishikimit dhe audituesi përgjegjës',
  '15. Statusi i qarkullimit (Aktiv / Draft / I tërhequr)',
] as const;

export const GEOGRAPHIC_ELIGIBILITY_RULES_SQ = [
  'Njësia parësore analitike është Bashkia Shkodër.',
  'Të dhënat e qendrës urbane, njësive administrative rurale, Qarkut Shkodër dhe nivelit kombëtar dallohen shprehimisht dhe nuk përzihen asnjëherë brenda të njëjtit tregues apo grafik.',
  'Kur mungon zbërthimi zyrtar në nivel bashkie, shifra e qarkut shënohet me etiketë të qartë territoriale dhe klasifikim të kualifikuar.',
] as const;

// 14. LEADERSHIP EVIDENCE & EDITORIAL FAIRNESS
export const LEADERSHIP_FAIRNESS_PRINCIPLES_SQ = [
  'Kërkesa identike të evidencës dokumentare zbatohen pa përjashtim për të gjithë individët e përfshirë në regjistër.',
  'Atributet personale nuk nxirren kurrë nga përkatësia politike, pamja fizike, astrologjia apo supozime psikologjike të pambështetura.',
  'Prezumimi i pafajësisë respektohet absolutisht: hetimet e hapura, raportimet mediatike apo akuzat pa vendim gjyqësor të formës së prerë nuk paraqiten si fajësi.',
  'Regjistri nuk përmban renditje, pikëzim numerik, pragje eliminuese, mbështetje elektorale apo skualifikim.',
  'Çdo individ dhe subjekt ka të drejtë të barabartë përgjigjeje dhe korrigjimi dokumentar (D07).',
] as const;

// 15. PUBLICATION INTEGRITY STATEMENT (VERBATIM SQ BLOCK)
export const PUBLICATION_INTEGRITY_STATEMENT = {
  headingSq: 'Integriteti shkencor dhe kufijtë e studimit',
  headingEn: 'Scientific Integrity and Study Boundaries',
  paragraphsSq: [
    'NOVARIC® PARAGON® Shkodër 2027 është një kornizë kërkimore e pavarur dhe metodologjikisht e hapur, e drejtuar nga Dr. Alban Gj. THIKA pranë NOVARIC® Media House.',
    'Studimi paraqet vetëm evidencë të dokumentuar, dallon shprehimisht faktet e verifikuara nga hipotezat ose të dhënat e paplota, dhe shmang çdo pikëzim sintetik, renditje apo vlerësim të pambështetur të kandidatëve dhe organizatave politike.',
    'Treguesit për të cilët nuk disponohet evidencë e mjaftueshme parësore shënohen hapur si të pavlerësueshëm. Vizualizimet sasiore dhe krahasimet numerike europiane aktivizohen vetëm pas validimit të plotë të treguesve dhe metodës së matjes.',
    'Ky publikim qëndron në status parapamjeje (preview) deri në autorizimin shprehimor të publikimit nga Dr. Alban Gj. THIKA përmes NOVARIC® Governance & Knowledge Hub.',
  ],
} as const;

// 16. VERIFIED METHODOLOGICAL REFERENCES (REF-M01 to REF-M04)
export interface MethodologicalReference {
  code: string;
  citation: string;
  scopeSq: string;
  url: string;
}

export const VERIFIED_METHODOLOGICAL_REFERENCES: MethodologicalReference[] = [
  {
    code: 'REF-M01',
    citation:
      'OECD, European Union & Joint Research Centre (2008). Handbook on Constructing Composite Indicators: Methodology and User Guide. OECD Publishing, Paris.',
    scopeSq:
      'Korniza standarde ndërkombëtare për ndërtimin, validimin, ndjeshmërinë dhe kufijtë e treguesve të përbërë.',
    url: 'https://doi.org/10.1787/9789264043466-en',
  },
  {
    code: 'REF-M02',
    citation:
      'Eurostat. Methodological Manual on City Statistics (Urban Audit & Territorial Typologies). European Commission.',
    scopeSq:
      'Harmonizimi territorial (LAU / qytete / zona funksionale urbane) dhe krahasueshmëria statistikore e bashkive europiane.',
    url: 'https://ec.europa.eu/eurostat/web/cities/methodology',
  },
  {
    code: 'REF-M03',
    citation:
      'Council of Europe (1985). European Charter of Local Self-Government (ETS No. 122). Strasbourg.',
    scopeSq:
      'Parimet europiane të autonomisë vendore, kompetencave bashkiake dhe burimeve financiare të vetëqeverisjes.',
    url: 'https://www.coe.int/en/web/conventions/full-list?module=treaty-detail&treatynum=122',
  },
  {
    code: 'REF-M04',
    citation:
      'Council of Europe Treaty Office. Chart of signatures and ratifications of Treaty 122 (European Charter of Local Self-Government).',
    scopeSq:
      'Regjistri zyrtar i nënshkrimeve dhe ratifikimeve të Kartës Europiane të Autonomisë Lokale.',
    url: 'https://www.coe.int/en/web/conventions/full-list?module=signatures-by-treaty&treatynum=122',
  },
];

export const NON_CERTIFICATION_DISCLAIMER = {
  sq: 'Shënim mbi mos-certifikimin: Citimi i referencave metodologjike REF-M01 deri REF-M04 shërben ekskluzivisht për transparencë shkencore dhe nuk nënkupton miratim, validim, partneritet apo certifikim institucional të NOVARIC® PARAGON® nga OECD, Eurostat, Bashkimi Europian apo Këshilli i Europës.',
  en: 'Non-certification disclaimer: Citation of methodological references REF-M01 through REF-M04 is provided solely for scientific transparency and does not imply endorsement, validation, partnership or institutional certification of NOVARIC® PARAGON® by the OECD, Eurostat, the European Union or the Council of Europe.',
} as const;
