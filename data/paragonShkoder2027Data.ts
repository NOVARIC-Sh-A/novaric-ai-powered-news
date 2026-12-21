// NOVARIC® PARAGON® — Shkodër 2027: Beyond the Status Quo
// Consolidated Research Methodology and Scientific Integrity Framework
// Document ID: PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213 (13 December 2026)

export interface HeroVerifiedSignal {
  code: string;
  value: string;
  labelSq: string;
  territoryScopeSq: string;
  sourceSq: string;
  statusTag: string;
}

export interface VitruvianDimension {
  id: string;
  code: string;
  name: string;
  shortName: string;
  squareFloor: string;
  circleHorizon: string;
  shkoderRelevance: string;
}

export type CoverageStatus = 'documented' | 'partial' | 'pending';
export type CandidateCategory = 'pd_proposed' | 'incumbent_ps' | 'civic_academic';
export type CandidatePartyCode = 'PS' | 'PD' | 'PL' | 'PSD' | 'IND';

export interface CandidateDocumentaryRecord {
  id: string;
  name: string;
  category: CandidateCategory;
  partyCode: CandidatePartyCode;
  partyFullName: string;
  photoUrl?: string;
  documentedStatus: string;
  publicRoleSummary: string;
  certificationNote: string;
  coverage: {
    d01IdentityRole: CoverageStatus;
    d02AdminExperience: CoverageStatus;
    d03PublishedProgram: CoverageStatus;
    d04ConflictDeclarations: CoverageStatus;
    d05PublicStatements: CoverageStatus;
    d06AuditRecords: CoverageStatus;
  };
  documentedSources: string[];
  d07RightOfReplyStatus: string;
}

export interface WhitePaperDocument {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  date: string;
  status: string;
  pagesLabel: string;
  summary: string;
  keySections: string[];
  downloadContent: string;
}

export interface WithdrawnLegacyRecord {
  legacyCode: string;
  status: 'WITHDRAWN';
  withdrawnDate: '2026-12-13';
  supersededBy: 'PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213';
  reasonSq: string;
}

// Verified-only headline territorial observations (zero ESS, zero synthetic scores, explicit territorial scope)
export const HERO_KEY_SIGNALS: HeroVerifiedSignal[] = [
  {
    code: 'H01 · BASHKIA',
    value: '102,434',
    labelSq: 'Popullsia rezidente e Bashkisë Shkodër (Censi 2023; −24.5% ndaj 2011)',
    territoryScopeSq: 'Bashkia Shkodër',
    sourceSq: 'INSTAT, Censi 2023 (E4)',
    statusTag: 'VERIFIED',
  },
  {
    code: 'H01 · PLAKJA',
    value: '131.6',
    labelSq: 'Indeksi i plakjes: persona 65+ për 100 fëmijë 0–14 (nga 60.6 në 2011)',
    territoryScopeSq: 'Bashkia Shkodër',
    sourceSq: 'INSTAT, Censi 2023 (E4)',
    statusTag: 'VERIFIED',
  },
  {
    code: 'H02 · QARKU',
    value: '57,043 ALL',
    labelSq: 'Paga mesatare bruto mujore (nivel Qarku Shkodër — jo vetëm bashkia)',
    territoryScopeSq: 'Qarku Shkodër',
    sourceSq: 'INSTAT — Statistikat Rajonale të Pagave',
    statusTag: 'PARTIALLY VERIFIED',
  },
  {
    code: 'H05 · KULTURA',
    value: '157,827',
    labelSq: 'Vizitorë vjetorë të dokumentuar në Kalanë e Rozafës (2024)',
    territoryScopeSq: 'Bashkia Shkodër — Monument Kulture',
    sourceSq: 'MEKI / Administrata e Monumenteve (2024)',
    statusTag: 'VERIFIED',
  },
];

