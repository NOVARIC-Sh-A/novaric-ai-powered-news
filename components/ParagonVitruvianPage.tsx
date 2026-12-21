import React from 'react';
import { LayerBDSection, LayerBDTableWrap, ParagonLayerBDShell } from './ParagonLayerBDShell';

interface ParagonVitruvianPageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

const MAP_ROWS = [
  {
    id: 'B01',
    domains: '8',
    driving: 'H01, H02, H03, H04, H05, H07, H08, H10',
    readingSq: 'Lexim i saktë i evidencës zyrtare dhe dallim i shtrirjeve.',
    readingEn: 'Accurate reading of official evidence and distinction of scopes.',
  },
  {
    id: 'B02',
    domains: '4',
    driving: 'H02, H06, H08, H09',
    readingSq: 'Pajtueshmëri, transparencë dhe evidencë e korroboruar.',
    readingEn: 'Compliance, transparency, and corroborated evidence.',
  },
  {
    id: 'B03',
    domains: '1',
    driving: 'H07',
    readingSq: 'Sjellje institucionale e matur në rrezik dhe emergjencë civile; kufi joklinik.',
    readingEn: 'Measured institutional conduct in risk and civil emergency; non-clinical boundary.',
  },
  {
    id: 'B04',
    domains: '9',
    driving: 'H01, H02, H03, H04, H05, H06, H07, H08, H10',
    readingSq: 'Planifikim dhe ofrim i shërbimeve, investimeve dhe buxhetit.',
    readingEn: 'Planning and delivery of services, investment, and budget.',
  },
  {
    id: 'B05',
    domains: '8',
    driving: 'H01, H02, H03, H04, H07, H08, H09, H10',
    readingSq: 'Bashkëpunim i verifikueshëm me qytetarë, OSHC dhe aktorë institucionalë.',
    readingEn: 'Verifiable cooperation with citizens, CSOs, and institutional actors.',
  },
  {
    id: 'B06',
    domains: '7',
    driving: 'H01, H03, H05, H07, H08, H09, H10',
    readingSq: 'Kujdestari e trashëgimisë kulturore, historike dhe natyrore.',
    readingEn: 'Stewardship of cultural, historical, and natural heritage.',
  },
  {
    id: 'B07',
    domains: '8',
    driving: 'H01, H02, H03, H04, H05, H07, H08, H10',
    readingSq: 'Strategji afatgjata që lidhin demografinë, investimin dhe klimën.',
    readingEn: 'Long-term strategies linking demography, investment, and climate.',
  },
  {
    id: 'B08',
    domains: '10',
    driving: 'H01–H10',
    readingSq: 'Ushtrim i rregullt, transparent dhe i llogaridhënës i përgjegjësive statutore.',
    readingEn: 'Regular, transparent, and accountable exercise of statutory responsibilities.',
  },
];

