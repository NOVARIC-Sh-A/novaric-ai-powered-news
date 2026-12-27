import React, { useEffect, useState } from 'react';
import { NewspaperIcon, PrinterIcon } from './icons';
import { JsonLd } from './JsonLd';
import { useSeo } from '../hooks/useSeo';
import { PRESS_RELEASE_CLARIFICATION_URL } from '../utils/pressReleaseClarificationNavigation';
import {
  PRESS_RELEASE_CLARIFICATION_DESCRIPTION,
  PRESS_RELEASE_CLARIFICATION_TITLE,
  pressReleaseClarificationJsonLd,
} from '../utils/routeSeo';

interface PressReleaseNovaricClarificationPageProps {
  onBack: () => void;
}

type PressReleaseLang = 'en' | 'sq';

const PAGE_URL = PRESS_RELEASE_CLARIFICATION_URL;
const SEO_TITLE = PRESS_RELEASE_CLARIFICATION_TITLE;
const SEO_DESCRIPTION = PRESS_RELEASE_CLARIFICATION_DESCRIPTION;
const LOGO_URL =
  'https://novaric.co/wp-content/uploads/2025/07/NOVARIC-Logos_Master-WB-R_12062025_500x500.webp';

const structuredData = pressReleaseClarificationJsonLd();

const Brand: React.FC<{ withSha?: boolean; academy?: boolean }> = ({ withSha = false, academy = false }) => (
  <>
    NOVARIC<sup>®</sup>
    {withSha ? ' Sh.A.' : null}
    {academy ? ' Academy' : null}
  </>
);

const GovLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-primary-700 dark:text-primary-400 underline break-words" rel="noopener">
    {children}
  </a>
);

const GOV = {
  hub: 'https://novaric.eu/en/governance/',
  terms: 'https://novaric.eu/en/governance/service-terms/',
  protection: 'https://novaric.eu/en/governance/client-candidate-protection/',
  complaints: 'https://novaric.eu/en/governance/complaints/',
  partners: 'https://novaric.eu/en/governance/partner-code-of-conduct/',
};