// Layer B — 8 Vitruvian Dimensions (B01–B08): Pure analytical taxonomy, ZERO synthetic scores or thresholds
export const VITRUVIAN_DIMENSIONS: VitruvianDimension[] = [
  {
    id: 'b01',
    code: 'IND-B01-L',
    name: 'Formimi Intelektual',
    shortName: 'Formimi Intelektual',
    squareFloor: 'Kuptim i dokumentuar i legjislacionit vendor, buxhetimit publik dhe të dhënave parësore të bashkisë.',
    circleHorizon: 'Sintezë ndërdisiplinore e politikave ekonomike, demografike dhe urbane në përputhje me standardet europiane.',
    shkoderRelevance: 'Themelore për të analizuar ndërvarësitë ndërmjet 10 fushave të habitatit (H01–H10) pa supozime arbitrare.',
  },
  {
    id: 'b02',
    code: 'IND-B02-L',
    name: 'Integriteti Moral',
    shortName: 'Integriteti Moral',
    squareFloor: 'Pajtueshmëri e plotë me deklarimin e pasurisë, konfliktin e interesit dhe Kodin e Etikës.',
    circleHorizon: 'Kulturë institucionale e transparencës, meritokracisë dhe respektimit të barazisë së mundësive.',
    shkoderRelevance: 'Kritike për forcimin e etikës qytetare, meritokracisë dhe besimit publik (H09).',
  },
  {
    id: 'b03',
    code: 'IND-B03-L',
    name: 'Pjekuria Psikologjike',
    shortName: 'Pjekuria Psikologjike',
    squareFloor: 'Qëndrueshmëri në vendimmarrje, respektim i procedurave institucionale dhe komunikim publik i përgjegjshëm.',
    circleHorizon: 'Drejtim i ekuilibruar në kriza hidrologjike ose administrative dhe hapje ndaj rishikimit të pavarur shkencor.',
    shkoderRelevance: 'E rëndësishme për menaxhimin e emergjencave dhe ndërtimin e bashkëpunimit përtej cikleve zgjedhore.',
  },
  {
    id: 'b04',
    code: 'IND-B04-L',
    name: 'Kompetenca Profesionale',
    shortName: 'Kompetenca Profesionale',
    squareFloor: 'Menaxhim i rregullt i shërbimeve publike, prokurimeve, kontratave dhe ekzekutimit buxhetor.',
    circleHorizon: 'Kapacitet i provuar në planifikim projektesh shumëvjeçare, menaxhim financiar dhe thithje fondesh europiane.',
    shkoderRelevance: 'Lidh drejtpërdrejt kapacitetin institucional (H06) me qëndrueshmërinë fiskale (H08).',
  },
  {
    id: 'b05',
    code: 'IND-B05-L',
    name: 'Inteligjenca Sociale',
    shortName: 'Inteligjenca Sociale',
    squareFloor: 'Konsultim i rregullt publik, dialog funksional me këshillin bashkiak dhe bashkëpunim me komunitetet.',
    circleHorizon: 'Ndërtim koalicionesh të qëndrueshme ndërmjet UNISHK-së, biznesit, shoqërisë civile dhe diasporës.',
    shkoderRelevance: 'E domosdoshme për përfshirjen e të 11 njësive administrative urbane dhe rurale (H04).',
  },
  {
    id: 'b06',
    code: 'IND-B06-L',
    name: 'Vetëdija Kulturore dhe Historike',
    shortName: 'Vetëdija Kulturore',
    squareFloor: 'Respektim ligjor i zonave të mbrojtura historike dhe mbështetje e institucioneve kulturore vendore.',
    circleHorizon: 'Integrim i trashëgimisë (Rozafa, Marubi, Migjeni) me zhvillimin urban, edukimin dhe ekonominë kreative.',
    shkoderRelevance: 'Mbron kapitalin intelektual dhe trashëgiminë e Shkodrës si shtyllë zhvillimi afatgjatë (H05).',
  },
  {
    id: 'b07',
    code: 'IND-B07-L',
    name: 'Vizioni Strategjik',
    shortName: 'Vizioni Strategjik',
    squareFloor: 'Planifikim vjetor koherent i shërbimeve dhe prioriteteve buxhetore brenda kompetencave R1–R2.',
    circleHorizon: 'Orientim i qartë drejt horizonteve të planifikimit 2031, 2037 dhe 2047 (Endgame) me mekanizma kontinuiteti.',
    shkoderRelevance: 'Përcakton kalimin nga administrimi i përditshëm drejt transformimit strukturor (Seksioni 09).',
  },
  {
    id: 'b08',
    code: 'IND-B08-L',
    name: 'Përgjegjësia Institucionale',
    shortName: 'Përgjegjësia Institucionale',
    squareFloor: 'Respektim i Ligjit nr. 139/2015, Ligjit nr. 152/2013, transparencës së akteve dhe llogaridhënies publike.',
    circleHorizon: 'Administratë profesionale e shkëputur nga qarkullimi partiak, me arkivim të hapur dhe dorëzim transparent mandati.',
    shkoderRelevance: 'Garanton funksionimin e shtetit të së drejtës në nivel vendor dhe kontinuitetin institucional (K1–K6).',
  },
];

