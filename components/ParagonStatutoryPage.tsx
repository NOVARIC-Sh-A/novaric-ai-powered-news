import React from 'react';
import { LayerBDSection, LayerBDTableWrap, ParagonLayerBDShell } from './ParagonLayerBDShell';

interface ParagonStatutoryPageProps {
  onBack: () => void;
  onNavigatePage: (page: string) => void;
}

const STATUTE_ROWS = [
  ['Ligji 139/2015', 'Neni 15', 'Transparenca / Transparency'],
  ['Ligji 139/2015', 'Nenet 16 & 18/1', 'Konsultimi publik / Public consultation'],
  ['Ligji 139/2015', 'Neni 19', 'Peticionet dhe ankesat / Petitions and complaints'],
  [
    'Ligji 139/2015',
    'Neni 23',
    'Infrastruktura dhe shërbimet publike: ujë, ujëra të ndotura, mbrojtje urbane nga përmbytjet, rrugë lokale, transport lokal, parqe, mbetje, ndërtesa parauniversitare, parashkollor pika 12, planifikim territori pika 14',
  ],
  ['Ligji 139/2015', 'Neni 24', 'Shërbimet sociale dhe strehimi social / Social services and social housing'],
  ['Ligji 139/2015', 'Neni 25/1', 'Trashëgimia kulturore lokale dhe objektet / Local cultural heritage and facilities'],
  ['Ligji 139/2015', 'Neni 26', 'Mjedisi lokal / Local environment'],
  ['Ligji 139/2015', 'Neni 27/5–6', 'Pyjet/kullotat dhe biodiversiteti / Forests/pastures and biodiversity'],
  ['Ligji 139/2015', 'Neni 28', 'Zhvillimi ekonomik lokal dhe planet strategjike / Local economic development and strategic plans'],
  ['Ligji 139/2015', 'Neni 29/1', 'Mbrojtja civile lokale / Local civil protection'],
  ['Ligji 139/2015', 'Neni 29/1-diaspora', 'Diaspora dhe migracioni, shtuar me Ligjin 38/2019 / Diaspora and migration, added by Law 38/2019'],
  ['Ligji 139/2015', 'Neni 54', 'Këshilli Bashkiak / Municipal Council'],
  ['Ligji 139/2015', 'Neni 64', 'Kryetari, përfshirë 64/l statistikat lokale të ndara sipas gjinisë / Mayor, including 64/l gender-disaggregated local statistics'],
  ['Ligji 139/2015', 'Neni 65', 'Njësitë administrative / Administrative units'],
  ['Ligji 68/2017', 'Nenet 6 & 7', 'Kompetencat financiare të Këshillit/Kryetarit / Council/Mayor finance powers'],
  ['Ligji 68/2017', 'Neni 8', 'Ministri i Financave / Minister of Finance'],
  ['Ligji 68/2017', 'Nenet 23–24', 'Transferta e pakushtëzuar / Unconditional transfer'],
  ['Ligji 68/2017', 'Neni 27', 'Transfertat e kushtëzuara / Conditional transfers'],
  ['Ligji 68/2017', 'Neni 31', 'E drejta e huamarrjes lokale / Local borrowing right'],
  ['Ligji 68/2017', 'Neni 32', 'Plani Strategjik i Zhvillimit 5+ vjet / 5+ year Strategic Development Plan'],
  ['Ligji 68/2017', 'Neni 51', 'Raporti vjetor i konsoliduar i ekzekutimit deri më 31 maj / miratimi i Këshillit në qershor'],
  ['Ligji 68/2017', 'Neni 55', 'Pragu i problemeve financiare / Financial problems threshold'],
];

const ATTRIBUTION_ROWS = [
  ['H01', 'B01, B05, B07, B08', '(a) statistika lokale Neni 64/l; (c) Censi INSTAT'],
  ['H02', 'B01, B04, B05, B07, B08', '(b) AKPA / programe punësimi; (c) politika makro e tregut të punës'],
  ['H03', 'B01, B04, B05, B06, B07, B08', '(a) ndërtesa parauniversitare dhe parashkollor Neni 23; (c) kurrikula kombëtare / arsimi i lartë'],
  ['H04', 'B01, B04, B05, B07, B08', '(a) shërbime sociale Neni 24; (b) ujë/kanalizime UK SHA'],
  ['H05', 'B01, B04, B06, B07, B08', '(a) trashëgimia lokale Neni 25/1; (b) DRTK; (c) regjistrimi UNESCO'],
  ['H06', 'B02, B04, B08', '(a) funksione të veta; Këshilli Neni 54; rregulli i administratës së mëparshme F-06-4 / D9'],
  ['H07', 'B01, B03, B04, B05, B06, B07, B08', '(a) Nenet 23, 26, 29/1; (b) UK SHA'],
  ['H08', 'B01, B02, B04, B05, B06, B07, B08', '(a) taksa/tarifa lokale Neni 54/f; (c) formula e transfertës së pakushtëzuar Nenet 23–24'],
  ['H09', 'B02, B05, B06, B08', '(a) Nenet 15, 16, 18/1, 19'],
  ['H10', 'B01, B04, B05, B06, B07, B08', '(a) Neni 28 dhe Ligji 68/2017 Neni 32; (b) programe donatorësh/IPA'],
];

