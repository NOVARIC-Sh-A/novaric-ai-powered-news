import React from 'react';
import { LayerBDSection, LayerBDTableWrap, ParagonLayerBDShell } from './ParagonLayerBDShell';

interface ParagonLiteraturePageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

const LITERATURE_ROWS = [
  {
    id: 'B01',
    fitSq: 'Përputhje e pjesshme',
    fitEn: 'Partial fit',
    body: 'Judge, Colbert & Ilies (2004, DOI 10.1037/0021-9010.89.3.542, corrected r = .27); Antonakis, House & Simonton (2017, DOI 10.1037/apl0000221, inverted-U); Mumford et al. (2000, DOI 10.1016/s1048-9843(99)00041-7); A-DMC (Bruine de Bruin et al. 2007, DOI 10.1037/0022-3514.92.5.938); Berlin Numeracy Test (Cokely et al. 2012, DOI 10.1017/s1930297500001819).',
  },
  {
    id: 'B02',
    fitSq: 'Përputhje e pjesshme; kërkon evidencë të pavarur dokumentare auditimi',
    fitEn: 'Partial fit; requires independent documentary audit evidence',
    body: 'ELS (Brown, Treviño & Harrison 2005, DOI 10.1016/j.obhdp.2005.03.002); ELW (Kalshoven et al. 2011, DOI 10.1016/j.leaqua.2010.12.007); PLIS (Craig & Gustafson 1998, DOI 10.1016/S1048-9843(98)90001-7); Behavioral Integrity (Simons 2002, DOI 10.1287/orsc.13.1.18.543).',
  },
  {
    id: 'B03',
    fitSq: 'Përputhje e pjesshme; kufi joklinik',
    fitEn: 'Partial fit; non-clinical boundary',
    body: 'MSCEIT (Mayer et al. 2003, DOI 10.1037/1528-3542.3.1.97, requires qualified Level B administrator); TEIQue (Petrides & Furnham 2001, DOI 10.1002/per.416); SSEIT (Schutte et al. 1998, DOI 10.1016/S0191-8869(98)00001-4); ROCI-II (Rahim & Magner 1995).',
  },
  {
    id: 'B04',
    fitSq: 'Përputhje e pjesshme deri e afërt; Great Eight (Bartram 2005) përputhje e afërt',
    fitEn: 'Partial to close fit; Great Eight (Bartram 2005) close match',
    body: 'Assessment centres (Arthur et al. 2003, DOI 10.1111/j.1744-6570.2003.tb00146.x); structured interviews (Levashina et al. 2014, DOI 10.1111/peps.12052); Carreri (2021, DOI 10.1086/715062); Merkaj et al. (2020, DOI 10.1111/jors.12482); UK Civil Service Success Profiles.',
  },
  {
    id: 'B05',
    fitSq: 'Përputhje e pjesshme',
    fitEn: 'Partial fit',
    body: 'Political Skill Inventory (Ferris et al. 2005, DOI 10.1177/0149206304271386); TSIS (Silvera et al. 2001, DOI 10.1111/1467-9450.00242); SSI (Riggio 1986, DOI 10.1037/0022-3514.51.3.649); Silvia & McGuire (2010, DOI 10.1016/j.leaqua.2010.01.006); Berman & West (2008, DOI 10.1111/j.1540-6210.2008.00912.x).',
  },
  {
    id: 'B06',
    fitSq: 'Hendeku më i madh — nuk u gjet instrument i mjaftueshëm i vlefshëm lidershipi',
    fitEn: 'Biggest gap — no adequate validated leadership instrument found',
    body: 'Great Eight does not cover B06 at all. Closest awareness scale: CHAS (Eryazıcıoğlu & Altanlar 2026, DOI 10.3390/su18031451, university students); CQS (Ang et al. 2007, weak); UNESCO Culture|2030 Indicators (institution-level); Harth & George (2025, DOI 10.1016/j.culher.2025.10.013, weak).',
  },
  {
    id: 'B07',
    fitSq: 'Përputhje e pjesshme',
    fitEn: 'Partial fit',
    body: 'Strategic Thinking Questionnaire (Pisapia et al. 2005/2011); MLQ-5X (Avolio, Bass & Jung 1999, DOI 10.1348/096317999166789); Plan-quality evaluation (Berke & Godschalk 2009, DOI 10.1177/0885412208327014); Goldman & Scott (2016); TLI (Podsakoff et al. 1990).',
  },
  {
    id: 'B08',
    fitSq: 'Nuk ka instrument lideri',
    fitEn: 'No leader instrument',
    body: 'PSM (Perry 1996, DOI 10.1093/oxfordjournals.jpart.a024303, weak); Felt accountability (Overman, Schillemans & Grimmelikhuijsen 2020/2021, DOI 10.1080/14719037.2020.1751254, partial); Merit recruitment (Meyer-Sahling & Mikkelsen 2016); OECD Recommendation OECD/LEGAL/0445 (2019); ReSPA (2022) Albanian TMC framework.',
  },
];