// Renditje strikte alfabetike e 14 emrave të diskutuar publikisht — PA RENDITJE, PA PIKËZIM, PA ASTROLOGJI, PA MBËSHTETJE
// Seksioni 14: Kërkesa identike dokumentare për të gjithë individët.
export const CANDIDATE_REGISTER: CandidateDocumentaryRecord[] = [
  {
    id: 'adela-kryeziu',
    name: 'Adela KRYEZIU',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/adela_kryeziu_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Figurë publike lokale e përfshirë në listën e propozimeve të strukturave vendore të Partisë Demokratike në Shkodër.',
    certificationNote: 'Jo e certifikuar zyrtarisht si kandidate nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Njoftime publike mbi konsultimet e Degës PD Shkodër (Dhjetor 2026)', 'Arkivi mediatik vendor'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'aleksander-marleci',
    name: 'Aleksandër MARLECI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/aleksander_marleci_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Përfaqësues i diskutuar në procesin konsultativ të strukturave lokale të Partisë Demokratike për Bashkinë Shkodër.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Lista konsultative e strukturave lokale të PD Shkodër (1 Dhjetor 2026)', 'Raportime publike lokale'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'ardit-cylybyli',
    name: 'Ardit ÇYLYBYLI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/ardit_cylybyli_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Emër i qarkulluar në diskutimet e strukturave lokale të Partisë Demokratike për zgjedhjet vendore 2027 në Shkodër.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Njoftime publike mbi konsultimet lokale të PD (1 Dhjetor 2026)'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'astrit-bushati',
    name: 'Astrit BUSHATI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/astrit_bushati_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Ish-deputet dhe përfaqësues politik me prani të dokumentuar në jetën publike të Qarkut Shkodër, i përmendur në konsultimet e PD-së.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'documented',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'partial',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'partial',
    },
    documentedSources: ['Arkivi i Kuvendit të Shqipërisë', 'ILDKPKI (deklarime historike publike)', 'Konsultimet lokale të PD (Dhjetor 2026)'],
    d07RightOfReplyStatus: 'E hapur për përditësim dhe të drejtë përgjigjeje (10 ditë pune).',
  },
  {
    id: 'bardh-spahia',
    name: 'Bardh SPAHIA',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/bardh_spahia_passport.jpg',
    documentedStatus: 'Ish-Kryetar i Bashkisë Shkodër · Emër i diskutuar në strukturat e PD',
    publicRoleSummary: 'Ish-Kryetar i Bashkisë Shkodër (2022–2023) dhe ish-deputet, me histori të dokumentuar ekzekutive vendore dhe parlamentare.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'documented',
      d03PublishedProgram: 'partial',
      d04ConflictDeclarations: 'documented',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'documented',
    },
    documentedSources: ['Akte publike të Bashkisë Shkodër (2022–2023)', 'Arkivi i Kuvendit të Shqipërisë', 'Raporte publike auditimi & media kombëtare'],
    d07RightOfReplyStatus: 'E hapur për vërejtje zyrtare dhe korrigjime dokumentare (10 ditë pune).',
  },
  {
    id: 'benet-beci',
    name: 'Benet BECI',
    category: 'incumbent_ps',
    partyCode: 'PS',
    partyFullName: 'Partia Socialiste e Shqipërisë (PS)',
    photoUrl: '/assets/benet_beci_passport.jpg',
    documentedStatus: 'Kryetar aktual në detyrë i Bashkisë Shkodër (PS)',
    publicRoleSummary: 'Kryetar aktual i Bashkisë Shkodër (nga viti 2023), ish-deputet dhe ish-drejtues ekzekutiv i institucioneve publike qendrore (FSHZH, KESH).',
    certificationNote: 'Kryetar në detyrë; jo i certifikuar ende si kandidat për mandatin 2027 nga KQZ deri më 13 Dhjetor 2026. Trajtohet me standarde identike dokumentare (pa pikëzim numerik).',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'documented',
      d03PublishedProgram: 'documented',
      d04ConflictDeclarations: 'documented',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'documented',
    },
    documentedSources: ['Portali zyrtar i Bashkisë Shkodër (2023–2026)', 'Akte publike buxhetore të Bashkisë Shkodër', 'Arkivi publik i ILDKPKI dhe institucioneve shtetërore'],
    d07RightOfReplyStatus: 'E hapur për komunikim zyrtar institucional dhe të drejtë përgjigjeje (10 ditë pune).',
  },
  {
    id: 'eliona-shkrela',
    name: 'Eliona SHKRELA',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/eliona_shkrela_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Përfaqësuese e jetës publike lokale dhe anëtare e diskutuar në listën e propozimeve të strukturave të PD Shkodër.',
    certificationNote: 'Jo e certifikuar zyrtarisht si kandidate nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Konsultimet e strukturave lokale të PD Shkodër (1 Dhjetor 2026)', 'Prononcime publike në mediat vendore'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'greta-bardeli',
    name: 'Greta BARDELI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/greta_bardeli_passport.jpg?v=2',
    documentedStatus: 'Deputete e Kuvendit të Shqipërisë · Emër i diskutuar në strukturat e PD',
    publicRoleSummary: 'Deputete e Qarkut Shkodër në Kuvendin e Shqipërisë, juriste dhe ish-kryetare e Këshillit të Qarkut Shkodër.',
    certificationNote: 'Jo e certifikuar zyrtarisht si kandidate nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'documented',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'documented',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'partial',
    },
    documentedSources: ['Kuvendi i Shqipërisë — Profili zyrtar parlamentar', 'ILDKPKI (deklarime vjetore)', 'Konsultimet lokale të PD (Dhjetor 2026)'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni programor dhe të drejtë përgjigjeje (10 ditë pune).',
  },
  {
    id: 'irena-shestani',
    name: 'Irena SHESTANI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/irena_shestani_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Këshilltare bashkiake dhe përfaqësuese lokale e propozuar në konsultimet e strukturave të PD në Shkodër.',
    certificationNote: 'Jo e certifikuar zyrtarisht si kandidate nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Procesverbale publike të Këshillit Bashkiak Shkodër', 'Konsultimet e strukturave lokale të PD (1 Dhjetor 2026)'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'kliti-hoti',
    name: 'Kliti HOTI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/kliti_hoti_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Profesionist i shëndetësisë dhe përfaqësues publik i diskutuar në procesin konsultativ të PD-së në Shkodër.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Lista konsultative e PD Shkodër (1 Dhjetor 2026)', 'Arkivi i shtypit lokal'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'nora-deda',
    name: 'Nora DEDA',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/nora_deda_passport.jpg',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Përfaqësuese e komunitetit profesional dhe politik lokal e përfshirë në konsultimet e strukturave vendore të PD-së.',
    certificationNote: 'Jo e certifikuar zyrtarisht si kandidate nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Konsultimet e strukturave lokale të PD Shkodër (1 Dhjetor 2026)'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'romeo-gurakuqi',
    name: 'Romeo GURAKUQI',
    category: 'civic_academic',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/romeo_gurakuqi_passport.jpg?v=2',
    documentedStatus: 'Historian, pedagog dhe ish-deputet · Zë akademik dhe i diskutuar në qarqet e PD',
    publicRoleSummary: 'Profesor i historisë, studiues dhe ish-deputet i Qarkut Shkodër, me kontribute të dokumentuara akademike dhe parlamentare.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'documented',
      d03PublishedProgram: 'partial',
      d04ConflictDeclarations: 'documented',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'partial',
    },
    documentedSources: ['Arkivi i Kuvendit të Shqipërisë', 'Botime akademike dhe institucione universitare', 'Debati publik për Shkodrën 2027'],
    d07RightOfReplyStatus: 'E hapur për vërejtje dhe plotësim dokumentar (10 ditë pune).',
  },
  {
    id: 'senada-mehmeti',
    name: 'Senada MEHMETI',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/senada_mehmeti_passport.jpg?v=2',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Përfaqësuese e strukturave lokale dhe e përfshirë në diskutimet publike të PD-së për garën bashkiake 2027.',
    certificationNote: 'Jo e certifikuar zyrtarisht si kandidate nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'partial',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Konsultimet e strukturave lokale të PD Shkodër (1 Dhjetor 2026)'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
  {
    id: 'ted-kopliku',
    name: 'Ted KOPLIKU',
    category: 'pd_proposed',
    partyCode: 'PD',
    partyFullName: 'Partia Demokratike e Shqipërisë (PD)',
    photoUrl: '/assets/candidates/ted_kopliku_passport.jpg?v=2',
    documentedStatus: 'Emër i propozuar në konsultimet e strukturave lokale të PD (1 Dhjetor 2026)',
    publicRoleSummary: 'Përfaqësues politik lokal me prani të dokumentuar në debatin publik të Shkodrës, i përmendur në konsultimet e PD-së.',
    certificationNote: 'Jo i certifikuar zyrtarisht si kandidat nga KQZ deri më 13 Dhjetor 2026.',
    coverage: {
      d01IdentityRole: 'documented',
      d02AdminExperience: 'partial',
      d03PublishedProgram: 'pending',
      d04ConflictDeclarations: 'pending',
      d05PublicStatements: 'documented',
      d06AuditRecords: 'pending',
    },
    documentedSources: ['Konsultimet e strukturave lokale të PD Shkodër (1 Dhjetor 2026)', 'Prononcime publike në mediat vendore dhe kombëtare'],
    d07RightOfReplyStatus: 'E hapur për depozitim dokumentacioni biografik dhe programor (10 ditë pune).',
  },
];

