import React from 'react';
import { LayerBDBadge, LayerBDSection, ParagonLayerBDShell } from './ParagonLayerBDShell';

interface ParagonLayerDPageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

const LAYER_D_DIMENSIONS = [
  {
    id: 'D01',
    sq: 'Qasja në pushtet dhe nominimi',
    en: 'Access to power and nomination',
  },
  {
    id: 'D02',
    sq: 'Përqendrimi i autoritetit',
    en: 'Concentration of authority',
  },
  {
    id: 'D03',
    sq: 'Varësia para-zgjedhore',
    en: 'Pre-electoral dependency',
  },
  {
    id: 'D04',
    sq: 'Llogaridhënia demokratike',
    en: 'Democratic accountability',
  },
  {
    id: 'D05',
    sq: 'Vetëruajtja zgjedhore',
    en: 'Electoral self-preservation',
    noteSq:
      'Raportet Përfundimtare ODIHR 2023/2025 citohen rreptësisht si raporte ndërkombëtare vëzhguesish, jo si gjetje gjyqësore.',
    noteEn:
      'ODIHR 2023/2025 Final Reports are cited strictly as international observer reports, not court findings.',
  },
  {
    id: 'D06',
    sq: 'Varësia reciproke',
    en: 'Reciprocal dependency',
  },
  {
    id: 'D07',
    sq: 'Autonomia funksionale (de jure / de facto)',
    en: 'Functional autonomy (de jure / de facto)',
  },
  {
    id: 'D08',
    sq: 'Kultura institucionale',
    en: 'Institutional culture',
    noteSq:
      'Gjetjet e KLSH 2021–2022 i përkasin administratës së mëparshme (D9); rekrutimi meritë H06-12 është IE.',
    noteEn:
      'KLSH 2021–2022 findings belong to the previous administration (D9); merit recruitment H06-12 is IE.',
  },
];

const OUTSTANDING_EVIDENCE = [
  {
    sq: 'Statutet e partive PD dhe PS (D01, D02)',
    en: 'PD and PS party statutes (D01, D02)',
  },
  {
    sq: 'Vendimet e nominimit 2027 (D01, D02)',
    en: '2027 nomination decisions (D01, D02)',
  },
  {
    sq: 'Të dhënat e financimit politik të KQZ / CEC (D03)',
    en: 'CEC / KQZ political finance data (D03)',
  },
  {
    sq: 'Raportet e Komisionit Europian për Shqipërinë, GRECO dhe tekstet e Komisionit të Venecias ende për t’u nxjerrë (D04, D07, D08)',
    en: 'European Commission Albania reports, GRECO, and Venice Commission texts still to be extracted (D04, D07, D08)',
  },
  {
    sq: 'Procesverbalet e Këshillit Bashkiak, thesari dhe të dhënat e prokurimit (D04, D05)',
    en: 'Municipal Council minutes, treasury, and procurement datasets (D04, D05)',
  },
];

export const ParagonLayerDPage: React.FC<ParagonLayerDPageProps> = ({ onBack, onNavigatePage }) => (
  <ParagonLayerBDShell pageKey="paragonLayerD" onBack={onBack} onNavigatePage={onNavigatePage}>
    {(lang, pick) => (
      <>
        <div className="border-2 border-[#2F384B] bg-white dark:bg-slate-900 p-5 space-y-2">
          <p className="text-sm font-bold text-[#2F384B] dark:text-white">
            {pick(
              'Shtresa D është rreptësisht cilësore dhe kontekstuale. Nuk është KURRË shumëzues numerik, peshë, penalitet ose zbritje ndaj Shtresës B.',
              'Layer D is strictly qualitative and contextual. It is NEVER a numeric multiplier, weight, penalty, or deduction against Layer B.'
            )}
          </p>
          <p className="text-sm font-semibold">
            Pavarësia ≠ autonomi e plotë; përkatësia partiake ≠ mungesë autonomie.
          </p>
          <p className="text-sm">Independence ≠ full autonomy; affiliation ≠ absence of autonomy.</p>
          <p className="text-sm">
            {pick(
              'Mos nxirr sjellje individuale nga përkatësia politike. Mos zbrit gjetjet e Shtresës D nga vlerësimet e kapacitetit individual.',
              'Do not infer individual behaviour from political affiliation. Do not deduct Layer D findings from individual capability assessments.'
            )}
          </p>
          <p className="text-sm">
            {pick(
              'Zero kolona partie dhe zero kolona individësh. Statusi për çdo parti ose individ specifik është i papërcaktueshëm.',
              'Zero party columns and zero candidate columns. Status for any specific party or candidate is Not determinable.'
            )}
          </p>
        </div>

        <LayerBDSection
          id="layer-d-dimensions"
          titleSq="Tetë dimensionet D01–D08 (skema E-autonomi)"
          titleEn="Eight dimensions D01–D08 (E-autonomy scheme)"
        >
          <p className="text-xs text-slate-500">
            {pick('Burimi: P7-07, Seksioni 17.', 'Source: P7-07, Section 17.')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LAYER_D_DIMENSIONS.map((dimension) => (
              <article
                key={dimension.id}
                className="border border-slate-200 dark:border-slate-700 p-4 space-y-2"
              >
                <p className="font-mono text-xs text-slate-500">{dimension.id}</p>
                <h3 className="text-sm font-bold text-[#2F384B] dark:text-white">
                  {dimension.sq} / {dimension.en}
                </h3>
                <LayerBDBadge>{pick('E papërcaktueshme', 'Not determinable')}</LayerBDBadge>
                {dimension.noteSq && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pick(dimension.noteSq, dimension.noteEn ?? '')}
                  </p>
                )}
              </article>
            ))}
          </div>
        </LayerBDSection>

        <LayerBDSection
          id="layer-d-evidence"
          titleSq="Pesë grupe të paplota të evidencës parësore (SV-5)"
          titleEn="Five outstanding primary evidence sets (SV-5)"
        >
          <ul className="space-y-3">
            {OUTSTANDING_EVIDENCE.map((item) => (
              <li key={item.en} className="flex flex-wrap items-start gap-2 text-sm">
                <span>{pick(item.sq, item.en)}</span>
                <LayerBDBadge>{pick('Në pritje të të dhënave parësore', 'Awaiting primary data')}</LayerBDBadge>
              </li>
            ))}
          </ul>
        </LayerBDSection>
      </>
    )}
  </ParagonLayerBDShell>
);

export default ParagonLayerDPage;