export const ParagonLiteraturePage: React.FC<ParagonLiteraturePageProps> = ({
  onBack,
  onNavigatePage,
}) => (
  <ParagonLayerBDShell pageKey="paragonLiterature" onBack={onBack} onNavigatePage={onNavigatePage}>
    {(lang, pick) => (
      <>
        <LayerBDSection
          id="literature-norms"
          titleSq="Zbulimi 0/8 i normave për kryetarët e bashkive (ADV-02)"
          titleEn="0/8 Mayoral Norms Disclosure (ADV-02)"
        >
          <p className="text-sm leading-relaxed">
            {pick(
              'Asnjë dimension i B01–B08 nuk mund të marrë sot një vlerë reference të mbrojtshme. Normat ekzistuese vijnë nga punonjës, menaxherë, studentë ose popullata të përgjithshme (kryesisht SHBA/të përziera). Ekzistojnë vetëm mostra të vogla përshkruese mbi kryetarët e bashkive: 57 kryetarë bullgarë në TEIQue-SF; 61 kryetarë polakë në MLQ; 306 kryetarë italianë te Carreri 2021 si mostër kërkimore; anketimi i kryetarëve shqiptarë Merkaj, Lucchetti & Fiorillo 2020, DOI 10.1111/jors.12482; shpërndarjet suedeze të rekrutimit mashkullor Dal Bó et al. 2017, DOI 10.1093/qje/qjx016 — vetëm përshkruese, kurrë të transferueshme si norma shqiptare.',
              'No dimension of B01–B08 can receive a defensible benchmark value today. Existing norms come from employees, managers, students, or general populations (mostly US/mixed). Only small descriptive samples exist on mayors: 57 Bulgarian mayors on TEIQue-SF; 61 Polish mayors on MLQ; 306 Italian mayors in Carreri 2021 as a research sample; Albanian mayors survey Merkaj, Lucchetti & Fiorillo 2020, DOI 10.1111/jors.12482; Swedish male enlistment distributions Dal Bó et al. 2017, DOI 10.1093/qje/qjx016 — descriptive only, never transferable as Albanian norms.'
            )}
          </p>
          <p className="text-xs text-slate-500">
            {pick(
              'Burimi: P7-04, i bazuar rreptësisht në crosswalk-un e 12 Dhjetorit 2026 dhe literaturën e njohjes B01; 30 DOI të verifikuara, zero citime të fabrikuara.',
              'Source: P7-04, grounded strictly in the 12 December 2026 crosswalk and B01 cognition literature; 30 verified DOIs, zero fabricated citations.'
            )}
          </p>
        </LayerBDSection>

        <LayerBDSection
          id="literature-table"
          titleSq="Konstrukti dhe literatura sipas dimensionit B01–B08"
          titleEn="Per-dimension construct and literature B01–B08"
        >
          <LayerBDTableWrap>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-800 border-b-2 border-[#2F384B]/25">
                <tr>
                  <th className="py-3 px-3 font-bold">{pick('Kodi', 'Code')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Literatura', 'Literature')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Përputhja', 'Fit')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {LITERATURE_ROWS.map((row) => (
                  <tr key={row.id}>
                    <th className="py-3 px-3 align-top font-mono">{row.id}</th>
                    <td className="py-3 px-3 align-top leading-relaxed">{row.body}</td>
                    <td className="py-3 px-3 align-top">{pick(row.fitSq, row.fitEn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </LayerBDTableWrap>
        </LayerBDSection>

        <LayerBDSection
          id="literature-discriminant"
          titleSq="Vlefshmëria diskriminuese (vetëm konceptuale)"
          titleEn="Discriminant validity (conceptual only)"
        >
          <p className="text-sm leading-relaxed">
            {pick(
              'Ndarja ndërmjet B01–B08 dhe ndërmjet Shtresës B dhe Shtresës D është konceptuale. Vlefshmëria empirike diskriminuese nëpër B01–B08 është e papërcaktueshme nga studimet në disk.',
              'Separation across B01–B08 and between Layer B and Layer D is conceptual. Empirical discriminant validity across B01–B08 is Not determinable from on-disk studies.'
            )}
          </p>
        </LayerBDSection>

        <LayerBDSection
          id="literature-fallacy"
          titleSq="Mbrojtja ndaj gabimit ekologjik (ADV-01)"
          titleEn="Ecological-fallacy guard (ADV-01)"
        >
          <p className="text-sm leading-relaxed">
            {pick(
              'Deficitet e Habitatit përshkruajnë territorin dhe institucionet, KURRË tiparet individuale. Drejtimi i lejuar: H → kërkesë roli B. Drejtimi i ndaluar: H → vlerësim individual.',
              'Habitat deficits describe territory and institutions, NEVER individual traits. Permitted direction: H → B role requirement. Forbidden direction: H → individual assessment.'
            )}
          </p>
        </LayerBDSection>

        <LayerBDSection
          id="literature-nonclinical"
          titleSq="Kufiri joklinik / jodiagnostik (veçanërisht B03)"
          titleEn="Non-clinical / non-diagnostic boundary (especially B03)"
        >
          <p className="text-sm leading-relaxed">
            {pick(
              'Çdo gjë që prek pjekurinë psikologjike mbetet në nivel grupi, me pëlqim, miratim etik dhe zero inferencë klinike ose patologjie personaliteti. Asnjë instrument nuk administrohet në Fazat VII–IX.',
              'Anything touching psychological maturity stays at group level, with consent, ethics approval, and zero clinical or personality-pathology inference. No instrument is administered in Phases VII–IX.'
            )}
          </p>
        </LayerBDSection>
      </>
    )}
  </ParagonLayerBDShell>
);

export default ParagonLiteraturePage;