// Current downloadable methodology & governance documents (aligned strictly with PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213)
export const WHITE_PAPER_DOCUMENTS: WhitePaperDocument[] = [
  {
    id: 'prm-methodology-v1',
    code: 'PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213',
    title: 'Metodologjia e Konsoliduar e Kërkimit dhe Korniza e Integritetit Shkencor',
    subtitle: 'Consolidated Research Methodology and Scientific Integrity Framework — Shkodër 2027 (Beyond the Status Quo)',
    date: 'Data e referencës: 13 Dhjetor 2026',
    status: 'Parapamje (Preview) · Në pritje të autorizimit nga Dr. Alban Gj. THIKA',
    pagesLabel: 'Seksionet 01–17 · Dokumenti Kanonik Aktiv',
    summary:
      'Përcakton arkitekturën e konsoliduar me katër shtresa të pavarura (A–D), 10 fushat kanonike të habitatit (H01–H10), 4 dimensionet diagnostike (A1–A4), Radarin 10-boshtor pa konture numerike deri në validim, hierarkinë europiane E1–E4, modelin me dy shina të lidershipit dhe protokollin e integritetit shkencor.',
    keySections: [
      '01–04. Autoriteti i Zbatimit, Identiteti i Publikimit, Filozofia e Kërkimit dhe Katër Shtresat e Pavarura (A–D)',
      '05–07. 10 Fushat Kanonike (H01–H10), Dimensionet A1–A4 dhe Radari me Tre Konture (pa poligone të simuluara)',
      '08–11. Hierarkia Europiane E1–E4, Modeli me Dy Shina (2027–2031 / 2037 / 2047), Skenari Bazë dhe Kompetencat R1–R3',
      '12–17. Protokolli i Evidencës, Drejtësia Editoriale, Referencat REF-M01–M04 dhe Njoftimi i Tërheqjes së Vlerave të Pavlefshme',
    ],
    downloadContent: `# NOVARIC® PARAGON® — SHKODËR 2027 — BEYOND THE STATUS QUO
## Metodologjia e Konsoliduar e Kërkimit dhe Korniza e Integritetit Shkencor
Document ID: PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213
Reference date: 13 December 2026
Research direction: Dr. Alban Gj. THIKA
Platform: NOVARIC® Media House (https://media.novaric.al)
Status: PREVIEW ONLY — pending explicit publication authorisation by Dr. Alban Gj. THIKA through the NOVARIC® Governance & Knowledge Hub.

## 1. IDENTITETI DHE PARIMI THEMELOR
"Qyteti nuk duhet të përshtatet me kufizimet e drejtuesit. Është drejtuesi ai që duhet të zotërojë kapacitetet për t'iu përgjigjur kompleksitetit dhe potencialit të qytetit." — Dr. Alban Gj. THIKA

## 2. KATËR SHTRESAT E PAVARURA TË KËRKIMIT
- Layer A (Habitati): 10 fusha kanonike (H01–H10) dhe 4 dimensione diagnostike (A1–A4), plotësisht të pavarura nga kandidatët dhe partitë.
- Layer B (Formimi dhe Kapacitetet Drejtuese): 8 dimensione Vitruviane (B01–B08), pa pikëzim sintetik dhe pa nxjerrje atributesh nga astrologjia, pamja apo përkatësia politike.
- Layer C (Përputhshmëria Drejtues–Habitat): Shqyrtimi brenda kufijve ligjorë R1–R3 dhe fizibilitetit real (10 fusha dokumentimi).
- Layer D (Mjedisi Politiko-Institucional): Analizë e ndarë nga kapacitetet personale.

## 3. DHJETË FUSHAT KANONIKE TË HABITATIT (H01–H10)
H01 Qëndrueshmëria demografike dhe dinamikat e popullsisë
H02 Vitaliteti ekonomik dhe punësimi produktiv
H03 Arsimi dhe kapitali njerëzor
H04 Struktura shoqërore, standardi i jetesës dhe strehimi
H05 Trashëgimia kulturore dhe kapitali intelektual
H06 Qeverisja institucionale dhe kapaciteti administrativ
H07 Infrastruktura, planifikimi hapësinor dhe qëndrueshmëria mjedisore
H08 Autonomia fiskale dhe qëndrueshmëria financiare
H09 Etika qytetare, meritokracia dhe barazia e mundësive
H10 Potenciali strategjik zhvillimor dhe integrimi ndërkufitar

## 4. NJOFTIMI I KORRIGJIMIT DHE TËRHEQJES SË TË DHËNAVE (SEKSIONI 17)
«Versionet paraprake përmbanin tregues dhe pragje numerike për të cilat nuk ishte dokumentuar një metodë e mjaftueshme validimi. Këto vlera janë tërhequr dhe nuk përdoren në metodologjinë aktuale.»

## 5. REFERENCAT METODOLOGJIKE TË VERIFIKUARA
- REF-M01: OECD/EU/JRC (2008) — https://doi.org/10.1787/9789264043466-en
- REF-M02: Eurostat City Statistics Methodology — https://ec.europa.eu/eurostat/web/cities/methodology
- REF-M03: Council of Europe ETS No. 122 — https://www.coe.int/en/web/conventions/full-list?module=treaty-detail&treatynum=122
- REF-M04: Council of Europe Treaty 122 Signatures & Ratifications — https://www.coe.int/en/web/conventions/full-list?module=signatures-by-treaty&treatynum=122`,
  },
  {
    id: 'mth-vitruvian-v1',
    code: 'MTH-GOV-PARAGON-VITRUVIAN-LEADERSHIP-v1.0',
    title: 'Korniza e Lidershipit Vitruvian dhe Modeli me Dy Shina (Shtresa B)',
    subtitle: '8 boshtet analitike B01–B08, Qeverisja Operacionale (2027–2031), Transformimi Strategjik dhe Drejtësia Editoriale',
    date: 'Përditësuar: 13 Dhjetor 2026',
    status: 'Parapamje (Preview) · Pa pikëzim numerik',
    pagesLabel: '8 Dimensione · Seksionet 04, 09, 11, 14',
    summary:
      'Specifikon 8 dimensionet e Modelit Vitruvian si kornizë kualitative-dokumentare pa pragje numerike të tërhequra, modelin me dy shina të qeverisjes, 6 mekanizmat e kontinuitetit institucional dhe rregullat strikte të drejtësisë editoriale.',
    keySections: [
      'Gjeometria Vitruviane: Katrori Ligjor (Ligji 139/2015) dhe Rrethi i Transformimit Strategjik',
      'Modeli me Dy Shina: Qeverisja operacionale (2027–2031) dhe Transformimi strategjik (2037 / 2047)',
      'Kompetencat R1–R3 dhe 10 fushat e detyrueshme të dokumentimit të zbatueshmërisë',
      'Standardet identike D01–D07, prezumimi i pafajësisë dhe e drejta e përgjigjes (10 ditë pune)',
    ],
    downloadContent: `# KORNIZA E LIDERSHIPIT VITRUVIAN — NOVARIC® PARAGON®
Kodi: MTH-GOV-PARAGON-VITRUVIAN-LEADERSHIP-v1.0 (nën PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213)
Data: 13 Dhjetor 2026 · Status: PARAPAMJE (PREVIEW)

## 1. TETË DIMENSIONET (IND-B01-L – IND-B08-L)
B01 Formimi Intelektual | B02 Integriteti Moral | B03 Pjekuria Psikologjike | B04 Kompetenca Profesionale | B05 Inteligjenca Sociale | B06 Vetëdija Kulturore dhe Historike | B07 Vizioni Strategjik | B08 Përgjegjësia Institucionale.
Asnjë prag apo pikëzim numerik sintetik nuk zbatohet mbi këto dimensione.

## 2. MODELI ME DY SHINA
- Shina I (Qeverisja operacionale, 2027–2031): Ligjshmëri, shërbime publike, ekzekutim buxhetor dhe llogaridhënie.
- Shina II (Transformimi strategjik, përtej 2031): Horizonte planifikimi 2037 (ndërmjetëm) dhe 2047 (Endgame) — jo parashikime deterministe.

## 3. DREJTËSIA EDITORIALE (SEKSIONI 14)
Kërkesa identike dokumentare për të gjithë individët. Pa astrologji, pa hamendësime mbi pamjen apo përkatësinë politike, pa renditje dhe me respektim të plotë të prezumimit të pafajësisë.`,
  },
  {
    id: 'dos-h01-review',
    code: 'DOS-GOV-PARAGON-SHKODER-H01-v4.1-20261208',
    title: 'Independent Review of H01 — Demographic Sustainability and Population Dynamics',
    subtitle: 'Conditional acceptance — urban/rural contraction, generational shift, suspended normalization & literature audit',
    date: 'Reviewed: 8–9 December 2026 (aligned under v1.0 · 13 Dec 2026)',
    status: 'Conditional Acceptance · Further Validation Required',
    pagesLabel: '7 Audit Sections · 11 Mandate Gates',
    summary:
      'Independent methodological review of Habitat Domain H01. Accepts the conceptual distinction between urban core (−12.99%) and rural administrative units (−38.60%) plus generational shift (aging ratio 60.58 → 131.58), while suspending all unvalidated normalized scores pending primary-source authentication and peer-reviewed literature verification.',
    keySections: [
      '1. Compliance with Corrective Mandate (11 audit gates)',
      '2. Demographic Transformation 2011–2023 (Bashkia 135,612 → 102,434 / −24.46%, Qarku −28.32%)',
      '3. Generational Structure (0–14: −42.70%, 15–64: −28.01%, 65+: +24.45%; Aging ratio 60.58 → 131.58)',
      '4–7. 12-Year Horizon Correction, Suspended Scores, Literature Target & Leadership Implications',
    ],
    downloadContent: `# NOVARIC® PARAGON® — SHKODËR 2027
## Independent Review of H01 — Demographic Sustainability and Population Dynamics
Document: DOS-GOV-PARAGON-SHKODER-H01-v4.1-20261208
Verdict: Conditional acceptance — further validation required
Superseding methodology: PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213

## KEY REPORTED OBSERVATIONS (2011–2023, SUBJECT TO PRIMARY AUTHENTICATION)
- Bashkia Shkodër: 135,612 → 102,434 (−24.46%, −33,178 residents)
- Qarku Shkodër: −28.32% (−60,987 residents)
- Urban core: 74,828 → 65,110 (−12.99%)
- Rural administrative units: 60,784 → 37,324 (−38.60%)
- Aging ratio (65+ per 100 children 0–14): 60.58 (2011) → 131.58 (2023)

## SUSPENDED SCORES NOTICE
All earlier normalized numerical scores and unvalidated thresholds remain suspended and withdrawn under Section 17 of PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213.`,
  },
];

