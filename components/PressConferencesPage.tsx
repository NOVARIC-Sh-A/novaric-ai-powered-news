import React from 'react';
import { renderWithSuperscript } from '../utils/textUtils';
import { PRESS_RELEASE_ART180_PATH } from '../utils/pressReleaseArt180Navigation';
import { PRESS_RELEASE_CLARIFICATION_PATH } from '../utils/pressReleaseClarificationNavigation';
import { NewspaperIcon } from './icons';

interface PressConferencesPageProps {
  onBack: () => void;
  onNavigateToPressReleaseNovaricVisa: () => void;
  onNavigateToPressReleaseNovaricArt180: () => void;
  onNavigateToPressReleaseNovaricClarification: () => void;
}

const PressReleaseCard: React.FC<{ title: string; date: string; summary: string; onClick: () => void; href?: string }> = ({ title, date, summary, onClick, href }) => {
  const className = "w-full text-left bg-white dark:bg-slate-800/80 rounded-lg shadow-md hover:shadow-lg focus:shadow-lg transition-all duration-200 ease-in-out overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 group";
  const body = (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-3">
        <div className="p-3 bg-primary-100 dark:bg-primary-900/50 rounded-full">
          <NewspaperIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary-700 dark:text-primary-400">NJOFTIM PËR SHTYP</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{date}</p>
        </div>
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {renderWithSuperscript(title)}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3">
        {renderWithSuperscript(summary)}
      </p>
      <span className="mt-4 inline-block font-semibold text-primary-600 dark:text-primary-400 group-hover:underline">
        Lexo të plotë &rarr;
      </span>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(event) => {
          event.preventDefault();
          onClick();
        }}
        className={`${className} block`}
      >
        {body}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {body}
    </button>
  );
};

export const PressConferencesPage: React.FC<PressConferencesPageProps> = ({ onBack, onNavigateToPressReleaseNovaricVisa, onNavigateToPressReleaseNovaricArt180, onNavigateToPressReleaseNovaricClarification }) => {
  const pressReleases = [
    {
      id: 'novaric-public-clarification',
      title: "Sqarim publik për rezultatet e vizave, tarifat e shërbimit dhe kërkesat për rimbursim",
      date: "27 Dhjetor, 2026",
      summary: "NOVARIC® Sh.A. sqaron se nuk garanton rezultatet e vizave, të cilat janë vetëm në kompetencën e autoriteteve kompetente konsullore dhe shtetërore; dallon shërbimet administrative të zhvendosjes dhe të këshillimit nga mësimdhënia e NOVARIC® Academy; konfirmon se kërkesat e shkruara për rimbursim shqyrtohen sipas themelit të tyre në përputhje me marrëveshjen e zbatueshme dhe ligjin e detyrueshëm; dhe refuzon presionin shtrëngues dhe pretendimet publike të rreme ose shpifëse, duke pohuar të drejtën për të komunikuar ligjërisht me autoritetet kompetente.",
      action: onNavigateToPressReleaseNovaricClarification,
      href: PRESS_RELEASE_CLARIFICATION_PATH,
    },
    {
      id: 'novaric-art180-dismissal',
      title: "Gjykata e Shkodrës pushon me vendim të formës së prerë akuzën për «Fshehje të të ardhurave» (neni 180/1 i Kodit Penal) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A.",
      date: "21 Dhjetor, 2026",
      summary: "NOVARIC® Sh.A. (NUIS M02111033E) bën me dije se me vendimin e seancës paraprake nr. 806 (2687) / 51-2026-2687, datë 22.06.2026, Gjykata e Shkallës së Parë e Juridiksionit të Përgjithshëm Shkodër pushoi akuzën sipas nenit 180/1 të Kodit Penal; pushimi ka marrë formë të prerë.",
      action: onNavigateToPressReleaseNovaricArt180,
      href: PRESS_RELEASE_ART180_PATH,
    },
    {
      id: 'novaric-visa-case',
      title: "“NUK KA BAZË LIGJORE”: NOVARIC® Sh.A. DORËZON PROVAT NË POLICI",
      date: "26 Nëntor, 2025",
      summary: "NOVARIC Sh.A. ka dorëzuar prova të pakundërshtueshme që shfuqizojnë akuzat e supozuara për “Mashtrim”, “Fshehje të Ardhurash” dhe “Pastrim Parash”. Aplikimi i vizës u miratua në fazën e parë dhe dështoi vetëm nga vendimi diskrecional i Autoritetit Shtetëror.",
      action: onNavigateToPressReleaseNovaricVisa,
    }
  ];

  return (
    <main className="flex-grow container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-4 text-primary-700 dark:text-primary-500">Arkiva e Konferencave për Shtyp</h1>
          <p className="text-slate-600 dark:text-slate-300">
            Komunikime zyrtare dhe njoftime për shtyp nga NOVARIC® dhe aktorë të tjerë lokalë.
          </p>
        </header>

        <div className="space-y-6">
          {pressReleases.map(pr => (
            <PressReleaseCard
              key={pr.id}
              title={pr.title}
              date={pr.date}
              summary={pr.summary}
              onClick={pr.action}
              href={pr.href}
            />
          ))}
          {pressReleases.length === 0 && (
             <p className="text-center text-slate-500 dark:text-slate-400 py-12">Nuk ka njoftime për shtyp për momentin.</p>
          )}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onBack}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-md shadow-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            aria-label="Kthehu Pas"
          >
            &larr; Kthehu Pas
          </button>
        </div>
      </div>
    </main>
  );
};
