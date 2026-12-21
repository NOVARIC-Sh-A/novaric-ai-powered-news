import React, { useEffect, useState } from 'react';
import { NewspaperIcon, PrinterIcon } from './icons';
import { JsonLd } from './JsonLd';
import { useSeo } from '../hooks/useSeo';

interface PressReleaseNovaricArt180PageProps {
  onBack: () => void;
}

type PressReleaseLang = 'sq' | 'en';

const PAGE_URL = 'https://media.novaric.al/?page=pressReleaseNovaricArt180';
const SEO_TITLE_SQ =
  'Gjykata e Shkodrës pushon akuzën për «Fshehje të të ardhurave» (neni 180/1) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A. – NOVARIC® Lajme me IA';
const SEO_DESCRIPTION_SQ =
  'Komunikatë e NOVARIC® Sh.A.: me vendimin nr. 806 (2687) / 51-2026-2687, datë 22.06.2026, Gjykata e Shkodrës pushoi akuzën sipas nenit 180/1 të Kodit Penal; pushimi ka marrë formë të prerë.';
const LOGO_URL =
  'https://novaric.co/wp-content/uploads/2025/07/NOVARIC-Logos_Master-WB-R_12062025_500x500.webp';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  headline:
    'Gjykata e Shkodrës pushon me vendim të formës së prerë akuzën për «Fshehje të të ardhurave» (neni 180/1 i Kodit Penal) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A.',
  description: SEO_DESCRIPTION_SQ,
  inLanguage: ['sq', 'en'],
  datePublished: '2026-12-21',
  genre: 'Press release / Corporate communication',
  keywords:
    'NOVARIC® Sh.A., Komunikatë për shtyp, Pozicioni Zyrtar Korporativ, Gjykata e Shkodrës, Neni 180/1, Fshehja e të ardhurave, Dr Alban Gj. THIKA',
  mainEntityOfPage: PAGE_URL,
  author: { '@type': 'Organization', name: 'NOVARIC® Sh.A.', taxID: 'M02111033E', url: 'https://novaric.eu' },
  publisher: {
    '@id': 'https://media.novaric.al/#organization',
    '@type': 'NewsMediaOrganization',
    name: 'NOVARIC® Lajme me IA | Shqipëri',
  },
  about:
    'Preliminary-hearing decision No. 806 (2687) / 51-2026-2687 of 22.06.2026, Court Case No. 520005-01558-51-2026, criminal proceeding no. 1751/2024',
};