const H2 = 'text-lg font-bold text-slate-800 dark:text-slate-100 mb-3';
const P = 'text-justify leading-relaxed';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector(`meta[${attr}='${key}']`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export const PressReleaseNovaricClarificationPage: React.FC<PressReleaseNovaricClarificationPageProps> = ({ onBack }) => {
  const [lang, setLang] = useState<PressReleaseLang>('en');

  useSeo(SEO_TITLE, SEO_DESCRIPTION, undefined, PAGE_URL, 'en_US', undefined, 'article');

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
      document.title = SEO_TITLE;
      upsertMeta('name', 'description', SEO_DESCRIPTION);
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('property', 'og:url', PAGE_URL);
      upsertMeta('property', 'og:title', SEO_TITLE);
      upsertMeta('property', 'og:description', SEO_DESCRIPTION);
      upsertMeta('property', 'og:locale', 'en_US');
      upsertMeta('property', 'article:published_time', '2026-12-27');
      upsertMeta('name', 'twitter:title', SEO_TITLE);
      upsertMeta('name', 'twitter:description', SEO_DESCRIPTION);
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
    document.body.classList.add('press-release-clarification-print');

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.body.classList.remove('press-release-clarification-print');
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

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <JsonLd data={structuredData} />
      <style>{`
        @media print {
          body.press-release-clarification-print #app-wrapper > .sticky,
          body.press-release-clarification-print .sticky.bottom-0,
          body.press-release-clarification-print button,
          .press-release-clarification-no-print {
            display: none !important;
          }
          body.press-release-clarification-print,
          body.press-release-clarification-print #app-wrapper {
            background: #fff !important;
            background-image: none !important;
          }
          .press-release-clarification-article {
            box-shadow: none !important;
            border: none !important;
            max-width: 100% !important;
          }
        }
      `}</style>
      <div className="press-release-clarification-article w-full max-w-3xl mx-auto min-w-0 bg-white dark:bg-slate-800 rounded-lg p-4 sm:p-10 shadow-xl border border-slate-200 dark:border-slate-700">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 press-release-clarification-no-print">
          <button
            onClick={onBack}
            className="inline-flex items-center px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 font-semibold rounded-md shadow-sm transition text-slate-800 dark:text-slate-200"
          >
            &larr; <span className="ml-2">{lang === 'sq' ? 'Kthehu Pas' : 'Back'}</span>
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
                id="clarification-tab-en"
                aria-controls="clarification-panel"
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
              <span className="px-1 text-slate-400" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                role="tab"
                id="clarification-tab-sq"
                aria-controls="clarification-panel"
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

        <article id="clarification-panel" role="tabpanel" lang={lang} aria-labelledby={lang === 'sq' ? 'clarification-tab-sq' : 'clarification-tab-en'}>
          <header className="text-center mb-8 border-b border-slate-200 dark:border-slate-700 pb-6">
            <img src={LOGO_URL} alt="NOVARIC® Logo" className="h-14 sm:h-16 w-auto mx-auto mb-3" />
            <NewspaperIcon className="w-10 h-10 mx-auto text-primary-600 dark:text-primary-400 mb-3" />
            {lang === 'en' ? (
              <>
                <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-primary-700 dark:text-primary-400 mb-3">
                  PRESS RELEASE · STATEMENT BY <Brand withSha />
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  Public Clarification on Visa Outcomes, Service Fees and Refund Requests
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  <Brand withSha /> sets out its position on visa outcomes, the distinction between administrative relocation and consultancy services and <Brand academy /> tuition, and its response to coercive pressure and false or defamatory public claims.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">SHKODËR, 27 December 2026 · English &amp; Albanian</p>
              </>
            ) : (
              <>
                <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-primary-700 dark:text-primary-400 mb-3">
                  KOMUNIKATË PËR SHTYP · DEKLARATË E <Brand withSha />
                </p>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  Sqarim publik për rezultatet e vizave, tarifat e shërbimit dhe kërkesat për rimbursim
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  <Brand withSha /> parashtron qëndrimin e vet për rezultatet e vizave, dallimin ndërmjet shërbimeve administrative të zhvendosjes dhe të këshillimit dhe mësimdhënies së <Brand academy />, si dhe përgjigjen e vet ndaj presionit shtrëngues dhe pretendimeve publike të rreme ose shpifëse.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">SHKODËR, 27 dhjetor 2026 · Anglisht dhe shqip</p>
              </>
            )}
          </header>

          {lang === 'en' ? (
            <div className="space-y-6 text-slate-700 dark:text-slate-300">
              <p className={P}>
                <strong>SHKODËR, 27 December 2026</strong> — <Brand withSha /> (NUIS/NIPT M02111033E) issues the following public clarification regarding its services for Third-Country Nationals (TCNs), its refund framework and public statements concerning the <Brand /> brand. This statement is a general institutional clarification. It does not identify any individual or organisation and does not comment on any individual case.
              </p>

              <section>
                <h2 className={H2}>No guarantee of visa outcomes</h2>
                <p className={P}>
                  <Brand /> does not guarantee visa results or outcomes. The granting or refusal of any visa rests solely within the power and independent discretion of the competent consular and state authorities. <Brand /> has no influence over those decisions. The services of <Brand /> in this area are obligations of diligent means: professional preparation, coordination and consultancy, carried out with skill and care, and not a promise of any particular decision by an authority.
                </p>
                <p className={`${P} mt-4`}>
                  This position is consistent with the published commitments of <Brand /> on <GovLink href={GOV.protection}>Client &amp; Candidate Protection</GovLink>, which state that <Brand /> does not guarantee jobs, visas or admissions, and that such decisions rest with employers and authorities.
                </p>
              </section>

              <section>
                <h2 className={H2}>Administrative relocation and consultancy services, and <Brand academy /> tuition</h2>
                <p className={P}>
                  Administrative, file-coordination and consultancy services provided by <Brand /> for TCN relocation and visa-application procedures are distinct from tuition delivered by <Brand academy />. Fees for those administrative and consultancy services relate to professional services performed by <Brand />; they are not tuition fees for instruction delivered by <Brand academy />. A distinct refund framework applies to clients and candidates in respect of <Brand academy /> tuition, including where the full tuition fee has been paid.
                </p>
                <p className={`${P} mt-4`}>
                  <Brand /> makes no blanket determination in this statement about any individual refund. Each written refund request, and any related dispute, is reviewed on its merits, in accordance with the agreement and the version of the terms applicable to the engagement concerned, and subject to applicable mandatory law. Nothing in this statement excludes any right or remedy that cannot lawfully be excluded.
                </p>
                <p className={`${P} mt-4`}>
                  The published policies, procedures and governance framework of <Brand /> are available on the <Brand /> Governance &amp; Knowledge Hub:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li><GovLink href={GOV.hub}>Governance &amp; Knowledge Hub</GovLink></li>
                  <li><GovLink href={GOV.terms}><Brand /> Master Terms of Service &amp; Procedural Standards</GovLink></li>
                  <li><GovLink href={GOV.protection}>Client &amp; Candidate Protection</GovLink></li>
                  <li><GovLink href={GOV.complaints}>Complaints Procedure</GovLink></li>
                  <li><GovLink href={GOV.partners}>International Partner Code of Conduct</GovLink></li>
                </ul>
              </section>

              <section>
                <h2 className={H2}>Coercive pressure and false or defamatory public claims</h2>
                <p className={P}>
                  <Brand /> rejects coercive pressure and the publication or circulation of false, misleading or defamatory claims harmful to the <Brand /> brand and reputation. Where such conduct occurs, <Brand /> reserves its right to pursue the legal remedies available to it in any competent jurisdiction.
                </p>
                <p className={`${P} mt-4`}>
                  For the avoidance of doubt, <Brand /> respects, and does not restrict, the right of any individual or organisation to communicate lawfully with any competent public authority, court or consumer protection body. <Brand /> encourages anyone with a concern to raise it through its formal <GovLink href={GOV.complaints}>Complaints Procedure</GovLink>, where it will be acknowledged, reviewed by an accountable owner and given a documented outcome.
                </p>
                <p className={`${P} mt-4`}>
                  <Brand /> remains committed to transparent communication, fair dealing and its published governance standards.
                </p>
              </section>

              <aside className="rounded-md border border-slate-200 dark:border-slate-600 bg-slate-50/80 dark:bg-slate-900/40 p-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong>Editorial transparency note:</strong> This release is an official statement by <Brand withSha /> and is published as corporate communication, not as independent editorial reporting.
              </aside>

              <p className={P}>
                <strong>About <Brand /> — official boilerplate</strong><br />
                <Brand /> is a European workforce mobility and human-capital organisation connecting people, skills and organisations through integrated services. Its work is organised around people, compliance and sustainable growth — across recruitment, workforce mobility, vocational development and business advisory services. <Brand /> operates through <Brand /> Ltd. (Malta, Reg. no. C 63881) and <Brand withSha /> (Albania, NUIS/NIPT M02111033E). <Brand /> is an EU registered trade mark, No. 018313401.
              </p>
              <p className="text-sm">
                <strong>Media contact:</strong> <Brand /> Press Office · <a href="mailto:press@novaric.eu" className="underline">press@novaric.eu</a> (press and media enquiries only) · <a href="https://novaric.eu/en/press/" className="underline" rel="noopener">https://novaric.eu/en/press/</a>
              </p>
            </div>
          ) : (
            <div className="space-y-6 text-slate-700 dark:text-slate-300">
              <p className={P}>
                <strong>SHKODËR, 27 dhjetor 2026</strong> — <Brand withSha /> (NUIS/NIPT M02111033E) publikon sqarimin publik të mëposhtëm lidhur me shërbimet e saj për shtetasit e vendeve të treta (TCN), kuadrin e saj të rimbursimit dhe deklaratat publike që lidhen me markën <Brand />. Kjo deklaratë është një sqarim i përgjithshëm institucional. Ajo nuk identifikon asnjë individ apo organizatë dhe nuk komenton asnjë çështje individuale.
              </p>

              <section>
                <h2 className={H2}>Asnjë garanci për rezultatet e vizave</h2>
                <p className={P}>
                  <Brand /> nuk garanton rezultatet e vizave. Dhënia ose refuzimi i çdo vize është vetëm në kompetencën dhe diskrecionin e pavarur të autoriteteve kompetente konsullore dhe shtetërore. <Brand /> nuk ka asnjë ndikim mbi këto vendime. Shërbimet e <Brand /> në këtë fushë janë detyrime mjetesh (detyrime për kujdes profesional): përgatitje, koordinim dhe këshillim profesional, të kryera me aftësi dhe kujdes, dhe jo një premtim për ndonjë vendim të caktuar të një autoriteti.
                </p>
                <p className={`${P} mt-4`}>
                  Ky qëndrim është në përputhje me angazhimet e publikuara të <Brand /> për <GovLink href={GOV.protection}>Mbrojtjen e Klientit dhe Kandidatit</GovLink>, të cilat thonë se <Brand /> nuk garanton vende pune, viza apo pranime, dhe se këto vendime u takojnë punëdhënësve dhe autoriteteve.
                </p>
              </section>

              <section>
                <h2 className={H2}>Shërbimet administrative të zhvendosjes dhe të këshillimit, dhe mësimdhënia e <Brand academy /></h2>
                <p className={P}>
                  Shërbimet administrative, të koordinimit të dosjeve dhe të këshillimit që ofron <Brand /> për procedurat e zhvendosjes dhe të aplikimit për vizë të shtetasve të vendeve të treta (TCN) janë të ndara nga mësimdhënia e ofruar nga <Brand academy />. Tarifat për këto shërbime administrative dhe këshilluese lidhen me shërbimet profesionale të kryera nga <Brand />; ato nuk janë tarifa studimi për mësimdhënien e ofruar nga <Brand academy />. Një kuadër i veçantë rimbursimi zbatohet për klientët dhe kandidatët në lidhje me tarifat e studimit të <Brand academy />, përfshirë rastet kur është paguar tarifa e plotë e studimit.
                </p>
                <p className={`${P} mt-4`}>
                  <Brand /> nuk bën në këtë deklaratë asnjë përcaktim të përgjithshëm për ndonjë rimbursim individual. Çdo kërkesë e shkruar për rimbursim, dhe çdo mosmarrëveshje e lidhur me të, shqyrtohet sipas themelit të saj, në përputhje me marrëveshjen dhe versionin e kushteve të zbatueshme për angazhimin përkatës, dhe në varësi të ligjit të detyrueshëm në fuqi. Asgjë në këtë deklaratë nuk përjashton ndonjë të drejtë ose mjet që nuk mund të përjashtohet ligjërisht.
                </p>
                <p className={`${P} mt-4`}>
                  Politikat, procedurat dhe kuadri i qeverisjes të publikuara nga <Brand /> janë të disponueshme në Qendrën e Qeverisjes dhe Njohurive të <Brand />:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li><GovLink href={GOV.hub}>Qendra e Qeverisjes dhe Njohurive</GovLink></li>
                  <li><GovLink href={GOV.terms}>Kushtet Kryesore të Shërbimit dhe Standardet Procedurale të <Brand /></GovLink></li>
                  <li><GovLink href={GOV.protection}>Mbrojtja e Klientit dhe Kandidatit</GovLink></li>
                  <li><GovLink href={GOV.complaints}>Procedura e Ankesave</GovLink></li>
                  <li><GovLink href={GOV.partners}>Kodi Ndërkombëtar i Sjelljes për Partnerët</GovLink></li>
                </ul>
              </section>

              <section>
                <h2 className={H2}>Presioni shtrëngues dhe pretendimet publike të rreme ose shpifëse</h2>
                <p className={P}>
                  <Brand /> refuzon presionin shtrëngues dhe publikimin ose qarkullimin e pretendimeve të rreme, çorientuese ose shpifëse që dëmtojnë markën dhe reputacionin e <Brand />. Kur ndodh një sjellje e tillë, <Brand /> rezervon të drejtën të ndjekë mjetet ligjore që i takojnë në çdo juridiksion kompetent.
                </p>
                <p className={`${P} mt-4`}>
                  Për të shmangur çdo keqkuptim, <Brand /> respekton, dhe nuk kufizon, të drejtën e çdo individi ose organizate për të komunikuar ligjërisht me çdo autoritet kompetent publik, gjykatë ose organ të mbrojtjes së konsumatorit. <Brand /> inkurajon këdo që ka një shqetësim ta paraqesë atë përmes <GovLink href={GOV.complaints}>Procedurës së saj formale të Ankesave</GovLink>, ku ai do të konfirmohet, do të shqyrtohet nga një përgjegjës i caktuar dhe do të marrë një rezultat të dokumentuar.
                </p>
                <p className={`${P} mt-4`}>
                  <Brand /> mbetet e përkushtuar ndaj komunikimit transparent, trajtimit të drejtë dhe standardeve të saj të publikuara të qeverisjes.
                </p>
              </section>

              <aside className="rounded-md border border-slate-200 dark:border-slate-600 bg-slate-50/80 dark:bg-slate-900/40 p-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong>Shënim i transparencës editoriale:</strong> Kjo komunikatë është një deklaratë zyrtare e <Brand withSha /> dhe publikohet si komunikim korporativ, jo si raportim i pavarur redaksional.
              </aside>

              <p className={P}>
                <strong>Rreth <Brand /> — teksti zyrtar përshkrues</strong><br />
                <Brand /> është një organizatë evropiane e lëvizshmërisë së fuqisë punëtore dhe e kapitalit njerëzor, që lidh njerëzit, aftësitë dhe organizatat përmes shërbimeve të integruara. Puna e saj është e organizuar rreth njerëzve, përputhshmërisë dhe rritjes së qëndrueshme — në rekrutim, lëvizshmëri të fuqisë punëtore, zhvillim profesional dhe shërbime këshillimi për biznesin. <Brand /> vepron përmes <Brand /> Ltd. (Malta, nr. regj. C 63881) dhe <Brand withSha /> (Shqipëri, NUIS/NIPT M02111033E). <Brand /> është markë tregtare e regjistruar në BE, nr. 018313401.
              </p>
              <p className="text-sm">
                <strong>Kontakti për median:</strong> Zyra e Shtypit e <Brand /> · <a href="mailto:press@novaric.eu" className="underline">press@novaric.eu</a> (vetëm për kërkesa të shtypit dhe të medias) · <a href="https://novaric.eu/en/press/" className="underline" rel="noopener">https://novaric.eu/en/press/</a>
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  );
};