export const ParagonStatutoryPage: React.FC<ParagonStatutoryPageProps> = ({ onBack, onNavigatePage }) => (
  <ParagonLayerBDShell pageKey="paragonStatutory" onBack={onBack} onNavigatePage={onNavigatePage}>
    {(lang, pick) => (
      <>
        <div className="border-2 border-[#E4191E] bg-[#FDF2F2] dark:bg-red-950/30 p-5 space-y-1">
          <p className="text-sm font-bold text-[#E4191E] leading-snug">
            Jo mendim ligjor — ky është regjistër pune i referencave ligjore dhe i nënshtrohet rishikimit të pavarur ligjor (Porta G09) para çdo përdorimi publik.
          </p>
          <p className="text-xs text-[#2F384B] dark:text-slate-100 leading-snug">
            Not legal advice — this is a statutory-reference working register and is subject to independent legal review (Gate G09) before any public use.
          </p>
        </div>

        <LayerBDSection
          id="statutory-categories"
          titleSq="Tri kategoritë e kompetencës"
          titleEn="Three competence categories"
        >
          <div className="space-y-3 text-sm leading-relaxed">
            <p>
              <strong>(a) {pick('Funksione të veta', 'Own municipal functions')}.</strong>{' '}
              {pick(
                'Administruhen plotësisht dhe në mënyrë të pavarur brenda ligjit kombëtar (Ligji 139/2015 Neni 22/1). Brenda (a), Neni 64(a) përjashton shprehimisht çështjet e rezervuara ekskluzivisht Këshillit Bashkiak (Neni 54: buxheti dh, kontrolli i brendshëm ë, taksat/tarifat lokale f, huamarrja g, të drejtat e pronësisë Neni 9/1.2/c), dhe Neni 64(g) njeh përjashtimet e ligjit të shërbimit civil. Kryetari NUK është autoritet ekzekutiv i pakufizuar.',
                'Administered fully and independently within national law (Law 139/2015 Art. 22/1). Within (a), Art. 64(a) explicitly excludes matters reserved exclusively to the Municipal Council (Art. 54: budget dh, internal control ë, local taxes/fees f, borrowing g, ownership rights Art. 9/1.2/c), and Art. 64(g) recognises civil-service law exceptions. The Mayor is NOT an unrestricted executive authority.'
              )}
            </p>
            <p>
              <strong>(b) {pick('Funksione të përbashkëta ose të deleguara', 'Shared or delegated functions')}.</strong>{' '}
              {pick(
                'Ligji 139/2015 Nenet 21, 22/4, 30; transferta të kushtëzuara sipas Ligjit 68/2017 Neni 27 (p.sh. ujë/kanalizime UK SHA, punësimi AKPA, programe donatorësh/IPA, trashëgimia DRTK).',
                'Law 139/2015 Arts. 21, 22/4, 30; conditional transfers under Law 68/2017 Art. 27 (e.g., water/sewerage UK SHA, employment AKPA, donor/IPA programmes, DRTK heritage).'
              )}
            </p>
            <p>
              <strong>(c) {pick('Jashtë autoritetit bashkiak', 'Outside municipal authority')}.</strong>{' '}
              {pick(
                'Politika makro/fiskale kombëtare, formula e transfertës së pakushtëzuar (Ligji 68/2017 Nenet 23–24), kurrikula kombëtare/arsimi i lartë, mbikëqyrja KLSH/Prefekt/SPAK/KQZ, regjistrimi UNESCO.',
                'National macro/fiscal policy, unconditional transfer formula (Law 68/2017 Arts. 23–24), national curriculum/higher education, KLSH/Prefect/SPAK/CEC oversight, UNESCO inscription.'
              )}
            </p>
          </div>
        </LayerBDSection>

        <LayerBDSection
          id="statutory-table"
          titleSq="Tabela e statuteve parësore të verifikuara (tekstet QBZ, 21 Dhjetor 2026)"
          titleEn="Verified primary statute summary table (QBZ texts, 21 December 2026)"
        >
          <p className="text-xs text-slate-500">
            {pick(
              'Ligji nr. 139/2015, i ndryshuar me Ligjin 38/2019, dhe Ligji nr. 68/2017, i ndryshuar me Ligjin 40/2023. Burimi: P7-06 dhe Shtojca e Verifikimit të Tekstit Parësor QBZ.',
              'Law no. 139/2015 as amended by Law 38/2019, and Law no. 68/2017 as amended by Law 40/2023. Source: P7-06 and the QBZ Primary-Text Verification Addendum.'
            )}
          </p>
          <LayerBDTableWrap>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-800 border-b-2 border-[#2F384B]/25">
                <tr>
                  <th className="py-3 px-3 font-bold">{pick('Akti', 'Act')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Neni', 'Article')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Objekti', 'Subject')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {STATUTE_ROWS.map((row) => (
                  <tr key={`${row[0]}-${row[1]}`}>
                    <td className="py-3 px-3 align-top whitespace-nowrap">{row[0]}</td>
                    <td className="py-3 px-3 align-top whitespace-nowrap font-mono">{row[1]}</td>
                    <td className="py-3 px-3 align-top leading-relaxed">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </LayerBDTableWrap>
        </LayerBDSection>

        <LayerBDSection
          id="statutory-notes"
          titleSq="Shënime të miratuara të rishikimit statutor (D1, D2, D3)"
          titleEn="Owner-approved statutory review notes (D1, D2, D3)"
        >
          <div className="space-y-3 text-sm leading-relaxed">
            <p>
              <strong>D1 — {pick('Mbrojtja civile', 'Civil protection')}.</strong>{' '}
              {pick(
                'Në tekstin zyrtar QBZ të Ligjit 139/2015, mbrojtja civile lokale është Neni 29, pika 1 — JO Neni 23 (i cili mbulon infrastrukturën dhe shërbimet publike, megjithëse citohet për fondet e emergjencës civile në raportin 12M 2024 të bashkisë).',
                'In the official QBZ text of Law 139/2015, local civil protection is Art. 29, point 1 — NOT Art. 23 (which covers infrastructure and public services, though cited for civil-emergency funds in the 2024 municipal 12M report).'
              )}
            </p>
            <p>
              <strong>D2 — {pick('Pyjet dhe kullotat', 'Forests and pastures')}.</strong>{' '}
              {pick(
                'Në tekstin zyrtar QBZ, Neni 27 (pika 5) rendit administrimin e fondit publik pyjor dhe kullosor ndër funksionet për të cilat bashkitë janë përgjegjëse (“Bashkitë janë përgjegjëse”), në vend të një funksioni të deleguar sipas Nenit 22(4) siç terminohet në raportin bashkiak. E shënuar për rishikim të pavarur ligjor (G09).',
                'In the official QBZ text, Art. 27 (point 5) lists administration of the public forest and pasture fund among functions for which municipalities are responsible (“Bashkitë janë përgjegjëse”), rather than a delegated function under Art. 22(4) as termed in the municipal report. Flagged for independent legal review (G09).'
              )}
            </p>
            <p>
              <strong>D3 — {pick('Detyrimet e prapambetura sipas Ligjit 68/2017', 'Arrears under Law 68/2017')}.</strong>{' '}
              {pick(
                'Huamarrja është verifikuar te Neni 31 (dhe Neni 6/dh; Ligji 139/2015 Neni 54/g), ndërsa një nen i dedikuar për regjimin e detyrimeve të prapambetura mbetet Në pritje të tekstit zyrtar parësor të statutit (frazën shfaqet vetëm te Neni 60/1 për fondet e bartura).',
                'Borrowing is verified at Art. 31 (and Art. 6/dh; Law 139/2015 Art. 54/g), whereas a dedicated arrears regime article remains Pending primary official statute text (the phrase appears only in Art. 60/1 on carried-over funds).'
              )}
            </p>
          </div>
        </LayerBDSection>

        <LayerBDSection
          id="statutory-matrix"
          titleSq="Matrica e atribuimit H01–H10 dhe B01–B08"
          titleEn="Domain-by-domain and dimension attribution matrix"
        >
          <p className="text-sm leading-relaxed">
            {pick(
              'Rregulli i administratës së mëparshme (F-06-4 / D9): gjetjet e KLSH 2021–2022 i përkasin administratës së mëparshme.',
              'Previous-administration rule (F-06-4 / D9): KLSH 2021–2022 findings belong to the previous administration.'
            )}
          </p>
          <LayerBDTableWrap>
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-800 border-b-2 border-[#2F384B]/25">
                <tr>
                  <th className="py-3 px-3 font-bold">{pick('Fusha', 'Domain')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Dimensionet B', 'B dimensions')}</th>
                  <th className="py-3 px-3 font-bold">{pick('Atribuimi (a)/(b)/(c)', 'Attribution (a)/(b)/(c)')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {ATTRIBUTION_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <th className="py-3 px-3 align-top font-mono">{row[0]}</th>
                    <td className="py-3 px-3 align-top">{row[1]}</td>
                    <td className="py-3 px-3 align-top leading-relaxed">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </LayerBDTableWrap>
        </LayerBDSection>
      </>
    )}
  </ParagonLayerBDShell>
);

export default ParagonStatutoryPage;
