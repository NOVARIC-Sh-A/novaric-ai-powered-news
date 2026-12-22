import React from 'react';
import { ArrowRight, Mail, ArrowUpRight } from 'lucide-react';
import {
  renderBrandText,
  ShowcaseLang,
  NovaricBrand,
} from './ShowcaseBrand';
import {
  SERVICE_PILLARS,
  SHOWCASE_COPY,
  SHOWCASE_IMAGES,
} from '../../data/novaricShowcaseData';
import type { ShowcaseSectionId } from './ShowcaseMasthead';

interface HeroAndServicesModuleProps {
  lang: ShowcaseLang;
  onNavigateSection: (id: ShowcaseSectionId) => void;
  onSelectPillarInquiry: (pillarId: string) => void;
}

export const HeroAndServicesModule: React.FC<HeroAndServicesModuleProps> = ({
  lang,
  onNavigateSection,
  onSelectPillarInquiry,
}) => {
  const copy = SHOWCASE_COPY[lang];

  return (
    <section id="overview" className="scroll-mt-16">
      {/* Executive Dark Slate Hero Stage */}
      <div className="relative bg-[#0f172a] text-white overflow-hidden">
        {/* Background Editorial Photograph with Measured Scrim */}
        <img
          src={SHOWCASE_IMAGES.hero}
          alt="NOVARIC executive European media newsroom and market intelligence studio"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/92 to-[#0f172a]/75"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-[#06b6d4] tracking-wide mb-4">
              {renderBrandText(copy.hero.kicker)}
            </p>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {renderBrandText(copy.hero.headline)}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {renderBrandText(copy.hero.subheadline)}
            </p>

            {/* Primary CTA + Secondary CTA + Direct Mailto */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection('market')}
                className="inline-flex items-center gap-2 bg-[#e4191e] hover:bg-[#c81519] text-white font-semibold text-sm px-5 py-3 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('media')}
                className="inline-flex items-center gap-2 bg-[#1e293b] hover:bg-slate-700 text-white font-semibold text-sm px-5 py-3 rounded-sm border border-slate-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
              >
                <span>{copy.hero.secondaryCta}</span>
              </button>

              <a
                href="mailto:contact@media.novaric.al?subject=NOVARIC%20B2B%20Showcase%20Inquiry"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 hover:text-[#06b6d4] px-2 py-2 transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-slate-600 hover:decoration-[#06b6d4]"
              >
                <Mail className="w-4 h-4" />
                <span>{copy.hero.inquiryLink}</span>
              </a>
            </div>

            {/* Quiet Editorial Attribution Line */}
            <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400">
              <span className="text-slate-200 font-medium">
                <NovaricBrand /> Media House
              </span>
              <span aria-hidden="true">·</span>
              <span className="italic">{copy.slogan}</span>
              <span aria-hidden="true">·</span>
              <span>contact@media.novaric.al</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core NOVARIC® B2B Service Pillars */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0f172a]">
              {renderBrandText(copy.hero.pillarsHeading)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {renderBrandText(copy.hero.pillarsIntro)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const title = lang === 'sq' ? pillar.titleSq : pillar.titleEn;
              const summary = lang === 'sq' ? pillar.summarySq : pillar.summaryEn;
              const deliverables = lang === 'sq' ? pillar.deliverablesSq : pillar.deliverablesEn;
              const anchorLabel = lang === 'sq' ? pillar.anchorLabelSq : pillar.anchorLabelEn;

              return (
                <article
                  key={pillar.id}
                  id={`service-${pillar.id}`}
                  className="flex flex-col justify-between bg-[#f8fafc] border border-slate-200 hover:border-slate-400 rounded-sm p-6 sm:p-7 transition-colors"
                >
                  <div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-mono text-sm font-bold text-[#e4191e] tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] leading-snug">
                        {renderBrandText(title)}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {renderBrandText(summary)}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-slate-200 space-y-2 text-sm text-slate-600">
                      {deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#06b6d4] shrink-0"
                          />
                          <span>{renderBrandText(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectPillarInquiry(pillar.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e4191e] hover:text-[#b91c1c] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] rounded-sm"
                    >
                      <span>{anchorLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-slate-500">
                      {lang === 'sq' ? 'Pa çmime fikse' : 'Tailored scope'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