const Brand: React.FC<{ withSha?: boolean }> = ({ withSha = false }) => (
  <>
    NOVARIC<sup>®</sup>
    {withSha ? ' Sh.A.' : null}
  </>
);

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector(`meta[${attr}='${key}']`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

const FactTable: React.FC<{
  caption: string;
  fieldHeader: string;
  valueHeader: string;
  rows: Array<{ field: React.ReactNode; value: React.ReactNode }>;
}> = ({ caption, fieldHeader, valueHeader, rows }) => (
  <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
    <table className="w-full text-left text-sm border border-slate-200 dark:border-slate-600">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="bg-slate-100 dark:bg-slate-700">
          <th scope="col" className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-600 w-[38%]">
            {fieldHeader}
          </th>
          <th scope="col" className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-600">
            {valueHeader}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index} className="border-b border-slate-200 dark:border-slate-600 last:border-b-0">
            <th scope="row" className="px-3 py-2 align-top font-semibold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-800/80 break-words">
              {row.field}
            </th>
            <td className="px-3 py-2 align-top text-slate-700 dark:text-slate-300 break-words">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const PressReleaseNovaricArt180Page: React.FC<PressReleaseNovaricArt180PageProps> = ({ onBack }) => {
  const [lang, setLang] = useState<PressReleaseLang>('sq');

  useSeo(SEO_TITLE_SQ, SEO_DESCRIPTION_SQ, undefined, PAGE_URL, 'sq_AL', undefined, 'article');

  useEffect(() => {
    const previousTitle = document.title;
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute('href') ?? 'https://media.novaric.al/';
    const previousDescription = document.querySelector("meta[name='description']")?.getAttribute('content') ?? '';
    const previousOgType = document.querySelector("meta[property='og:type']")?.getAttribute('content') ?? 'website';
    const previousOgTitle = document.querySelector("meta[property='og:title']")?.getAttribute('content') ?? '';
    const previousOgDescription = document.querySelector("meta[property='og:description']")?.getAttribute('content') ?? '';
    const previousOgUrl = document.querySelector("meta[property='og:url']")?.getAttribute('content') ?? '';
    const previousOgLocale = document.querySelector("meta[property='og:locale']")?.getAttribute('content') ?? 'sq_AL';
    const previousTwitterTitle = document.querySelector("meta[name='twitter:title']")?.getAttribute('content') ?? '';
    const previousTwitterDescription = document.querySelector("meta[name='twitter:description']")?.getAttribute('content') ?? '';
    const previousPublished = document.querySelector("meta[property='article:published_time']")?.getAttribute('content');

    const applySeo = () => {
      document.title = SEO_TITLE_SQ;
      upsertMeta('name', 'description', SEO_DESCRIPTION_SQ);
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('property', 'og:url', PAGE_URL);
      upsertMeta('property', 'og:title', SEO_TITLE_SQ);
      upsertMeta('property', 'og:description', SEO_DESCRIPTION_SQ);
      upsertMeta('property', 'og:locale', 'sq_AL');
      upsertMeta('property', 'article:published_time', '2026-12-21');
      upsertMeta('name', 'twitter:title', SEO_TITLE_SQ);
      upsertMeta('name', 'twitter:description', SEO_DESCRIPTION_SQ);
      upsertMeta('name', 'twitter:url', PAGE_URL);
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', PAGE_URL);
    };

    applySeo();
    const timers = [0, 50, 250, 1000].map((delay) => window.setTimeout(applySeo, delay));
    document.body.classList.add('press-release-art180-print');

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.body.classList.remove('press-release-art180-print');
      document.title = previousTitle;
      const restoreLink = document.querySelector('link[rel="canonical"]');
      if (restoreLink) restoreLink.setAttribute('href', previousCanonical);
      if (previousDescription) upsertMeta('name', 'description', previousDescription);
      upsertMeta('property', 'og:type', previousOgType);
      if (previousOgTitle) upsertMeta('property', 'og:title', previousOgTitle);
      if (previousOgDescription) upsertMeta('property', 'og:description', previousOgDescription);
      if (previousOgUrl) upsertMeta('property', 'og:url', previousOgUrl);
      upsertMeta('property', 'og:locale', previousOgLocale);
      if (previousTwitterTitle) upsertMeta('name', 'twitter:title', previousTwitterTitle);
      if (previousTwitterDescription) upsertMeta('name', 'twitter:description', previousTwitterDescription);
      const published = document.querySelector("meta[property='article:published_time']");
      if (previousPublished) {
        upsertMeta('property', 'article:published_time', previousPublished);
      } else {
        published?.remove();
      }
    };
  }, []);

  const sqRows = [
    { field: <strong>Gjykata</strong>, value: 'Gjykata e Shkallës së Parë e Juridiksionit të Përgjithshëm Shkodër' },
    { field: <strong>Nr. i Çështjes Gjyqësore</strong>, value: '520005-01558-51-2026 (Nr. Regj. Them. 1000, regjistruar më 20.05.2026)' },
    {
      field: <strong>Vendimi</strong>,
      value: (
        <>
          Vendim i seancës paraprake nr. <strong>806 (2687) / 51-2026-2687</strong>, datë <strong>22.06.2026</strong>
        </>
      ),
    },
    { field: <strong>Gjyqtare</strong>, value: <strong>Teftë XHANARI</strong> },
    {
      field: <strong>Procedimi Penal</strong>,
      value: (
        <>
          Procedimi penal nr. <strong>1751/2024</strong>
        </>
      ),
    },
    {
      field: <strong>Akuza e pushuar</strong>,
      value: (
        <>
          Fshehja e të ardhurave, <strong>neni 180/1</strong> i Kodit Penal të Republikës së Shqipërisë
        </>
      ),
    },
    {
      field: <strong>Forma e prerë (neni 180/1)</strong>,
      value: (
        <>
          <strong>Ka marrë formë të prerë</strong> — pa ankim në pritje
        </>
      ),
    },
    {
      field: <strong>Subjektet e përfshira</strong>,
      value: (
        <>
          <strong>Dr Alban Gj. THIKA</strong> dhe <strong><Brand withSha /></strong> (NUIS M02111033E)
        </>
      ),
    },
  ];

  const enRows = [
    {
      field: <strong>Court</strong>,
      value: (
        <>
          Court of First Instance of General Jurisdiction in Shkodër (<em>Gjykata e Shkallës së Parë e Juridiksionit të Përgjithshëm Shkodër</em>)
        </>
      ),
    },
    { field: <strong>Court Case No.</strong>, value: '520005-01558-51-2026 (Nr. Regj. Them. 1000, registered 20.05.2026)' },
    {
      field: <strong>Decision</strong>,
      value: (
        <>
          Preliminary-hearing decision (<em>seancë paraprake</em>) No. <strong>806 (2687) / 51-2026-2687</strong>, dated <strong>22.06.2026</strong>
        </>
      ),
    },
    {
      field: <strong>Judge</strong>,
      value: (
        <>
          Judge <strong>Teftë XHANARI</strong>
        </>
      ),
    },
    {
      field: <strong>Criminal Proceeding No.</strong>,
      value: (
        <>
          <strong>1751/2024</strong> (<em>procedimi penal nr. 1751/2024</em>)
        </>
      ),
    },
    {
      field: <strong>Dismissed Charge</strong>,
      value: (
        <>
          Concealment of income (<em>Fshehja e të ardhurave</em>), <strong>Article 180(1)</strong> of the Albanian Criminal Code
        </>
      ),
    },
    {
      field: <strong>Finality (Art. 180(1))</strong>,
      value: (
        <>
          <strong>Final (<em>ka marrë formë të prerë</em>)</strong> — no appeal pending
        </>
      ),
    },
    {
      field: <strong>Parties Covered</strong>,
      value: (
        <>
          <strong>Dr Alban Gj. THIKA</strong> and <strong><Brand withSha /></strong> (NUIS M02111033E)
        </>
      ),
    },
  ];

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <JsonLd data={structuredData} />
      <style>{`
        @media print {
          body.press-release-art180-print #app-wrapper > .sticky,
          body.press-release-art180-print .sticky.bottom-0,
          body.press-release-art180-print button,
          .press-release-art180-no-print {
            display: none !important;
          }
          body.press-release-art180-print,
          body.press-release-art180-print #app-wrapper {
            background: #fff !important;
            background-image: none !important;
          }
          .press-release-art180-article {
            box-shadow: none !important;
            border: none !important;
            max-width: 100% !important;
          }
        }
      `}</style>
      <div className="press-release-art180-article w-full max-w-3xl mx-auto min-w-0 bg-white dark:bg-slate-800 rounded-lg p-4 sm:p-10 shadow-xl border border-slate-200 dark:border-slate-700">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 press-release-art180-no-print">
          <button
            onClick={onBack}
            className="inline-flex items-center px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 font-semibold rounded-md shadow-sm transition text-slate-800 dark:text-slate-200"
          >
            &larr; <span className="ml-2">Kthehu Pas</span>
          </button>
          <div className="flex items-center gap-2 ml-auto">
            <div
              role="tablist"
              aria-label={lang === 'sq' ? 'Zgjidh gjuhën e komunikatës' : 'Select press-release language'}
              className="inline-flex items-center rounded-md border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 p-0.5"
            >
              <button
                type="button"
                role="tab"
                id="art180-tab-sq"
                aria-controls="art180-panel"
                aria-selected={lang === 'sq'}
                onClick={() => setLang('sq')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded ${
                  lang === 'sq'
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                SHQIP
              </button>
              <span className="px-1 text-slate-400" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                role="tab"
                id="art180-tab-en"
                aria-controls="art180-panel"
                aria-selected={lang === 'en'}
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded ${
                  lang === 'en'
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                ENGLISH
              </button>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <PrinterIcon className="w-4 h-4" />
              {lang === 'sq' ? 'Printo' : 'Print'}
            </button>
          </div>
        </div>

        <article id="art180-panel" role="tabpanel" aria-labelledby={lang === 'sq' ? 'art180-tab-sq' : 'art180-tab-en'}>
          <header className="text-center mb-8 border-b border-slate-200 dark:border-slate-700 pb-6">
            <img src={LOGO_URL} alt="NOVARIC® Logo" className="h-14 sm:h-16 w-auto mx-auto mb-3" />
            <NewspaperIcon className="w-10 h-10 mx-auto text-primary-600 dark:text-primary-400 mb-3" />
            {lang === 'sq' ? (
              <>
                <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-primary-700 dark:text-primary-400 mb-3">
                  KOMUNIKATË PËR SHTYP · NJOFTIM I <Brand withSha />
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  Gjykata e Shkodrës pushon me vendim të formës së prerë akuzën për «Fshehje të të ardhurave» (neni 180/1 i Kodit Penal) ndaj Dr Alban Gj. THIKA dhe <Brand withSha />
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Me vendimin e seancës paraprake nr. 806 (2687) / 51-2026-2687, datë 22.06.2026, gjykata konstatoi se nuk rezultuan shitje apo të ardhura të padeklaruara dhe konfirmoi se faturat tatimore ishin deklaruar në librat e shitjes; pushimi i akuzës sipas nenit 180/1 ka marrë formë të prerë, pa ankim në pritje, dhe ndaj <Brand withSha /> nuk mbetet asnjë akuzë penale në këtë vendim.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">SHKODËR, 21 dhjetor 2026</p>
              </>
            ) : (
              <>
                <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-primary-700 dark:text-primary-400 mb-3">
                  PRESS RELEASE · STATEMENT BY <Brand withSha />
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  Shkodër Court Dismissal of Article 180(1) (&quot;Concealment of Income&quot;) Charge Against Dr Alban Gj. THIKA and <Brand withSha /> Becomes Final
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  In preliminary-hearing decision No. 806 (2687) / 51-2026-2687 dated 22 June 2026, the Shkodër Court found no undeclared sales or income and confirmed that tax invoices were declared in sales ledgers; the Article 180(1) dismissal is final with no appeal pending, and no criminal charge remains against <Brand withSha /> in this decision.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">SHKODËR, 21 December 2026</p>
              </>
            )}
          </header>

          {lang === 'sq' ? (
            <div className="space-y-6 text-slate-700 dark:text-slate-300">
              <section>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3">Të dhënat kryesore të vendimit gjyqësor</h2>
                <FactTable caption="Të dhënat kryesore të vendimit gjyqësor" fieldHeader="Fusha" valueHeader="Të dhënat e verifikuara" rows={sqRows} />
              </section>

              <p className="text-justify leading-relaxed">
                <strong>SHKODËR, 21 dhjetor 2026</strong> — <Brand withSha /> (NUIS M02111033E) bën me dije se me vendimin e seancës paraprake nr. <strong>806 (2687) / 51-2026-2687</strong>, datë <strong>22 qershor 2026</strong> (çështja gjyqësore nr. 520005-01558-51-2026, Nr. Regj. Them. 1000, regjistruar më 20.05.2026), Gjykata e Shkallës së Parë e Juridiksionit të Përgjithshëm Shkodër, e kryesuar nga gjyqtarja <strong>Teftë XHANARI</strong>, vendosi pushimin e akuzës (<em>pushimi i akuzës</em>) për veprën penale «Fshehja e të ardhurave», parashikuar nga <strong>neni 180/1 i Kodit Penal të Republikës së Shqipërisë</strong>, në kuadër të <strong>procedimit penal nr. 1751/2024</strong>, ndaj <strong>Dr Alban Gj. THIKA</strong> dhe shoqërisë <strong><Brand withSha /></strong>.
              </p>
              <p className="text-justify leading-relaxed">
                Sipas shqyrtimit gjyqësor në seancën paraprake, gjykata konstatoi se nuk rezultuan shitje apo të ardhura të padeklaruara dhe konfirmoi se faturat tatimore ishin deklaruar në librat e shitjes, duke përjashtuar elementet e veprës penale të parashikuar nga neni 180/1 i Kodit Penal. Pushimi i akuzës sipas nenit 180/1 të Kodit Penal <strong>ka marrë formë të prerë</strong>, pa asnjë ankim në pritje, në përputhje me faktin se edhe vetë organi i akuzës kërkoi pushimin e kësaj akuze. Meqenëse akuza sipas nenit 180/1 ishte e <strong>vetmja</strong> akuzë ndaj personit juridik <strong><Brand withSha /></strong>, në këtë vendim nuk mbetet asnjë akuzë penale ndaj shoqërisë <strong><Brand withSha /></strong>.
              </p>

              <aside className="rounded-md border-2 border-slate-300 dark:border-slate-500 bg-slate-50 dark:bg-slate-900/60 p-4 text-sm leading-relaxed">
                <strong>Qartësim mbi objektin e komunikatës:</strong> Kjo komunikatë i referohet ekskluzivisht vendimit të seancës paraprake nr. 806 (2687) / 51-2026-2687, datë 22 qershor 2026, për pushimin e akuzës sipas nenit 180/1 të Kodit Penal («Fshehja e të ardhurave») në procedimin penal nr. 1751/2024. Ajo nuk paraqet koment dhe nuk shprehet mbi asnjë çështje tjetër procedurale apo gjyqësore.
              </aside>

              <p className="text-justify leading-relaxed">
                <Brand withSha /> mbetet e përkushtuar ndaj transparencës institucionale, respektimit të kuadrit ligjor e fiskal në fuqi dhe standardeve të qeverisjes korporative.
              </p>

              <aside className="rounded-md border border-slate-200 dark:border-slate-600 bg-slate-50/80 dark:bg-slate-900/40 p-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong>Shënim i transparencës editoriale:</strong> <Brand /> Lajme me IA | Shqipëri (media.novaric.al) është publikim i <Brand /> Media House, pjesë e <Brand />. Kjo komunikatë është njoftim zyrtar i <Brand withSha /> dhe publikohet si komunikim korporativ, jo si raportim i pavarur redaksional. Përmbajtja është përgatitur mbi bazën e vendimit gjyqësor të cituar më sipër dhe i nënshtrohet verifikimit ligjor dhe miratimit përpara publikimit.
              </aside>

              <p className="text-justify leading-relaxed">
                <strong>Rreth <Brand withSha /></strong> — <Brand withSha /> (NUIS M02111033E) është shoqëri tregtare e regjistruar në Republikën e Shqipërisë, që operon nën markën e regjistruar në Bashkimin Evropian <Brand /> (EUIPO nr. 018313401). Dokumentacioni publik i qeverisjes korporative është i disponueshëm në https://novaric.eu.
              </p>
              <p className="text-sm">
                <strong>Kontakti për median:</strong> <Brand /> Corporate Communications · contact@novaric.co · https://novaric.eu
              </p>
            </div>
          ) : (
            <div className="space-y-6 text-slate-700 dark:text-slate-300">
              <section>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3">Key Decision Details</h2>
                <FactTable caption="Key Decision Details" fieldHeader="Field" valueHeader="Verified Record" rows={enRows} />
              </section>

              <p className="text-justify leading-relaxed">
                <strong>SHKODËR, 21 December 2026</strong> — <Brand withSha /> (NUIS M02111033E) announces that by preliminary-hearing decision No. <strong>806 (2687) / 51-2026-2687</strong>, dated <strong>22 June 2026</strong> (Court Case No. 520005-01558-51-2026, Nr. Regj. Them. 1000, registered 20.05.2026), the Court of First Instance of General Jurisdiction in Shkodër, presided over by Judge <strong>Teftë XHANARI</strong>, dismissed the charge (<em>pushimi i akuzës</em>) of concealment of income (<em>Fshehja e të ardhurave</em>), under <strong>Article 180(1) of the Albanian Criminal Code</strong>, in <strong>criminal proceeding no. 1751/2024</strong>, with respect to <strong>Dr Alban Gj. THIKA</strong> and <strong><Brand withSha /></strong>.
              </p>
              <p className="text-justify leading-relaxed">
                Following review at the preliminary hearing, the court found no undeclared sales or income and confirmed that tax invoices were declared in sales ledgers, excluding the elements of the offence under Article 180(1) of the Albanian Criminal Code. The dismissal of the Article 180(1) charge has become <strong>final (<em>ka marrë formë të prerë</em>)</strong>, with no appeal pending, consistent with the prosecution itself having requested dismissal of the Article 180(1) charge. Because Article 180(1) was the <strong>only</strong> charge brought against <strong><Brand withSha /></strong>, no criminal charge remains against <strong><Brand withSha /></strong> in this decision.
              </p>

              <aside className="rounded-md border-2 border-slate-300 dark:border-slate-500 bg-slate-50 dark:bg-slate-900/60 p-4 text-sm leading-relaxed">
                <strong>Scope Clarification:</strong> This statement addresses solely preliminary-hearing decision No. 806 (2687) / 51-2026-2687 dated 22 June 2026 dismissing the Article 180(1) (<em>Fshehja e të ardhurave</em>) charge in criminal proceeding no. 1751/2024. It makes no representation regarding, and does not comment upon, any other procedural matter or separate count or proceeding.
              </aside>

              <p className="text-justify leading-relaxed">
                <Brand withSha /> remains committed to institutional transparency, compliance with applicable legal and fiscal frameworks, and sound corporate governance standards.
              </p>

              <aside className="rounded-md border border-slate-200 dark:border-slate-600 bg-slate-50/80 dark:bg-slate-900/40 p-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong>Editorial transparency note:</strong> <Brand /> Lajme me IA | Shqipëri (media.novaric.al) is a publication of <Brand /> Media House, part of <Brand />. This release is an official statement by <Brand withSha /> and is published as corporate communication, not as independent editorial reporting. Its content is based on the court decision cited above and is subject to legal verification and approval before publication.
              </aside>

              <p className="text-justify leading-relaxed">
                <strong>About <Brand withSha /></strong> — <Brand withSha /> (NUIS M02111033E) is a commercial company registered in the Republic of Albania, operating under the EU-registered trade mark <Brand /> (EUIPO No. 018313401). Public corporate governance documentation is available at https://novaric.eu.
              </p>
              <p className="text-sm">
                <strong>Media contact:</strong> <Brand /> Corporate Communications · contact@novaric.co · https://novaric.eu
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  );
};
