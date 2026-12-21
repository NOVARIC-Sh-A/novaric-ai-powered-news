import React, { useState, useRef, useCallback } from 'react';
import { Download, Info, ShieldAlert } from 'lucide-react';
import {
  VITRUVIAN_DIMENSIONS,
  VitruvianDimension,
} from '../data/paragonShkoder2027Data';
import { renderWithSuperscript } from '../utils/textUtils';

interface VitruvianParagonChartProps {
  selectedDimensionId: string;
  onSelectDimension: (id: string) => void;
}

const AXIS_COUNT = VITRUVIAN_DIMENSIONS.length; // 8 axes clockwise from 12 o'clock
const SVG_SIZE = 640;
const CX = SVG_SIZE / 2;
const CY = SVG_SIZE / 2;
const MAX_R = 184;
// Generated 1:1 Vitruvian artwork has its circle at ~86% diameter; 434 * 0.86 = 373px ≈ 2 * 184px
const VITRUVIAN_OVERLAY_SIZE = 434;

function getVertex(index: number, pct: number, radius = MAX_R) {
  const angle = (Math.PI * 2 * index) / AXIS_COUNT - Math.PI / 2;
  const r = (pct / 100) * radius;
  return {
    x: CX + r * Math.cos(angle),
    y: CY + r * Math.sin(angle),
  };
}

