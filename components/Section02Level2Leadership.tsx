import React from 'react';
import { Scale, ShieldCheck, Compass, Landmark } from 'lucide-react';
import {
  DUAL_TRACK_LEADERSHIP,
  FEASIBILITY_TEN_FIELDS_SQ,
  LEADERSHIP_FAIRNESS_PRINCIPLES_SQ,
  LEGAL_AUTHORITY_TIERS,
} from '../data/paragonMethodologyV1Data';
import { VITRUVIAN_DIMENSIONS } from '../data/paragonShkoder2027Data';
import { renderWithSuperscript } from '../utils/textUtils';

export const Section02Level2Leadership: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* Layer B Introduction & Vitruvian B01–B08 Analytical Taxonomy */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#009AE4] font-semibold">
              <Compass className="w-4 h-4 shrink-0" />
              <span>SHTRESA B · LAYER B — Seksionet 04, 09, 11 &amp; 14</span>
            </div>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#2F384B]">
              Formimi Njerëzor dhe Kapacitetet Drejtuese: Korniza Vitruviane (B01–B08)
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Human Formation and Leadership Capabilities — documented analytical taxonomy with zero synthetic scoring or personal inference
            </p>
          </div>
          <div className="text-xs font-mono text-slate-500 shrink-0">
            8 boshte analitike · Pa pragje numerike
          </div>
        </div>

        {/* Strict Layer B Epistemic Safeguard */}
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <strong className="text-[#2F384B]">Kufiri epistemologjik i Shtresës B:</strong>{' '}
          {renderWithSuperscript(
            'Korniza Vitruviane PARAGON® shqyrton vetëm kapacitetet e dokumentuara intelektuale, profesionale, strategjike dhe institucionale. Atributet personale nuk nxirren kurrë nga përkatësia politike, pamja fizike, astrologjia apo supozime psikologjike të pambështetura.'
          )}
        </div>

        {/* 8 Vitruvian Dimensions Grid (No Numeric Thresholds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {VITRUVIAN_DIMENSIONS.map((dim) => (
            <div
              key={dim.id}
              className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="font-mono text-xs font-bold text-[#009AE4]">{dim.code}</div>
                <h4 className="mt-1 text-sm font-bold text-[#2F384B]">{dim.name}</h4>
                <div className="mt-2.5 space-y-2 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <span className="font-semibold text-[#2F384B]">Katrori ligjor:</span>{' '}
                    {dim.squareFloor}
                  </p>
                  <p>
                    <span className="font-semibold text-[#2F384B]">Horizonti strategjik:</span>{' '}
                    {dim.circleHorizon}
                  </p>
                </div>
              </div>
              <div className="pt-2.5 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
                {dim.shkoderRelevance}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 09 — Dual-Track Leadership Model & 6 Institutional Continuity Mechanisms */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="pb-5 border-b border-slate-200">
          <div className="text-xs font-mono text-[#009AE4] font-semibold">
            Seksioni 09 · Modeli me Dy Shina i Lidershipit
          </div>
          <h3 className="mt-1.5 text-xl font-bold text-[#2F384B]">
            Qeverisja Operacionale (2027–2031) dhe Transformimi Strategjik (Përtej 2031)
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Dual-Track Leadership Model — planning horizons (2031, 2037, 2047) are strategic references, not deterministic forecasts
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Track I */}
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="font-bold text-[#2F384B]">{DUAL_TRACK_LEADERSHIP.track1.code}</span>
              <span className="text-slate-500">{DUAL_TRACK_LEADERSHIP.track1.horizonSq}</span>
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#2F384B]">
                {DUAL_TRACK_LEADERSHIP.track1.titleSq}
              </h4>
              <p className="text-xs text-slate-500">{DUAL_TRACK_LEADERSHIP.track1.titleEn}</p>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {DUAL_TRACK_LEADERSHIP.track1.summarySq}
            </p>
            <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-slate-600">
              {DUAL_TRACK_LEADERSHIP.track1.bulletsSq.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-[#2F384B] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Track II */}
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="font-bold text-[#009AE4]">{DUAL_TRACK_LEADERSHIP.track2.code}</span>
              <span className="text-slate-500">2037 · 2047 Endgame</span>
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#2F384B]">
                {DUAL_TRACK_LEADERSHIP.track2.titleSq}
              </h4>
              <p className="text-xs text-slate-500">{DUAL_TRACK_LEADERSHIP.track2.titleEn}</p>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {DUAL_TRACK_LEADERSHIP.track2.summarySq}
            </p>
            <ul className="space-y-1.5 pt-2 text-xs sm:text-sm text-slate-600">
              {DUAL_TRACK_LEADERSHIP.track2.bulletsSq.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-[#009AE4] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 6 Institutional Continuity Mechanisms */}
        <div className="pt-4 border-t border-slate-200">
          <h4 className="text-sm font-bold text-[#2F384B] mb-3">
            Gjashtë Mekanizmat e Kontinuitetit Institucional (K1–K6)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DUAL_TRACK_LEADERSHIP.continuityMechanismsSq.map((mech) => (
              <div
                key={mech.code}
                className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5"
              >
                <div className="font-mono text-xs font-bold text-[#009AE4]">{mech.code}</div>
                <div className="text-sm font-bold text-[#2F384B]">{mech.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{mech.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 11 — Legal Authority & Implementation Feasibility (R1–R3 + 10 Mandatory Fields) */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="pb-5 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-mono text-[#009AE4] font-semibold">
            <Landmark className="w-4 h-4 shrink-0" />
            <span>Seksioni 11 · Kompetenca Ligjore dhe Zbatueshmëria (R1–R3)</span>
          </div>
          <h3 className="mt-1.5 text-xl font-bold text-[#2F384B]">
            Kufijtë e Pushtetit Vendor dhe 10 Fushat e Detyrueshme të Fizibilitetit
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Legal Authority and Implementation Feasibility — potential funding is never represented as secured
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEGAL_AUTHORITY_TIERS.map((tier) => (
            <div
              key={tier.code}
              className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-1.5"
            >
              <div className="font-mono text-xs font-bold text-[#2F384B]">{tier.code}</div>
              <div className="text-sm font-bold text-[#2F384B]">{tier.titleSq}</div>
              <div className="text-xs text-slate-500">{tier.titleEn}</div>
              <p className="pt-1 text-xs text-slate-600 leading-relaxed">{tier.descriptionSq}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200">
          <h4 className="text-sm font-bold text-[#2F384B] mb-3">
            Dhjetë fushat e detyrueshme të dokumentimit për çdo propozim zbatimi
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {FEASIBILITY_TEN_FIELDS_SQ.map((field) => (
              <div
                key={field}
                className="rounded-lg bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed"
              >
                {field}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 14 — Editorial Fairness & Identical Evidence Requirements */}
      <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2F384B]">
          <ShieldCheck className="w-4 h-4 text-[#009AE4] shrink-0" />
          <span>Seksioni 14 · Evidenca e Lidershipit dhe Drejtësia Editoriale</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {LEADERSHIP_FAIRNESS_PRINCIPLES_SQ.map((rule) => (
            <div
              key={rule}
              className="rounded-lg bg-white border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5"
            >
              <Scale className="w-4 h-4 text-[#009AE4] shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Section02Level2Leadership;
