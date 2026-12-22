import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import {
  formatNumber,
  renderBrandText,
  ShowcaseLang,
} from './ShowcaseBrand';
import {
  DIGITAL_VISIBILITY_FUNNEL,
  OWNERSHIP_STRUCTURE,
  QKB_SUMMARY,
  REGISTRATION_TREND_2017_2026,
  SECTOR_BREAKDOWN_SHPK,
  SHOWCASE_COPY,
} from '../../data/novaricShowcaseData';
import type { ShowcaseSectionId } from './ShowcaseMasthead';

type TrendFilter = 'all' | 'shpk' | 'pf';

interface ShkoderMarketModuleProps {
  lang: ShowcaseLang;
  onNavigateSection: (id: ShowcaseSectionId) => void;
}

export const ShkoderMarketModule: React.FC<ShkoderMarketModuleProps> = ({
  lang,
  onNavigateSection,
}) => {
  const [trendFilter, setTrendFilter] = useState<TrendFilter>('all');
  const copy = SHOWCASE_COPY[lang];

  const kpiCards = [
    {
      value: formatNumber(QKB_SUMMARY.totalActive),
      label: copy.market.kpis[0].label,
      sub: copy.market.kpis[0].sub,
      accent: 'text-[#0f172a]',
    },
    {
      value: formatNumber(QKB_SUMMARY.corporateTotal),
      label: copy.market.kpis[1].label,
      sub: copy.market.kpis[1].sub,
      accent: 'text-[#0f172a]',
    },
    {
      value: formatNumber(QKB_SUMMARY.soleProprietors),
      label: copy.market.kpis[2].label,
      sub: copy.market.kpis[2].sub,
      accent: 'text-[#0f172a]',
    },
    {
      value: formatNumber(QKB_SUMMARY.foreignAndJvCorps),
      label: copy.market.kpis[3].label,
      sub: copy.market.kpis[3].sub,
      accent: 'text-[#06b6d4]',
    },
    {
      value: formatNumber(QKB_SUMMARY.newReg2025_2026),
      label: copy.market.kpis[4].label,
      sub: copy.market.kpis[4].sub,
      accent: 'text-[#0f172a]',
    },
    {
      value: QKB_SUMMARY.estimatedGdpDisplay,
      label: copy.market.kpis[5].label,
      sub: copy.market.kpis[5].sub,
      accent: 'text-[#e4191e]',
    },
  ];

  const sectorChartData = useMemo(
    () =>
      SECTOR_BREAKDOWN_SHPK.map((item) => ({
        name: lang === 'sq' ? item.labelSq : item.labelEn,
        count: item.count,
      })),
    [lang]
  );

  const ownershipData = useMemo(
    () =>
      OWNERSHIP_STRUCTURE.map((item) => ({
        name: lang === 'sq' ? item.labelSq : item.labelEn,
        value: item.count,
        pct: item.pct,
        color: item.color,
      })),
    [lang]
  );

  const funnelStages = [
    {
      key: 'audited',
      label: copy.market.funnelLabels.audited,
      count: DIGITAL_VISIBILITY_FUNNEL.totalAudited,
      pct: 100,
      barColor: '#0f172a',
    },
    {
      key: 'contact',
      label: copy.market.funnelLabels.contact,
      count: DIGITAL_VISIBILITY_FUNNEL.publicContact,
      pct: DIGITAL_VISIBILITY_FUNNEL.publicContactPct,
      barColor: '#334155',
      detail: copy.market.funnelLabels.contactDetail,
    },
    {
      key: 'website',
      label: copy.market.funnelLabels.website,
      count: DIGITAL_VISIBILITY_FUNNEL.verifiedWebsite,
      pct: DIGITAL_VISIBILITY_FUNNEL.verifiedWebsitePct,
      barColor: '#06b6d4',
    },
    {
      key: 'social',
      label: copy.market.funnelLabels.social,
      count: DIGITAL_VISIBILITY_FUNNEL.verifiedSocial,
      pct: DIGITAL_VISIBILITY_FUNNEL.verifiedSocialPct,
      barColor: '#e4191e',
    },
  ];

  return (
    <section
      id="market"
      className="scroll-mt-16 bg-[#f8fafc] border-b border-slate-200 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-[#0e7490] tracking-wide mb-2">
            {renderBrandText(copy.market.kicker)}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a]">
            {renderBrandText(copy.market.heading)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {renderBrandText(copy.market.intro)}
          </p>
        </div>

        {/* 6 Headline KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12">
          {kpiCards.map((kpi, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-sm p-5 sm:p-6 flex flex-col justify-between"
            >
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                {kpi.label}
              </p>
              <p
                className={`mt-2 text-3xl sm:text-4xl font-bold tracking-tight tabular-nums ${kpi.accent}`}
              >
                {kpi.value}
              </p>
              <p className="mt-2 text-xs text-slate-500 tabular-nums">
                {kpi.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Row 1 Charts: 10-Year Trend + Ownership Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* 10-Year Registration Trend */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0f172a]">
                  {copy.market.regChartTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {copy.market.regChartSubtitle}
                </p>
              </div>

              <div
                role="group"
                aria-label="Registration chart filter"
                className="inline-flex items-center p-0.5 rounded-sm bg-slate-100 border border-slate-200 shrink-0"
              >
                {(['all', 'shpk', 'pf'] as TrendFilter[]).map((key) => {
                  const active = trendFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTrendFilter(key)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] ${
                        active
                          ? 'bg-[#e4191e] text-white'
                          : 'text-slate-700 hover:text-[#0f172a]'
                      }`}
                    >
                      {copy.market.toggles[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={REGISTRATION_TREND_2017_2026}
                  margin={{ top: 8, right: 12, left: -12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: '#334155', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#334155', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '2px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#f8fafc' }}
                    labelStyle={{ color: '#06b6d4', fontWeight: 700, marginBottom: '4px' }}
                    formatter={(value: any, name: string, item: any) => {
                      const row = item?.payload;
                      if (name === 'total' && row?.sha > 0) {
                        return [`${formatNumber(Number(value))} (SH.A.: ${row.sha}, SH.P.K.: ${row.shpk}, PF: ${row.pf})`, lang === 'sq' ? 'Gjithsej' : 'Total'];
                      }
                      const labelMap: Record<string, string> = {
                        total: lang === 'sq' ? 'Gjithsej' : 'Total',
                        shpk: 'SH.P.K.',
                        pf: 'Person Fizik',
                        sha: 'SH.A.',
                      };
                      return [formatNumber(Number(value)), labelMap[name] || name];
                    }}
                  />
                  {trendFilter === 'all' && (
                    <Bar dataKey="total" fill="#0f172a" radius={[2, 2, 0, 0]} maxBarSize={38} />
                  )}
                  {trendFilter === 'shpk' && (
                    <Bar dataKey="shpk" fill="#06b6d4" radius={[2, 2, 0, 0]} maxBarSize={38} />
                  )}
                  {trendFilter === 'pf' && (
                    <Bar dataKey="pf" fill="#e4191e" radius={[2, 2, 0, 0]} maxBarSize={38} />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 text-xs text-slate-500 tabular-nums">
              {lang === 'sq'
                ? 'Shënim: regjistrimet e SH.A. përfshihen në total — 2020: 1 SH.A. (total 625) · 2026: 2 SH.A. (total 808).'
                : 'Note: SH.A. registrations are included in totals — 2020: 1 SH.A. (total 625) · 2026: 2 SH.A. (total 808).'}
            </p>
          </div>

          {/* Ownership Structure Donut + Table */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-sm p-5 sm:p-6 flex flex-col">
            <h3 className="text-base sm:text-lg font-bold text-[#0f172a]">
              {copy.market.ownershipTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-4">
              {copy.market.ownershipSubtitle}
            </p>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ownershipData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={1}
                    stroke="#ffffff"
                    strokeWidth={2}
                  >
                    {ownershipData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '2px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#f8fafc' }}
                    formatter={(val: any, name: string, props: any) => [
                      `${formatNumber(Number(val))} (${props?.payload?.pct}%)`,
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-slate-200">
                  {ownershipData.map((row) => (
                    <tr key={row.name}>
                      <td className="py-2 pr-3 flex items-center gap-2 text-slate-700">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: row.color }}
                        />
                        <span>{row.name}</span>
                      </td>
                      <td className="py-2 text-right font-semibold text-[#0f172a] tabular-nums">
                        {formatNumber(row.value)}
                      </td>
                      <td className="py-2 pl-3 text-right text-slate-500 tabular-nums w-16">
                        {row.pct.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Row 2 Charts: Sector Breakdown + Digital-Visibility Gap Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Domestic SH.P.K. Sector Breakdown */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-5 sm:p-6">
            <h3 className="text-base sm:text-lg font-bold text-[#0f172a]">
              {copy.market.sectorTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-5">
              {copy.market.sectorSubtitle}
            </p>

            <div className="h-[420px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sectorChartData}
                  layout="vertical"
                  margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: '#334155', fontSize: 11 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={190}
                    tick={{ fill: '#0f172a', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '2px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#f8fafc' }}
                    formatter={(value: any) => [
                      formatNumber(Number(value)),
                      lang === 'sq' ? 'SH.P.K.' : 'Corporations',
                    ]}
                  />
                  <Bar dataKey="count" fill="#1e293b" radius={[0, 2, 2, 0]} maxBarSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Corporate Digital-Visibility Gap Funnel */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-sm p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0f172a]">
                {copy.market.funnelTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6">
                {copy.market.funnelSubtitle}
              </p>

              <div className="space-y-5">
                {funnelStages.map((stage) => (
                  <div key={stage.key}>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <span className="text-sm font-semibold text-[#0f172a]">
                        {stage.label}
                      </span>
                      <span className="text-sm font-bold text-[#0f172a] tabular-nums whitespace-nowrap">
                        {formatNumber(stage.count)}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          ({stage.pct}%)
                        </span>
                      </span>
                    </div>
                    <div className="h-5 w-full bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className="h-full rounded-sm transition-all duration-300"
                        style={{
                          width: `${Math.max(stage.pct, 1.9)}%`,
                          backgroundColor: stage.barColor,
                        }}
                      />
                    </div>
                    {stage.detail && (
                      <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                        {stage.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Breakdown */}
            <div className="mt-8 pt-5 border-t border-slate-200">
              <p className="text-xs font-semibold text-[#0f172a] mb-3">
                {copy.market.funnelLabels.socialHeading}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 text-xs">
                {DIGITAL_VISIBILITY_FUNNEL.socialChannels.map((ch) => (
                  <div key={ch.name} className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-1">
                    <span className="text-slate-600 truncate">{ch.name}</span>
                    <span className="font-bold text-[#0f172a] tabular-nums">{ch.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Takeaway Callout */}
        <div className="bg-[#0f172a] text-white rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#06b6d4] tracking-wide mb-2 tabular-nums">
              70 / 3,672 · 1.9% (&lt;2%)
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {renderBrandText(copy.market.takeawayHeading)}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              {renderBrandText(copy.market.takeawayBody)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateSection('partner')}
            className="inline-flex items-center justify-center gap-2 bg-[#e4191e] hover:bg-[#c81519] text-white font-semibold text-sm px-5 py-3 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
          >
            <span>{copy.market.takeawayCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