function buildPolygonPoints(values: number[]): string {
  return values
    .map((val, idx) => {
      const pt = getVertex(idx, val);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');
}

export const VitruvianParagonChart: React.FC<VitruvianParagonChartProps> = ({
  selectedDimensionId,
  onSelectDimension,
}) => {
  const [vitruvianOpacity, setVitruvianOpacity] = useState<number>(0.84);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const selectedDim: VitruvianDimension =
    VITRUVIAN_DIMENSIONS.find((d) => d.id === selectedDimensionId) || VITRUVIAN_DIMENSIONS[0];

  // PNG export preserves the chart frame, B01–B08 labels, and Vitruvian overlay with NO plotted values
  const handleExportPng = useCallback(async () => {
    setIsExporting(true);
    try {
      const scale = 2;
      const canvasW = 760;
      const canvasH = 820;
      const canvas = document.createElement('canvas');
      canvas.width = canvasW * scale;
      canvas.height = canvasH * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.scale(scale, scale);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvasW, canvasH);

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(12, 12, canvasW - 24, canvasH - 24);

      ctx.fillStyle = '#2F384B';
      ctx.font = '700 18px Arimo, Helvetica, Arial, sans-serif';
      ctx.fillText('NOVARIC® PARAGON® — Korniza Vitruviane B01–B08 (Shkodër 2027)', 36, 48);

      ctx.fillStyle = '#64748B';
      ctx.font = '400 12px Arimo, Helvetica, Arial, sans-serif';
      ctx.fillText(
        'Profili është në rishikim metodologjik / The profile is under methodological review',
        36,
        69
      );

      const cx = canvasW / 2;
      const cy = 398;
      const maxR = 192;

      const ptAt = (idx: number, pct: number, radius = maxR) => {
        const angle = (Math.PI * 2 * idx) / AXIS_COUNT - Math.PI / 2;
        const r = (pct / 100) * radius;
        return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
      };

      // Concentric octagonal grid (20, 40, 60, 80, 100) — chart frame only, no plotted values
      [20, 40, 60, 80, 100].forEach((lvl) => {
        ctx.beginPath();
        for (let i = 0; i < AXIS_COUNT; i++) {
          const p = ptAt(i, lvl);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = lvl === 100 ? '#94A3B8' : '#CBD5E1';
        ctx.lineWidth = lvl === 100 ? 1.4 : 1;
        ctx.stroke();
      });

      // Radial spokes
      for (let i = 0; i < AXIS_COUNT; i++) {
        const end = ptAt(i, 100);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(end.x, end.y);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Layer Vitruvian Human + Circle visually ON TOP of the PARAGON frame
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = '/assets/vitruvian_paragon_overlay.jpg';
      });
      if (img.complete && img.naturalWidth > 0) {
        const overlaySize = 452;
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = vitruvianOpacity;
        ctx.drawImage(img, cx - overlaySize / 2, cy - overlaySize / 2, overlaySize, overlaySize);
        ctx.restore();
      }

      // Draw 8 B01–B08 axis labels without numeric scores
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      VITRUVIAN_DIMENSIONS.forEach((dim, i) => {
        const lbl = ptAt(i, 128, maxR);
        ctx.fillStyle = '#009AE4';
        ctx.font = '700 11px monospace';
        ctx.fillText(dim.id.toUpperCase(), lbl.x, lbl.y - 10);
        ctx.fillStyle = '#2F384B';
        ctx.font = '600 11.5px Arimo, Helvetica, Arial, sans-serif';
        ctx.fillText(dim.shortName, lbl.x, lbl.y + 6);
      });

      // Review notice footer
      const legendY = 716;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(32, legendY - 22, canvasW - 64, 58);
      ctx.strokeStyle = '#2F384B';
      ctx.strokeRect(32, legendY - 22, canvasW - 64, 58);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#2F384B';
      ctx.font = '700 12px Arimo, Helvetica, Arial, sans-serif';
      ctx.fillText('Profili është në rishikim metodologjik', 48, legendY - 2);
      ctx.fillStyle = '#64748B';
      ctx.font = '400 11px Arimo, Helvetica, Arial, sans-serif';
      ctx.fillText('The profile is under methodological review — no values plotted.', 48, legendY + 16);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = 'NOVARIC-PARAGON-Vitruvian-Shkoder-2027-Frame.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setIsExporting(false);
    }
  }, [vitruvianOpacity]);

  return (
    <div className="space-y-6">
      {/* Top Control Ribbon — structural Vitruvian frame without numerical series */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div>
          <p className="text-xs font-bold text-[#2F384B]">
            Profili është në rishikim metodologjik
          </p>
          <p className="text-xs font-normal text-slate-500">
            The profile is under methodological review
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-[#1E2533]">Shtresa Vitruviane:</span>
            <input
              type="range"
              min={40}
              max={100}
              value={Math.round(vitruvianOpacity * 100)}
              onChange={(e) => setVitruvianOpacity(Number(e.target.value) / 100)}
              aria-label="Dukshmëria e figurës Vitruviane"
              className="w-20 accent-[#2F384B]"
            />
          </label>

          <button
            onClick={handleExportPng}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2F384B] hover:bg-[#1E2533] text-white text-xs font-semibold transition-colors disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Duke gjeneruar...' : 'Shkarko Kornizën (PNG)'}</span>
          </button>
        </div>
      </div>

      {/* Main 12-Column Visual Frame + Dimension Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Preserved Chart Frame + B01–B08 Labels + Vitruvian Overlay (No Values Plotted) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#009AE4] font-semibold">
                {renderWithSuperscript('PARAGON®')} · Modeli Gjeometrik Vitruvian
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1E2533] mt-0.5">
                Njeriu Vitruvian mbi Kornizën {renderWithSuperscript('PARAGON®')} (B01–B08)
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500">
              Pa vlera të hedhura · No values plotted
            </span>
          </div>

          {/* Composite Stage: Chart Frame + B01–B08 Labels + Vitruvian Overlay (NO plotted series) */}
          <div className="relative w-full max-w-[600px] aspect-square mx-auto my-2 select-none">
            <svg
              viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
              className="w-full h-full"
              role="img"
              aria-label="Korniza e grafikut PARAGON me 8 boshtet B01–B08 dhe figura e Njeriut Vitruvian, pa vlera të hedhura"
            >
              {/* Concentric Octagonal Frame (20, 40, 60, 80, 100) */}
              {[20, 40, 60, 80, 100].map((lvl) => (
                <polygon
                  key={lvl}
                  points={buildPolygonPoints(Array(AXIS_COUNT).fill(lvl))}
                  fill={lvl === 100 ? '#F8FAFC' : 'none'}
                  stroke={lvl === 100 ? '#94A3B8' : '#CBD5E1'}
                  strokeWidth={lvl === 100 ? 1.4 : 1}
                />
              ))}

              {/* Radial Spokes */}
              {VITRUVIAN_DIMENSIONS.map((dim, idx) => {
                const end = getVertex(idx, 100);
                const isSelected = dim.id === selectedDimensionId;
                return (
                  <line
                    key={`spoke-${dim.id}`}
                    x1={CX}
                    y1={CY}
                    x2={end.x}
                    y2={end.y}
                    stroke={isSelected ? '#009AE4' : '#CBD5E1'}
                    strokeWidth={isSelected ? 1.8 : 1}
                  />
                );
              })}

              {/* 8 Canonical B01–B08 Axis Labels (No Numeric Values Plotted) */}
              {VITRUVIAN_DIMENSIONS.map((dim, idx) => {
                const lbl = getVertex(idx, 134, MAX_R);
                const isSelected = dim.id === selectedDimensionId;
                const words = dim.shortName.split(' ');
                const line1 = words[0];
                const line2 = words.slice(1).join(' ');

                return (
                  <g
                    key={`lbl-${dim.id}`}
                    className="cursor-pointer"
                    onClick={() => onSelectDimension(dim.id)}
                  >
                    <text
                      x={lbl.x}
                      y={line2 ? lbl.y - 16 : lbl.y - 8}
                      textAnchor="middle"
                      className="text-[11px] font-mono font-bold fill-[#009AE4]"
                    >
                      {dim.id.toUpperCase()}
                    </text>
                    <text
                      x={lbl.x}
                      y={line2 ? lbl.y - 1 : lbl.y + 7}
                      textAnchor="middle"
                      className={`text-[12px] font-semibold transition-colors ${
                        isSelected ? 'fill-[#009AE4]' : 'fill-[#1E2533]'
                      }`}
                    >
                      {line1}
                    </text>
                    {line2 && (
                      <text
                        x={lbl.x}
                        y={lbl.y + 14}
                        textAnchor="middle"
                        className={`text-[12px] font-semibold transition-colors ${
                          isSelected ? 'fill-[#009AE4]' : 'fill-[#1E2533]'
                        }`}
                      >
                        {line2}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* VITRUVIAN HUMAN & CIRCLE PLACED VISUALLY ON TOP OF THE PARAGON FRAME */}
            <img
              ref={imgRef}
              src="/assets/vitruvian_paragon_overlay.jpg"
              alt="Njeriu Vitruvian dhe rrethi gjeometrik i mbivendosur mbi kornizën PARAGON"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-contain"
              style={{
                width: `${(VITRUVIAN_OVERLAY_SIZE / SVG_SIZE) * 100}%`,
                height: `${(VITRUVIAN_OVERLAY_SIZE / SVG_SIZE) * 100}%`,
                mixBlendMode: 'multiply',
                opacity: vitruvianOpacity,
                transition: 'opacity 200ms ease',
              }}
            />
          </div>

          {/* Mandatory Methodological Review Note */}
          <div className="mt-3 rounded-xl border border-[#2F384B]/25 bg-[#F8FAFC] px-4 py-3.5 text-center">
            <p className="text-sm font-bold text-[#2F384B]">
              Profili është në rishikim metodologjik
            </p>
            <p className="mt-0.5 text-xs font-normal text-slate-500">
              The profile is under methodological review
            </p>
          </div>
        </div>

        {/* Right: Methodological Status Notice + Interactive B01–B08 Dimension Inspector */}
        <div className="lg:col-span-5 space-y-4">
          {/* Methodological Review Notice Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-3">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#E4191E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#2F384B]">
                  Profili është në rishikim metodologjik
                </h4>
                <p className="text-xs font-normal text-slate-500">
                  The profile is under methodological review
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Korniza gjeometrike me tetë boshtet Vitruviane (B01–B08) ruhet si referencë
              strukturore, pa seri numerike të hedhura deri në përfundimin e rishikimit metodologjik.
            </p>
            <p className="text-xs font-normal text-slate-500 leading-relaxed">
              The eight-axis Vitruvian frame (B01–B08) is retained as a structural reference with no
              numerical series plotted pending methodological review.
            </p>
          </div>

          {/* Selected Dimension Inspector (No withdrawn scores displayed) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold text-[#009AE4]">
                {selectedDim.id.toUpperCase()} · {selectedDim.code}
              </span>
              <span className="font-mono text-slate-500">Në rishikim metodologjik</span>
            </div>
            <h4 className="mt-1.5 text-base font-bold text-[#1E2533]">{selectedDim.name}</h4>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              {selectedDim.shkoderRelevance}
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500 font-semibold">
                  Katrori · Dyshemeja Ligjore
                </div>
                <p className="mt-1 text-slate-700 leading-relaxed">{selectedDim.squareFloor}</p>
              </div>
              <div className="rounded-lg bg-sky-50/70 border border-sky-200/80 p-3">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#009AE4] font-semibold">
                  Rrethi · Horizonti BE
                </div>
                <p className="mt-1 text-slate-700 leading-relaxed">{selectedDim.circleHorizon}</p>
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-500">
              <Info className="w-3.5 h-3.5 text-[#009AE4] shrink-0" />
              <span>Zgjidhni çdo bosht B01–B08 në kornizë për të shqyrtuar përshkrimin përkatës.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