export const ParagonVitruvianPage: React.FC<ParagonVitruvianPageProps> = ({ onBack, onNavigatePage }) => (
  <ParagonLayerBDShell pageKey="paragonVitruvian" onBack={onBack} onNavigatePage={onNavigatePage}>
    {(lang, pick) => (
      <>
        <div className="border-2 border-[#2F384B] bg-white dark:bg-slate-900 p-5 space-y-2">
          <p className="text-sm font-bold">
            The existing Vitruvian model must remain conceptual during this research phase.
          </p>
          <p className="text-sm">
            {pick(
              'Modeli ekzistues Vitruvian duhet të mbetet konceptual gjatë kësaj faze kërkimore (Seksioni 16).',
              'Section 16 conceptual-only rule.'
            )}
          </p>
          <p className="text-sm">
            {pick(
              'Pa grafik radar me vlera të vizatuara, pa pragje numerike, pa shkallë ordinale, pa profil ideal lideri, pa mbivendosje individësh.',
              'No radar chart with plotted values, no numerical thresholds, no ordinal scales, no ideal leader profile, no individual overlay.'
            )}
          </p>
        </div>

        <LayerBDSection
          id="vitruvian-map"
          titleSq="Harta konceptuale cilësore H → B (B01–B08)"
          titleEn="Qualitative H → B conceptual map (B01–B08)"
        >
          <p className="text-sm leading-relaxed">
            {pick(
              'Numri i fushave pasqyron evidencën e ngrirë të disponueshme, JO prioritetin ose peshën. Burimi: P7-09, duke rishikuar hartën e zëvendësuar të 11 Dhjetorit që të përdorë vetëm ID-të e ngrira H01–H10.',
              'Domain count reflects available frozen evidence, NOT priority or weight. Source: P7-09, revising the superseded 11 December map to use frozen H01–H10 IDs only.'
            )}
          </p>
          <LayerBDTableWrap>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-800 border-b-2 border-[#2F384B]/25">
                <tr>
                  <th className="py-3 px-3 font-bold">{pick('Dimensioni', 'Dimension')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Numri i fushave', 'Domain count')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Fushat drejtuese H', 'Driving H domains')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Leximi konceptual', 'Conceptual reading')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {MAP_ROWS.map((row) => (
                  <tr key={row.id}>
                    <th className="py-3 px-3 align-top font-mono">{row.id}</th>
                    <td className="py-3 px-3 align-top">{row.domains}</td>
                    <td className="py-3 px-3 align-top">{row.driving}</td>
                    <td className="py-3 px-3 align-top">{pick(row.readingSq, row.readingEn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </LayerBDTableWrap>
        </LayerBDSection>

        <LayerBDSection
          id="vitruvian-layer-d"
          titleSq="Shtresa D qëndron jashtë modelit Vitruvian"
          titleEn="Layer D sits outside the Vitruvian model"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-2 border-[#2F384B] p-4">
              <p className="font-mono text-xs text-slate-500">B01–B08</p>
              <p className="text-sm font-bold mt-1">
                {pick('Modeli konceptual Vitruvian', 'Conceptual Vitruvian model')}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {pick(
                  'Kërkesat e rolit të lidershipit të nxjerra nga Habitati.',
                  'Leadership role requirements derived from the Habitat.'
                )}
              </p>
            </div>
            <div className="border-2 border-dashed border-[#009AE4] p-4">
              <p className="font-mono text-xs text-slate-500">D01–D08</p>
              <p className="text-sm font-bold mt-1">
                {pick('Mjedisi kontekstual i pavarur', 'Independent contextual environment')}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {pick(
                  'Shtresa D nuk kombinohet dhe nuk zbritet nga B01–B08.',
                  'Layer D is never combined with or deducted from B01–B08.'
                )}
              </p>
            </div>
          </div>
        </LayerBDSection>

        <LayerBDSection
          id="vitruvian-not"
          titleSq="Çfarë NUK bën kjo kornizë"
          titleEn="What this framework does NOT do"
        >
          <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
            <li>
              {pick(
                'Nuk cakton vlera, pragje ose pesha.',
                'It assigns no values, thresholds, or weights.'
              )}
            </li>
            <li>
              {pick(
                'Nuk adopton nivelet e zëvendësuara të 11 Dhjetorit ose grafikat e vjetra të pragjeve (v0.2/v0.3).',
                'It does not adopt the superseded 11 December ordinal levels or legacy threshold graphics (v0.2/v0.3).'
              )}
            </li>
            <li>
              {pick('Nuk vlerëson asnjë person.', 'It assesses no person.')}
            </li>
            <li>
              {pick(
                'G08 (vlerësimi i kandidatëve) dhe G09 (rishikimi i pavarur ligjor) mbeten të shtyra.',
                'G08 (candidate assessment) and G09 (independent legal review) remain deferred.'
              )}
            </li>
          </ul>
        </LayerBDSection>
      </>
    )}
  </ParagonLayerBDShell>
);

export default ParagonVitruvianPage;
