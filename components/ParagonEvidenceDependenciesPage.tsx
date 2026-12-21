import React from 'react';
import { LayerBDBadge, LayerBDSection, LayerBDTableWrap, ParagonLayerBDShell } from './ParagonLayerBDShell';

interface ParagonEvidenceDependenciesPageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

const DOMAIN_ROWS = [
  {
    code: 'H01',
    statusSq: 'NUK ËSHTË ARRITUR',
    statusEn: 'NOT ACHIEVED',
    drivers: '5 (M1–M5)',
    gaps: 'O4 ndarja urbane/rurale 2023 — e papërcaktueshme',
    gapsEn: 'O4 2023 urban/rural split — Not determinable',
    propagation: 'B01, B04, B05, B06, B07, B08',
    release: 'INSTAT',
  },
  {
    code: 'H02',
    statusSq: 'ARRITUR PJESËRISHT',
    statusEn: 'PARTIALLY ACHIEVED',
    drivers: '7 (H02-a…g)',
    gaps: 'H02-a punësimi bashkiak; ekonomia informale; H02-e (FN-H02-1)',
    gapsEn: 'H02-a municipal employment; informal economy; H02-e (FN-H02-1)',
    propagation: 'B01, B02, B04, B05, B07, B08',
    release: 'INSTAT, AKPA, Bashkia Shkodër',
  },
  {
    code: 'H03',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H03-01…11 sipas regjistrit të ngrirë',
    gaps: 'H03-16…20 — në pritje të të dhënave parësore',
    gapsEn: 'H03-16…20 — awaiting primary data',
    propagation: 'B01, B04, B05, B06, B07, B08',
    release: 'INSTAT, Bashkia Shkodër',
  },
  {
    code: 'H04',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H04 sipas regjistrit të ngrirë',
    gaps: 'H04-20 — në pritje të të dhënave parësore',
    gapsEn: 'H04-20 — awaiting primary data',
    propagation: 'B01, B04, B05, B07, B08',
    release: 'INSTAT, UK SHA, Bashkia Shkodër',
  },
  {
    code: 'H05',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ përfshirë H05-06 = 12,500',
    gaps: 'H05-08 ~25,000 (IE) e ndarë; H05-07, H05-10, H05-11',
    gapsEn: 'H05-08 ~25,000 (IE) kept separate; H05-07, H05-10, H05-11',
    propagation: 'B01, B04, B06, B07, B08',
    release: 'Bashkia Shkodër, UNESCO',
  },
  {
    code: 'H06',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H06-01, 02, 03, 05',
    gaps: 'H06-12 në pritje; H06-13 e papërcaktueshme',
    gapsEn: 'H06-12 awaiting; H06-13 Not determinable',
    propagation: 'B02, B04, B08',
    release: 'KLSH, KMSHC, Bashkia Shkodër',
  },
  {
    code: 'H07',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H07-01…09, 12, 13',
    gaps: 'H07-15 NIC; H07-14, H07-17 në pritje',
    gapsEn: 'H07-15 NIC; H07-14, H07-17 awaiting',
    propagation: 'B01, B03, B04, B05, B06, B07, B08',
    release: 'CEMS, AKM, Bashkia Shkodër',
  },
  {
    code: 'H08',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H08-01…12 sipas regjistrit të ngrirë',
    gaps: 'H08-13 NIC; H08-19, H08-20 në pritje',
    gapsEn: 'H08-13 NIC; H08-19, H08-20 awaiting',
    propagation: 'B01, B02, B04, B05, B06, B07, B08',
    release: 'MoF, KLSH, Bashkia Shkodër',
  },
  {
    code: 'H09',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H09-03, 04, 05, 07, 10',
    gaps: 'H09-01, H09-08, H09-12, H09-13, H09-14',
    gapsEn: 'H09-01, H09-08, H09-12, H09-13, H09-14',
    propagation: 'B02, B05, B06, B08',
    release: 'Bashkia Shkodër, IDP',
  },
  {
    code: 'H10',
    statusSq: 'ENDE E PAPËRCAKTUAR',
    statusEn: 'NOT YET DETERMINED',
    drivers: 'VQ H10-01, 03, 05, 07, 09–13',
    gaps: 'H10-06 NIC; H10-15…18 në pritje',
    gapsEn: 'H10-06 NIC; H10-15…18 awaiting',
    propagation: 'B01, B04, B05, B06, B07, B08',
    release: 'Ramsar, UNESCO, Bashkia Shkodër',
  },
];

