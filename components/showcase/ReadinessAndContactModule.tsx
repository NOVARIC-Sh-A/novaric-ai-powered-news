import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Mail,
  Globe,
  ExternalLink,
  RotateCcw,
  ArrowUp,
} from 'lucide-react';
import {
  EndgameMark,
  NovaricBrand,
  renderBrandText,
  ShowcaseLang,
} from './ShowcaseBrand';
import {
  OFFICIAL_CHANNELS,
  READINESS_QUESTIONS,
  SERVICE_PILLARS,
  SHOWCASE_COPY,
} from '../../data/novaricShowcaseData';
import type { ShowcaseSectionId } from './ShowcaseMasthead';

interface ReadinessAndContactModuleProps {
  lang: ShowcaseLang;
  highlightedPillarId?: string | null;
  onNavigateSection: (id: ShowcaseSectionId) => void;
  onBackToPortal?: () => void;
}

export const ReadinessAndContactModule: React.FC<ReadinessAndContactModuleProps> = ({
  lang,
  highlightedPillarId,
  onNavigateSection,
  onBackToPortal,
}) => {
  const copy = SHOWCASE_COPY[lang];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [methodologyOpen, setMethodologyOpen] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === READINESS_QUESTIONS.length;

  const totalScore = useMemo(
    () => Object.values(answers).reduce((sum, val) => sum + val, 0),
    [answers]
  );

  // Determine the lowest-scoring pillar to recommend targeted NOVARIC® support
  const recommendedPillar = useMemo(() => {
    if (highlightedPillarId && !allAnswered) {
      return SERVICE_PILLARS.find((p) => p.id === highlightedPillarId) || SERVICE_PILLARS[0];
    }
    if (answeredCount === 0) return SERVICE_PILLARS[0];

    let lowestScore = Infinity;
    let lowestPillarId: string = 'media';

    READINESS_QUESTIONS.forEach((q) => {
      const val = answers[q.id];
      if (typeof val === 'number' && val < lowestScore) {
        lowestScore = val;
        lowestPillarId = q.pillarId;
      }
    });

    return SERVICE_PILLARS.find((p) => p.id === lowestPillarId) || SERVICE_PILLARS[0];
  }, [answers, allAnswered, answeredCount, highlightedPillarId]);

  const scoreBand = useMemo(() => {
    if (totalScore >= 76) {
      return lang === 'sq' ? 'Nivel i avancuar gatishmërie' : 'Advanced readiness level';
    }
    if (totalScore >= 50) {
      return lang === 'sq' ? 'Nivel në zhvillim — mundësi optimizimi' : 'Developing — clear optimization upside';
    }
    return lang === 'sq' ? 'Prioritet modernizimi për 2027' : 'High modernization priority for 2027';
  }, [totalScore, lang]);

  const mailtoWithSummary = useMemo(() => {
    const pillarTitle = lang === 'sq' ? recommendedPillar.titleSq : recommendedPillar.titleEn;
    const subject = encodeURIComponent(
      `NOVARIC Showcase — 2027 Readiness Consultation (${totalScore}/100)`
    );
    const body = encodeURIComponent(
      lang === 'sq'
        ? `Përshëndetje ekipi i NOVARIC®,\n\nPërfundova vetë-kontrollin e gatishmërisë 2027 (rezultati: ${totalScore}/100) dhe dëshiroj një konsultim mbi shtyllën: ${pillarTitle}.\n\nFaleminderit.`
        : `Hello NOVARIC® team,\n\nI completed the 2027 AI & Digital Readiness self-check (score: ${totalScore}/100) and would like to discuss: ${pillarTitle}.\n\nThank you.`
    );
    return `mailto:contact@media.novaric.al?subject=${subject}&body=${body}`;
  }, [lang, recommendedPillar, totalScore]);

  return (
    <section id="partner" className="scroll-mt-16 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* 2027 AI & Digital Readiness Self-Check */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#0e7490] tracking-wide mb-2">
            {renderBrandText(copy.partner.kicker)}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a]">
            {renderBrandText(copy.partner.heading)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {renderBrandText(copy.partner.intro)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* 4 Questions */}
          <div className="lg:col-span-7 space-y-5">
            {READINESS_QUESTIONS.map((q) => {
              const title = lang === 'sq' ? q.titleSq : q.titleEn;
              return (
                <fieldset
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-sm p-5"
                >
                  <legend className="text-sm sm:text-base font-bold text-[#0f172a] float-left w-full mb-3">
                    {title}
                  </legend>
                  <div className="clear-both grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.score;
                      const label = lang === 'sq' ? opt.labelSq : opt.labelEn;
                      return (
                        <button
                          key={opt.score}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                          }
                          aria-pressed={selected}
                          className={`text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] ${
                            selected
                              ? 'bg-[#0f172a] border-[#0f172a] text-white font-semibold'
                              : 'bg-[#f8fafc] border-slate-200 text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          {/* Instant Client-Side Benchmark Panel */}
          <aside className="lg:col-span-5 bg-[#0f172a] text-white rounded-sm p-6 sm:p-7 sticky top-24">
            <p className="text-xs font-semibold text-[#06b6d4] tracking-wide">
              {copy.partner.scoreLabel}
            </p>
            <div className="mt-2 flex items-baseline gap-2 tabular-nums">
              <span className="text-5xl font-bold text-white">{totalScore}</span>
              <span className="text-lg text-slate-400">/ 100</span>
            </div>

            {/* Score Progress Bar */}
            <div className="mt-4 h-2.5 w-full bg-slate-800 rounded-sm overflow-hidden">
              <div
                className="h-full bg-[#06b6d4] transition-all duration-300"
                style={{ width: `${totalScore}%` }}
              />
            </div>

            <p className="mt-3 text-sm font-medium text-slate-200">
              {allAnswered ? scoreBand : copy.partner.completeHint}
            </p>

            {/* QKB Benchmark */}
            <div className="mt-6 pt-5 border-t border-slate-800">
              <p className="text-xs text-slate-400 leading-relaxed tabular-nums">
                {copy.partner.benchmarkNote}
              </p>
            </div>

            {/* Recommended Service Pillar */}
            <div className="mt-5 pt-5 border-t border-slate-800">
              <p className="text-xs font-semibold text-slate-400 mb-1.5">
                {renderBrandText(copy.partner.recommendedLabel)}
              </p>
              <p className="text-base font-bold text-white">
                {recommendedPillar.number}.{' '}
                {renderBrandText(
                  lang === 'sq' ? recommendedPillar.titleSq : recommendedPillar.titleEn
                )}
              </p>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                {renderBrandText(
                  lang === 'sq' ? recommendedPillar.summarySq : recommendedPillar.summaryEn
                )}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={mailtoWithSummary}
                className="inline-flex items-center gap-2 bg-[#e4191e] hover:bg-[#c81519] text-white text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>{copy.partner.emailBtn}</span>
              </a>

              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-2.5 py-2 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.partner.resetBtn}</span>
                </button>
              )}
            </div>
          </aside>
        </div>

        {/* Conversion & Official Contact Band */}
        <div className="pt-12 border-t border-slate-200">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] mb-6">
            {renderBrandText(copy.partner.contactHeading)}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {copy.partner.contactCards.map((card) => {
              const isExternal = card.href.startsWith('http');
              return (
                <a
                  key={card.href}
                  href={card.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="bg-white border border-slate-200 hover:border-[#e4191e] rounded-sm p-5 transition-colors flex flex-col justify-between group"
                >
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    {card.title}
                  </p>
                  <p className="text-sm font-bold text-[#0f172a] group-hover:text-[#e4191e] transition-colors flex items-center gap-1.5 break-all">
                    {isExternal ? (
                      <Globe className="w-4 h-4 shrink-0 text-slate-400" />
                    ) : (
                      <Mail className="w-4 h-4 shrink-0 text-slate-400" />
                    )}
                    <span>{card.value}</span>
                  </p>
                </a>
              );
            })}
          </div>

          {/* Official Media House Channel Directory */}
          <div className="bg-white border border-slate-200 rounded-sm p-6 mb-8">
            <h4 className="text-sm font-bold text-[#0f172a] mb-4">
              {renderBrandText(copy.partner.channelsHeading)}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {OFFICIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border-t-2 border-slate-200 hover:border-[#e4191e] pt-3 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0f172a] group-hover:text-[#e4191e]">
                      {ch.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#e4191e]" />
                  </div>
                  <span className="mt-1 text-xs text-slate-600 leading-snug">
                    {renderBrandText(ch.handle)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Collapsible Methodology, Privacy & Editorial Standards Drawer */}
          <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
            <button
              type="button"
              onClick={() => setMethodologyOpen((prev) => !prev)}
              aria-expanded={methodologyOpen}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
            >
              <span className="text-sm font-bold text-[#0f172a]">
                {copy.partner.methodologyToggle}
              </span>
              {methodologyOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </button>

            {methodologyOpen && (
              <div className="px-6 pb-5 pt-2 border-t border-slate-200 bg-[#f8fafc]">
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {copy.partner.methodologyItems.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#e4191e] shrink-0"
                      />
                      <span>{renderBrandText(line)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Executive Footer */}
      <footer className="bg-[#0f172a] text-slate-300 border-t-4 border-[#e4191e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-base font-bold text-white">
              <NovaricBrand /> Sh.A.
            </p>
            <p className="text-xs italic text-slate-400 mt-1">{copy.slogan}</p>
            <p className="text-xs font-medium text-[#06b6d4] mt-2">
              <EndgameMark />
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection('overview')}
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>{copy.footer.backToTop}</span>
              </button>
              {onBackToPortal && (
                <button
                  type="button"
                  onClick={onBackToPortal}
                  className="text-slate-300 hover:text-white transition-colors underline underline-offset-4 decoration-slate-600"
                >
                  {copy.footer.backToPortal}
                </button>
              )}
              <a
                href="mailto:contact@media.novaric.al"
                className="text-slate-300 hover:text-white transition-colors"
              >
                contact@media.novaric.al
              </a>
            </div>
            <p className="text-slate-500">{renderBrandText(copy.footer.rights)}</p>
          </div>
        </div>
      </footer>
    </section>
  );
};
