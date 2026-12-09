import { useMemo, useState } from 'react';
import { TranslationDict } from '../i18n/translations';
import {
  ACTION_STATUSES,
  RISK_LEVELS,
  SAFETY_AREAS,
  SafetyArea,
  SafetyRecord,
} from '../types/safety';

interface AnalyticsChartsProps {
  records: SafetyRecord[];
  selectedArea: 'ALL' | SafetyArea;
  onSelectArea: (area: 'ALL' | SafetyArea) => void;
  timeMode: 'all' | 'weekly' | 'monthly';
  t: TranslationDict;
}

export function AnalyticsCharts({
  records,
  selectedArea,
  onSelectArea,
  timeMode,
  t,
}: AnalyticsChartsProps) {
  const [rightView, setRightView] = useState<'distribution' | 'trend'>(
    'distribution'
  );
  const [hoveredArea, setHoveredArea] = useState<SafetyArea | null>(null);

  const areaStats = useMemo(() => {
    return SAFETY_AREAS.map((area) => {
      const items = records.filter((r) => r.area === area);
      const completed = items.filter((r) => r.status === 'Completed').length;
      const inProgress = items.filter((r) => r.status === 'In Progress').length;
      const open = items.filter((r) => r.status === 'Open').length;
      const overdue = items.filter((r) => r.status === 'Overdue').length;
      return {
        area,
        total: items.length,
        completed,
        inProgress,
        open,
        overdue,
      };
    });
  }, [records]);

  const maxAreaCount = Math.max(1, ...areaStats.map((a) => a.total));

  const statusCounts = useMemo(() => {
    const map: Record<string, number> = {
      Completed: 0,
      'In Progress': 0,
      Open: 0,
      Overdue: 0,
    };
    for (const r of records) {
      map[r.status] = (map[r.status] || 0) + 1;
    }
    return map;
  }, [records]);

  const riskCounts = useMemo(() => {
    const map: Record<string, number> = {
      Critical: 0,
      High: 0,
      Medium: 0,
      Low: 0,
    };
    for (const r of records) {
      map[r.riskLevel] = (map[r.riskLevel] || 0) + 1;
    }
    return map;
  }, [records]);

  const trendData = useMemo(() => {
    const useMonth = timeMode === 'monthly';
    const buckets = new Map<
      string,
      { label: string; total: number; completed: number; openLike: number }
    >();
    for (const r of records) {
      const key = useMonth
        ? r.monthYear
        : r.monthYear
          ? `${r.monthYear} W${r.weekOfMonth}`
          : r.week;
      if (!key) continue;
      const existing = buckets.get(key) || {
        label: key,
        total: 0,
        completed: 0,
        openLike: 0,
      };
      existing.total += 1;
      if (r.status === 'Completed') existing.completed += 1;
      else existing.openLike += 1;
      buckets.set(key, existing);
    }
    return Array.from(buckets.values()).sort((a, b) =>
      a.label.localeCompare(b.label)
    );
  }, [records, timeMode]);

  const totalCount = records.length;

  const statusMeta = [
    { key: 'Completed', label: t.statusLabels.Completed, color: '#16A34A' },
    { key: 'In Progress', label: t.statusLabels['In Progress'], color: '#2563EB' },
    { key: 'Open', label: t.statusLabels.Open, color: '#D97706' },
    { key: 'Overdue', label: t.statusLabels.Overdue, color: '#DC2626' },
  ];

  const donutRadius = 46;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let runningOffset = 0;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7 bg-white/95 border border-blue-100 rounded-xl p-5 flex flex-col justify-between shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-[#1B3B6F]">
              {t.charts.areaTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.charts.areaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
              {t.statusLabels.Completed}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-blue-600" />
              {t.statusLabels['In Progress']}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" />
              Open
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-red-600" />
              {t.statusLabels.Overdue}
            </span>
          </div>
        </div>

        <div className="space-y-3 my-auto">
          {areaStats.map((stat) => {
            const isSelected = selectedArea === stat.area;
            const isDimmed = selectedArea !== 'ALL' && !isSelected;
            const widthPercent = (stat.total / maxAreaCount) * 100;
            const completedPct =
              stat.total > 0 ? (stat.completed / stat.total) * 100 : 0;
            const inProgressPct =
              stat.total > 0 ? (stat.inProgress / stat.total) * 100 : 0;
            const openPct =
              stat.total > 0 ? (stat.open / stat.total) * 100 : 0;
            const overduePct =
              stat.total > 0 ? (stat.overdue / stat.total) * 100 : 0;

            return (
              <button
                key={stat.area}
                type="button"
                onClick={() => onSelectArea(isSelected ? 'ALL' : stat.area)}
                onMouseEnter={() => setHoveredArea(stat.area)}
                onMouseLeave={() => setHoveredArea(null)}
                className={`w-full text-left rounded-lg p-2 -mx-2 transition-colors ${
                  isSelected
                    ? 'bg-blue-50/90 ring-1 ring-[#1B3B6F]/30'
                    : 'hover:bg-blue-50/40'
                } ${isDimmed ? 'opacity-50' : 'opacity-100'}`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-[#1B3B6F]">
                    {stat.area}
                  </span>
                  <span className="font-mono-tabular text-slate-600">
                    {t.charts.itemsCount(stat.total)}
                    {stat.total > 0 && (
                      <span className="text-slate-400">
                        {' '}
                        · {t.charts.closedCount(stat.completed)}
                        {stat.overdue > 0
                          ? ` · ${t.charts.overdueCount(stat.overdue)}`
                          : ''}
                      </span>
                    )}
                  </span>
                </div>
                <div className="h-6 w-full bg-slate-100 rounded-md overflow-hidden flex items-center">
                  {stat.total > 0 ? (
                    <div
                      style={{ width: `${Math.max(widthPercent, 6)}%` }}
                      className="h-full flex transition-all duration-300"
                    >
                      {completedPct > 0 && (
                        <div
                          style={{ width: `${completedPct}%` }}
                          className="h-full bg-emerald-600"
                        />
                      )}
                      {inProgressPct > 0 && (
                        <div
                          style={{ width: `${inProgressPct}%` }}
                          className="h-full bg-blue-600"
                        />
                      )}
                      {openPct > 0 && (
                        <div
                          style={{ width: `${openPct}%` }}
                          className="h-full bg-amber-500"
                        />
                      )}
                      {overduePct > 0 && (
                        <div
                          style={{ width: `${overduePct}%` }}
                          className="h-full bg-red-600"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="px-2 text-[11px] text-slate-400">
                      {t.charts.noDataInPeriod}
                    </div>
                  )}
                </div>
                {hoveredArea === stat.area && stat.total > 0 && (
                  <div className="mt-1 text-[11px] text-slate-500 font-mono-tabular">
                    Completed: {stat.completed} · In Progress: {stat.inProgress}{' '}
                    · Open: {stat.open} · Overdue: {stat.overdue}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 bg-white/95 border border-blue-100 rounded-xl p-5 flex flex-col justify-between shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-[#1B3B6F]">
              {rightView === 'distribution'
                ? t.charts.distributionTitle
                : t.charts.trendTitle(
                    timeMode === 'monthly' ? 'monthly' : 'weekly'
                  )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {rightView === 'distribution'
                ? t.charts.distributionSubtitle
                : t.charts.trendSubtitle}
            </p>
          </div>
          <div className="inline-flex p-0.5 bg-blue-50/80 border border-blue-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setRightView('distribution')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                rightView === 'distribution'
                  ? 'bg-[#1B3B6F] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B3B6F]'
              }`}
            >
              {t.charts.tabDistribution}
            </button>
            <button
              type="button"
              onClick={() => setRightView('trend')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                rightView === 'trend'
                  ? 'bg-[#1B3B6F] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B3B6F]'
              }`}
            >
              {t.charts.tabTrend}
            </button>
          </div>
        </div>

        {rightView === 'distribution' ? (
          <div className="space-y-5 my-auto">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="relative h-32 w-32 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="h-32 w-32 -rotate-90"
                  role="img"
                  aria-label={t.charts.distributionTitle}
                >
                  <circle
                    cx="60"
                    cy="60"
                    r={donutRadius}
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="14"
                  />
                  {totalCount > 0 &&
                    statusMeta.map((seg) => {
                      const count = statusCounts[seg.key] || 0;
                      if (count === 0) return null;
                      const segLength =
                        (count / totalCount) * donutCircumference;
                      const dashArray = `${segLength} ${donutCircumference - segLength}`;
                      const dashOffset = -runningOffset;
                      runningOffset += segLength;
                      return (
                        <circle
                          key={seg.key}
                          cx="60"
                          cy="60"
                          r={donutRadius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="14"
                          strokeDasharray={dashArray}
                          strokeDashoffset={dashOffset}
                        />
                      );
                    })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-bold font-mono-tabular text-[#1B3B6F]">
                    {totalCount}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {t.charts.totalUnit}
                  </span>
                </div>
              </div>

              <div className="w-full space-y-2">
                {ACTION_STATUSES.map((st) => {
                  const count = statusCounts[st] || 0;
                  const pct =
                    totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
                  const barColor =
                    st === 'Completed'
                      ? 'bg-emerald-600'
                      : st === 'In Progress'
                        ? 'bg-blue-600'
                        : st === 'Overdue'
                          ? 'bg-red-600'
                          : 'bg-amber-500';
                  return (
                    <div
                      key={st}
                      className="flex items-center justify-between text-xs gap-2"
                    >
                      <span className="flex items-center gap-2 text-slate-700 font-medium truncate">
                        <span
                          className={`h-2.5 w-2.5 rounded-xs shrink-0 ${barColor}`}
                        />
                        <span className="truncate">{t.statusLabels[st]}</span>
                      </span>
                      <span className="font-mono-tabular text-slate-600 shrink-0">
                        {count}{' '}
                        <span className="text-slate-400">({pct}%)</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-blue-100">
              <div className="text-xs font-semibold text-[#1B3B6F] mb-2.5">
                {t.charts.riskBreakdownTitle}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {[...RISK_LEVELS].reverse().map((level) => {
                  const count = riskCounts[level] || 0;
                  const pct =
                    totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
                  const fillColor =
                    level === 'Critical'
                      ? 'bg-[#B91C1C]'
                      : level === 'High'
                        ? 'bg-orange-500'
                        : level === 'Medium'
                          ? 'bg-amber-400'
                          : 'bg-[#1B3B6F]';
                  return (
                    <div
                      key={level}
                      className="rounded-lg border border-blue-100 bg-blue-50/40 px-3 py-2"
                    >
                      <div className="flex items-center justify-between text-xs gap-1">
                        <span className="font-medium text-slate-700 truncate">
                          {t.riskLabels[level]}
                        </span>
                        <span className="font-mono-tabular font-semibold text-[#1B3B6F] shrink-0">
                          {count}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className={`h-full ${fillColor}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="my-auto">
            {trendData.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">
                {t.charts.noTrendData}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-end justify-between gap-2 h-44 pt-4 pb-2 px-1 border-b border-slate-200">
                  {trendData.map((bucket) => {
                    const maxBucket = Math.max(
                      1,
                      ...trendData.map((b) => b.total)
                    );
                    const totalH = Math.round((bucket.total / maxBucket) * 100);
                    const compPct =
                      bucket.total > 0
                        ? (bucket.completed / bucket.total) * 100
                        : 0;
                    return (
                      <div
                        key={bucket.label}
                        className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end min-w-0"
                      >
                        <span className="text-[11px] font-mono-tabular font-semibold text-slate-700">
                          {bucket.total}
                        </span>
                        <div
                          style={{ height: `${Math.max(totalH, 12)}%` }}
                          className="w-full max-w-10 bg-slate-200 rounded-t-md overflow-hidden flex flex-col justify-end"
                        >
                          <div
                            style={{ height: `${100 - compPct}%` }}
                            className="w-full bg-amber-500"
                          />
                          <div
                            style={{ height: `${compPct}%` }}
                            className="w-full bg-emerald-600"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-2 px-1">
                  {trendData.map((bucket) => (
                    <div
                      key={bucket.label}
                      className="flex-1 text-center text-[10px] font-mono-tabular text-slate-500 truncate"
                    >
                      {bucket.label.replace('2026-', '')}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
                    {t.charts.trendClosedLegend}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" />
                    {t.charts.trendRemainingLegend}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