const NOT_DETERMINABLE = [
  { sq: 'Punësimi bashkiak (H02-a)', en: 'Municipal employment (H02-a)' },
  { sq: 'Ndarja urbane/rurale 2023 (H01 O4)', en: '2023 urban/rural split (H01 O4)' },
  { sq: 'Ekonomia informale e Shkodrës (H02)', en: 'Shkodër informal economy (H02)' },
  { sq: 'H02-e (FN-H02-1)', en: 'H02-e (FN-H02-1)' },
  { sq: 'Llogaridhënia e këshillit (H06-13)', en: 'Council accountability (H06-13)' },
  { sq: 'Diferenca e vizitorëve H05', en: 'H05 visitor difference' },
  { sq: 'Sjellja në krizë B03', en: 'B03 crisis conduct' },
  { sq: 'Vlerat e referencës B01–B08', en: 'B01–B08 benchmark values' },
];

export const ParagonEvidenceDependenciesPage: React.FC<ParagonEvidenceDependenciesPageProps> = ({
  onBack,
  onNavigatePage,
}) => (
  <ParagonLayerBDShell
    pageKey="paragonEvidenceDependencies"
    onBack={onBack}
    onNavigatePage={onNavigatePage}
  >
    {(lang, pick) => (
      <>
        <LayerBDSection
          id="evidence-legend"
          titleSq="Legjenda e kodeve të verdiktit"
          titleEn="Verdict code legend"
        >
          <ul className="space-y-2 text-sm leading-relaxed">
            <li>
              <strong>VQ</strong> ={' '}
              {pick(
                'e verifikuar me kusht / verified with qualification. Në regjistrat e ngrirë VQ do të thotë e verifikuar me kusht, JO “verified quantitative”.',
                'verified with qualification. In the frozen registers VQ means verified with qualification, NOT “verified quantitative”.'
              )}
            </li>
            <li>
              <strong>NIC</strong> = {pick('e pakorroboruar në mënyrë të pavarur', 'not independently corroborated')}
            </li>
            <li>
              <strong>IE</strong> = {pick('evidencë e pamjaftueshme', 'insufficient evidence')}
            </li>
            <li>
              <strong>GI</strong> = {pick('e papajtueshme gjeografikisht', 'geographically incompatible')}
            </li>
          </ul>
          <p className="text-sm leading-relaxed">
            {pick(
              'Në H03–H10 të ngrira: 138 zëra gjithsej = 63 VQ (45.7%) + 27 NIC (19.6%) + 43 IE (31.2%) + 5 GI (3.6%). 75 flamuj hendeku jo-VQ = 54.3%. Këto janë numërime inventari, kurrë pikë ose pesha. Vetëm zërat VQ (plus H01 M1–M5 dhe H02 H02-a…g të ngrira) drejtojnë Shtresën B.',
              'Across frozen H03–H10: 138 total items = 63 VQ (45.7%) + 27 NIC (19.6%) + 43 IE (31.2%) + 5 GI (3.6%). 75 non-VQ gap flags = 54.3%. These are inventory counts, never scores or weights. Only VQ items (plus frozen H01 M1–M5 and H02 H02-a…g) drive Layer B.'
            )}
          </p>
        </LayerBDSection>

        <LayerBDSection
          id="evidence-unmerged"
          titleSq="Paneli i figurave të pabashkuara (rregull i fortë — kurrë mesatare ose bashkim)"
          titleEn="Unmerged figures panel (hard rule — never average or merge)"
        >
          <div className="space-y-4 text-sm leading-relaxed">
            <div className="border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <h3 className="font-bold">H05 {pick('Vizitorët e muzeve', 'Museum visitors')} (D7-C)</h3>
              <p>
                H05-06 = <strong>12,500</strong> (PBA 2024–2026, Tab. 22, <strong>VQ</strong>,{' '}
                {pick('e përzier aktuale/e planifikuar — drejton B04, B06', 'mixed actual/planned — drives B04, B06')})
              </p>
              <p>
                H05-08 = <strong>~25,000</strong> (RTSH, 2024, <strong>IE</strong> —{' '}
                {pick('e përjashtuar nga drejtuesit', 'excluded from drivers')})
              </p>
              <p>
                {pick(
                  'Raporti 2.0×; diferenca mbetet e papërcaktueshme derisa të publikohen statistika vjetore të korroboruara të muzeve.',
                  'Ratio 2.0×; the difference remains Not determinable until corroborated annual museum statistics are published.'
                )}
              </p>
            </div>
            <div className="border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <h3 className="font-bold">H08 {pick('Masat financiare', 'Finance measures')} (R5-A, X1–X6, D12, D13)</h3>
              <p>H08-01 = <strong>37%</strong> (MoF Fig. 35, 2023 outturn own-revenue share of expenditure financing)</p>
              <p>H08-02 = <strong>39.8%</strong> (PBA §1.3.2, 2024–2026 planned average — never averaged with 37%)</p>
              <p>H08-03 = <strong>37%</strong> (KLSH 2022 operating expenditure share — distinct measure)</p>
              <p>H08-06 = <strong>21%</strong> (2024 own revenues as share of total revenues — different denominator)</p>
            </div>
          </div>
        </LayerBDSection>

        <LayerBDSection
          id="evidence-domains"
          titleSq="Tabela sipas fushave H01–H10"
          titleEn="Domain-by-domain table H01–H10"
        >
          <LayerBDTableWrap>
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#F8FAFC] dark:bg-slate-800 border-b-2 border-[#2F384B]/25">
                <tr>
                  <th className="py-3 px-3 font-bold">{pick('Fusha', 'Domain')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Statusi i ngrirë', 'Frozen status')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Drejtuesit', 'Drivers')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Hendekët', 'Gap flags')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Përhapja B', 'B propagation')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Lëshimi i kërkuar', 'Required release')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {DOMAIN_ROWS.map((row) => (
                  <tr key={row.code}>
                    <th className="py-3 px-3 align-top font-mono">{row.code}</th>
                    <td className="py-3 px-3 align-top">{pick(row.statusSq, row.statusEn)}</td>
                    <td className="py-3 px-3 align-top">{row.drivers}</td>
                    <td className="py-3 px-3 align-top">{pick(row.gaps, row.gapsEn)}</td>
                    <td className="py-3 px-3 align-top">{row.propagation}</td>
                    <td className="py-3 px-3 align-top">{row.release}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </LayerBDTableWrap>
        </LayerBDSection>

        <LayerBDSection
          id="evidence-nd"
          titleSq="Regjistri “E papërcaktueshme” (zero penalitet, zero spekulim)"
          titleEn="“Not determinable” register (zero penalty, zero speculation)"
        >
          <ul className="space-y-2">
            {NOT_DETERMINABLE.map((item) => (
              <li key={item.en} className="flex flex-wrap items-center gap-2 text-sm">
                <span>{pick(item.sq, item.en)}</span>
                <LayerBDBadge>{pick('E papërcaktueshme', 'Not determinable')}</LayerBDBadge>
              </li>
            ))}
          </ul>
        </LayerBDSection>
      </>
    )}
  </ParagonLayerBDShell>
);

export default ParagonEvidenceDependenciesPage;