// SECTION 17 AUDIT PRESERVATION — Historical records retained internally ONLY with explicit WITHDRAWN status.
// NEVER render these records as active scores, gauges, charts, or current methodology figures.
export const WITHDRAWN_LEGACY_ARCHIVE: WithdrawnLegacyRecord[] = [
  {
    legacyCode: 'LEGACY-ESS-COMPOSITE-H01-H06-SHCD',
    status: 'WITHDRAWN',
    withdrawnDate: '2026-12-13',
    supersededBy: 'PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213',
    reasonSq:
      'Formula ESS, gjysmë-harqet përqindore dhe vlerat kompozite të mëparshme janë tërhequr për mungesë të dokumentimit të mjaftueshëm të validimit.',
  },
  {
    legacyCode: 'LEGACY-VITRUVIAN-THRESHOLDS-AND-CANDIDATE-SCORES',
    status: 'WITHDRAWN',
    withdrawnDate: '2026-12-13',
    supersededBy: 'PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213',
    reasonSq:
      'Pragjet numerike të lidershipit, pikëzimet individuale, hendeqet numerike të konvergjencës, pragjet Veto/CLEP/BARS dhe simulimet editoriale janë tërhequr plotësisht.',
  },
  {
    legacyCode: 'LEGACY-PEER-CITY-BENCHMARKS-AND-UNVERIFIED-FIGURES',
    status: 'WITHDRAWN',
    withdrawnDate: '2026-12-13',
    supersededBy: 'PRM-GOV-PARAGON-SHKODER-METHODOLOGY-v1.0-20261213',
    reasonSq:
      'Qytetet krahasuese të paraqitura si standarde të finalizuara dhe shifrat e paverifikuara nga burime parësore janë tërhequr në pritje të Direktivës së Zbatimit 03 dhe verifikimit parësor.',
  },
];
