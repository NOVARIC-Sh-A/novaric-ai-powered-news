import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  CandidateDocumentaryRecord,
  CandidatePartyCode,
  CoverageStatus,
} from '../data/paragonShkoder2027Data';

export const PARTY_FRAME_STYLES: Record<
  CandidatePartyCode,
  {
    code: string;
    labelSq: string;
    ringBg: string;
    borderColor: string;
    badgeBg: string;
    badgeText: string;
  }
> = {
  PS: {
    code: 'PS',
    labelSq: 'Partia Socialiste',
    ringBg: 'bg-[#7A1B5C]',
    borderColor: '#7A1B5C',
    badgeBg: 'bg-[#7A1B5C]',
    badgeText: 'text-white',
  },
  PD: {
    code: 'PD',
    labelSq: 'Partia Demokratike',
    ringBg: 'bg-[#0055A5]',
    borderColor: '#0055A5',
    badgeBg: 'bg-[#0055A5]',
    badgeText: 'text-white',
  },
  PL: {
    code: 'PL',
    labelSq: 'Partia e Lirisë',
    ringBg: 'bg-[#E4191E]',
    borderColor: '#E4191E',
    badgeBg: 'bg-[#E4191E]',
    badgeText: 'text-white',
  },
  PSD: {
    code: 'PSD',
    labelSq: 'Partia Socialdemokrate',
    ringBg: 'bg-[#1D7A46]',
    borderColor: '#1D7A46',
    badgeBg: 'bg-[#1D7A46]',
    badgeText: 'text-white',
  },
  IND: {
    code: 'IND',
    labelSq: 'I Pavarur / Akademik',
    ringBg: 'bg-[#475569]',
    borderColor: '#475569',
    badgeBg: 'bg-[#475569]',
    badgeText: 'text-white',
  },
};

export const PartyFramedPortrait: React.FC<{
  name: string;
  photoUrl?: string;
  partyCode: CandidatePartyCode;
  size?: 'sm' | 'md' | 'lg';
}> = ({ name, photoUrl, partyCode, size = 'md' }) => {
  const [imgError, setImgError] = useState(false);
  const style = PARTY_FRAME_STYLES[partyCode] || PARTY_FRAME_STYLES.IND;
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const dimensions =
    size === 'sm'
      ? 'w-12 h-14'
      : size === 'lg'
        ? 'w-20 h-24 sm:w-24 sm:h-28'
        : 'w-14 h-16 sm:w-16 sm:h-20';

  return (
    <div className="relative shrink-0">
      <div
        className={`${dimensions} rounded-lg p-[2px] ${style.ringBg} shadow-sm overflow-hidden`}
      >
        <div className="w-full h-full rounded-[6px] bg-slate-100 overflow-hidden flex items-center justify-center">
          {photoUrl && !imgError ? (
            <img
              src={photoUrl}
              alt={`Portreti publik i ${name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <span className="font-mono text-sm font-bold text-[#2F384B]">{initials}</span>
          )}
        </div>
      </div>
      <span
        className={`absolute -bottom-1.5 -right-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider shadow-sm ${style.badgeBg} ${style.badgeText}`}
      >
        {style.code}
      </span>
    </div>
  );
};

interface CandidateParagonProfileCardProps {
  candidate: CandidateDocumentaryRecord;
  onOpenDossier: (candidate: CandidateDocumentaryRecord) => void;
}

const COVERAGE_LABELS: Record<CoverageStatus, { label: string; tone: string }> = {
  documented: { label: 'Dokumentuar', tone: 'text-emerald-800 bg-emerald-50 border-emerald-200' },
  partial: { label: 'Pjesërisht', tone: 'text-amber-900 bg-amber-50 border-amber-200' },
  pending: { label: 'Në pritje', tone: 'text-slate-600 bg-slate-50 border-slate-200' },
};

// Seksioni 14 & 17: Standarde identike dokumentare për të gjithë individët.
// Të gjitha pikëzimet e mëparshme numerike, pragjet, Veto Gate, CLEP, BARS, astrologjia dhe vlerësimet editoriale janë tërhequr.
export const CandidateParagonProfileCard: React.FC<CandidateParagonProfileCardProps> = ({
  candidate,
  onOpenDossier,
}) => {
  const coverageEntries: { code: string; status: CoverageStatus }[] = [
    { code: 'D01', status: candidate.coverage.d01IdentityRole },
    { code: 'D02', status: candidate.coverage.d02AdminExperience },
    { code: 'D03', status: candidate.coverage.d03PublishedProgram },
    { code: 'D04', status: candidate.coverage.d04ConflictDeclarations },
    { code: 'D05', status: candidate.coverage.d05PublicStatements },
    { code: 'D06', status: candidate.coverage.d06AuditRecords },
  ];

  return (
    <article className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
      <div className="space-y-3.5">
        <div className="flex items-start gap-4">
          <PartyFramedPortrait
            name={candidate.name}
            photoUrl={candidate.photoUrl}
            partyCode={candidate.partyCode}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-mono text-slate-500">
              {candidate.partyFullName}
            </div>
            <h4 className="mt-0.5 text-base font-bold text-[#2F384B] leading-snug">
              {candidate.name}
            </h4>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {candidate.documentedStatus}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {candidate.publicRoleSummary}
        </p>

        {/* Documentary Coverage D01–D06 (Documentation completeness only — NO scoring) */}
        <div className="pt-2 border-t border-slate-100">
          <div className="text-[11px] font-mono text-slate-500 mb-2">
            Mbulimi dokumentar (D01–D06 · jo pikëzim)
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {coverageEntries.map((item) => {
              const meta = COVERAGE_LABELS[item.status];
              return (
                <div
                  key={item.code}
                  className={`rounded border px-2 py-1 text-[10px] font-mono flex items-center justify-between gap-1 ${meta.tone}`}
                >
                  <span className="font-bold">{item.code}</span>
                  <span className="truncate">{meta.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-[11px] text-slate-500 truncate">
          D07: E drejta e përgjigjes aktive
        </span>
        <button
          type="button"
          onClick={() => onOpenDossier(candidate)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2F384B] text-white text-xs font-semibold hover:bg-[#1E2533] transition-colors whitespace-nowrap shrink-0"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Dosja D01–D07</span>
        </button>
      </div>
    </article>
  );
};

export default CandidateParagonProfileCard;
