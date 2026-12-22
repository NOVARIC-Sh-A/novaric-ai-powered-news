// NOVARIC® PARAGON® Shkodër 2027 — Layer B & Layer D navigation, banners, and SEO.
// Live methodological framework published 21 December 2026 (owner-authorized).
// G08 (candidate assessment) and G09 (independent legal review) remain deferred.

export type ParagonLayerBDPageKey =
  | 'paragonLayerB'
  | 'paragonLiterature'
  | 'paragonStatutory'
  | 'paragonLayerD'
  | 'paragonEvidenceDependencies'
  | 'paragonVitruvian';

export const PARAGON_LAYER_BD_STATUS_BANNER = {
  sq: 'Faza VII/IX — Korniza metodologjike e publikuar (21 Dhjetor 2026); G08 (vlerësimi i kandidatëve) dhe G09 (rishikimi i pavarur ligjor) mbeten të shtyra; R4B-3 mbetet e hapur dhe e paporositur.',
  en: 'Phase VII/IX — Published methodological framework (21 December 2026); G08 (candidate assessment) and G09 (independent legal review) remain deferred; R4B-3 remains open and uncommissioned.',
} as const;

export const PARAGON_LAYER_BD_PAGES: {
  key: ParagonLayerBDPageKey;
  url: string;
  shortSq: string;
  shortEn: string;
  titleSq: string;
  titleEn: string;
  seoTitle: string;
  seoDescription: string;
}[] = [
  {
    key: 'paragonLayerB',
    url: '/?page=paragonLayerB',
    shortSq: 'Shtresa B',
    shortEn: 'Layer B',
    titleSq: 'Shtresa B — Kërkesat e lidershipit B01–B08 dhe gjurmueshmëria H→B',
    titleEn: 'Layer B — Leadership Requirements B01–B08 & H→B Traceability',
    seoTitle:
      'Shtresa B — Kërkesat e lidershipit B01–B08 dhe gjurmueshmëria H→B | NOVARIC® PARAGON® Shkodër 2027',
    seoDescription:
      'Korniza metodologjike e Shtresës B: kërkesat e lidershipit B01–B08 të kërkuara nga Habitati, gjurmueshmëria H→B dhe treguesit e verifikimit institucional. Pa pikë, pa pesha, pa vlerësim individësh.',
  },
  {
    key: 'paragonLiterature',
    url: '/?page=paragonLiterature',
    shortSq: 'Literatura',
    shortEn: 'Literature',
    titleSq: 'Literatura akademike dhe vlefshmëria e konstrukteve B01–B08',
    titleEn: 'Academic Literature & Construct Validity B01–B08',
    seoTitle:
      'Literatura akademike dhe vlefshmëria e konstrukteve B01–B08 | NOVARIC® PARAGON® Shkodër 2027',
    seoDescription:
      'Bibliografi akademike e zgjeruar dhe vlefshmëria e konstrukteve B01–B08. Asnjë dimension nuk ka vlerë normative të mbrojtshme për kryetarët e bashkive. Pa administrim instrumentesh në Fazat VII–IX.',
  },
  {
    key: 'paragonStatutory',
    url: '/?page=paragonStatutory',
    shortSq: 'Statuti',
    shortEn: 'Statutory',
    titleSq: 'Përgjegjësitë ligjore të bashkisë dhe matrica e atribuimit',
    titleEn: 'Municipal Statutory Responsibilities & Attribution Matrix',
    seoTitle:
      'Përgjegjësitë ligjore të bashkisë dhe matrica e atribuimit | NOVARIC® PARAGON® Shkodër 2027',
    seoDescription:
      'Regjistër pune i referencave ligjore për Ligjin 139/2015 dhe Ligjin 68/2017. Jo mendim ligjor; i nënshtrohet rishikimit të pavarur ligjor (Porta G09).',
  },
  {
    key: 'paragonLayerD',
    url: '/?page=paragonLayerD',
    shortSq: 'Shtresa D',
    shortEn: 'Layer D',
    titleSq: 'Shtresa D — Mjedisi politik dhe institucional (D01–D08)',
    titleEn: 'Layer D — Political & Institutional Environment (D01–D08)',
    seoTitle:
      'Shtresa D — Mjedisi politik dhe institucional (D01–D08) | NOVARIC® PARAGON® Shkodër 2027',
    seoDescription:
      'Shtresa D është cilësore dhe kontekstuale. Nuk është shumëzues, peshë, penalitet apo zbritje ndaj Shtresës B. Statusi për çdo parti ose individ mbetet i papërcaktueshëm.',
  },
  {
    key: 'paragonEvidenceDependencies',
    url: '/?page=paragonEvidenceDependencies',
    shortSq: 'Varësitë e provave',
    shortEn: 'Evidence dependencies',
    titleSq: 'Varësitë dhe kufizimet e provave të Habitatit',
    titleEn: 'Habitat Evidence Dependencies & Limitations',
    seoTitle:
      'Varësitë dhe kufizimet e provave të Habitatit | NOVARIC® PARAGON® Shkodër 2027',
    seoDescription:
      'Legjenda e verdikteve VQ/NIC/IE/GI, figurat e pabashkuara H05 dhe H08, dhe regjistri i pikave të papërcaktueshme. Numërimet janë inventar, jo pikë.',
  },
  {
    key: 'paragonVitruvian',
    url: '/?page=paragonVitruvian',
    shortSq: 'Korniza Vitruviane',
    shortEn: 'Vitruvian framework',
    titleSq: 'Korniza konceptuale Vitruviane e rishikuar',
    titleEn: 'Revised Conceptual Vitruvian Framework',
    seoTitle:
      'Korniza konceptuale Vitruviane e rishikuar | NOVARIC® PARAGON® Shkodër 2027',
    seoDescription:
      'Harta konceptuale cilësore H→B për B01–B08. Shtresa D qëndron jashtë modelit. Pa grafik radar me vlera, pa pragje numerike, pa profil ideal dhe pa mbivendosje individësh.',
  },
];

export const PARAGON_LAYER_BD_PAGE_KEYS: ParagonLayerBDPageKey[] = PARAGON_LAYER_BD_PAGES.map(
  (page) => page.key
);

export function isParagonLayerBDPage(page: string): page is ParagonLayerBDPageKey {
  return (PARAGON_LAYER_BD_PAGE_KEYS as string[]).includes(page);
}

export function getParagonLayerBDPage(key: ParagonLayerBDPageKey) {
  return PARAGON_LAYER_BD_PAGES.find((page) => page.key === key)!;
}
