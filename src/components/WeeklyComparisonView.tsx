import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Camera,
  CheckCircle2,
  ImageOff,
  Minus,
  Printer,
} from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import {
  SafetyRecord,
  WEEKS_OF_MONTH,
} from '../types/safety';
import { formatDisplayDate, formatMonthYearLabel } from '../utils/dateUtils';
import {
  computeWeeklyComparison,
  KpiComparisonMetric,
  WeekPeriod,
} from '../utils/weeklyComparison';
import {
  EscalationBadge,
  RiskIndicator,
  StatusIndicator,
} from './StatusBadge';

interface WeeklyComparisonViewProps {
  records: SafetyRecord[];
  availableMonths: string[];
  selectedPeriod: WeekPeriod;
  onChangePeriod: (period: WeekPeriod) => void;
  onSelectRecord: (record: SafetyRecord) => void;
  onPrintWeekly: () => void;
  lang: Language;
  t: TranslationDict;
}

export function WeeklyComparisonView({
  records,
  availableMonths,
  selectedPeriod,
  onChangePeriod,
  onSelectRecord,
  onPrintWeekly,
  lang,
  t,
}: WeeklyComparisonViewProps) {
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const monthOptions = useMemo(() => {
    const set = new Set(availableMonths);
    if (selectedPeriod.monthYear) set.add(selectedPeriod.monthYear);
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [availableMonths, selectedPeriod.monthYear]);

  const data = useMemo(
    () => computeWeeklyComparison(records, selectedPeriod),
    [records, selectedPeriod]
  );

  const maxAreaBar = Math.max(
    1,
    ...data.areaComparisons.flatMap((a) => [a.previousCount, a.currentCount])
  );

  const renderDeltaIndicator = (
    metric: KpiComparisonMetric,
    lowerIsBetter: boolean
  ) => {
    if (metric.delta === 0) {
      return (
        <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold font-mono-tabular text-slate-600">
          <Minus className="h-3 w-3 shrink-0" />
          <span>0 (0%)</span>
        </span>
      );
    }

    const isPositiveDelta = metric.delta > 0;
    const isGood = lowerIsBetter ? !isPositiveDelta : isPositiveDelta;
    const Icon = isPositiveDelta ? ArrowUpRight : ArrowDownRight;
    const sign = isPositiveDelta ? '+' : '-';

    return (
      <span
        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold font-mono-tabular ${
          isGood
            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
            : 'border-red-200 bg-red-50 text-[#B91C1C]'
        }`}
      >
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span>
          {sign}
          {Math.abs(metric.delta)} ({sign}
          {Math.abs(metric.percentChange)}%)
        </span>
      </span>
    );
  };

  const kpiCards: {
    key: string;
    title: string;
    subtitle: string;
    metric: KpiComparisonMetric;
    lowerIsBetter: boolean;
    accentText: string;
  }[] = [
    {
      key: 'new',
      title: t.weeklyView.kpiNewTitle,
      subtitle: t.weeklyView.kpiNewSub,
      metric: data.newIssues,
      lowerIsBetter: true,
      accentText: 'text-[#1B3B6F]',
    },
    {
      key: 'completed',
      title: t.weeklyView.kpiCompletedTitle,
      subtitle: t.weeklyView.kpiCompletedSub,
      metric: data.completedIssues,
      lowerIsBetter: false,
      accentText: 'text-emerald-700',
    },
    {
      key: 'unresolved',
      title: t.weeklyView.kpiUnresolvedTitle,
      subtitle: t.weeklyView.kpiUnresolvedSub,
      metric: data.totalUnresolved,
      lowerIsBetter: true,
      accentText: 'text-amber-700',
    },
    {
      key: 'overdue',
      title: t.weeklyView.kpiOverdueTitle,
      subtitle: t.weeklyView.kpiOverdueSub,
      metric: data.overdueIssues,
      lowerIsBetter: true,
      accentText: 'text-[#B91C1C]',
    },
  ];

  const currentPeriodLabel = `${formatMonthYearLabel(data.currentPeriod.monthYear, lang)} · ${t.filter.weekOfMonthOption(data.currentPeriod.weekOfMonth)}`;
  const prevPeriodLabel = `${formatMonthYearLabel(data.previousPeriod.monthYear, lang)} · ${t.filter.weekOfMonthOption(data.previousPeriod.weekOfMonth)}`;

  return (
    <section className="space-y-5">
      {/* Top Bar: Week Selector + Comparison Indicator + Print Briefing Button */}
      <div className="bg-white/95 border border-blue-100 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[#1B3B6F]">
              {t.weeklyView.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.weeklyView.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onPrintWeekly}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#B91C1C] text-xs sm:text-sm font-medium text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Printer className="h-4 w-4 shrink-0" />
            <span>{t.weeklyView.printBtn}</span>
          </button>
        </div>

        <div className="pt-3 border-t border-blue-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {/* Month/Year Selector */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="weekly-month-select"
                className="text-xs font-semibold text-[#1B3B6F] whitespace-nowrap"
              >
                {t.weeklyView.monthLabel}:
              </label>
              <select
                id="weekly-month-select"
                value={selectedPeriod.monthYear}
                onChange={(e) =>
                  onChangePeriod({
                    ...selectedPeriod,
                    monthYear: e.target.value,
                  })
                }
                className="h-9 rounded-lg border border-blue-200 bg-white px-3 text-xs font-medium text-[#1B3B6F] focus:outline-none focus:ring-2 focus:ring-[#1B3B6F]"
              >
                {monthOptions.map((m) => (
                  <option key={m} value={m}>
                    {formatMonthYearLabel(m, lang)}
                  </option>
                ))}
              </select>
            </div>

            {/* Week 1-5 Selector */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#1B3B6F] mr-1 whitespace-nowrap">
                {t.weeklyView.weekLabel}:
              </span>
              <div
                role="group"
                aria-label={t.weeklyView.weekLabel}
                className="inline-flex items-center p-0.5 bg-blue-50/80 border border-blue-100 rounded-lg"
              >
                {WEEKS_OF_MONTH.map((w) => {
                  const active = selectedPeriod.weekOfMonth === w;
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() =>
                        onChangePeriod({
                          ...selectedPeriod,
                          weekOfMonth: w,
                        })
                      }
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1B3B6F] text-white shadow-xs'
                          : 'text-[#1B3B6F]/75 hover:text-[#1B3B6F]'
                      }`}
                    >
                      {t.filter.weekOfMonthOption(w)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Comparing Period Readout */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 bg-blue-50/60 border border-blue-100 rounded-lg px-3 py-2">
            <Calendar className="h-3.5 w-3.5 text-[#1B3B6F] shrink-0" />
            <span className="font-medium text-slate-500">
              {t.weeklyView.comparingLabel}
            </span>
            <span className="font-semibold text-[#1B3B6F]">
              {currentPeriodLabel}
            </span>
            <span className="text-slate-400">vs</span>
            <span className="font-medium text-slate-600">
              {prevPeriodLabel}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Week-over-Week KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => (
          <div
            key={card.key}
            className="bg-white/95 border border-blue-100 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-xs"
          >
            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-600">
                {card.title}
              </div>
              <div className="flex items-baseline justify-between gap-2 pt-1">
                <span
                  className={`text-3xl font-bold font-mono-tabular ${card.accentText}`}
                >
                  {card.metric.current}
                </span>
                {renderDeltaIndicator(card.metric, card.lowerIsBetter)}
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="truncate">{card.subtitle}</span>
              <span className="font-mono-tabular font-medium text-slate-600 shrink-0">
                {t.weeklyView.vsPrevWeek(card.metric.previous)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Grouped Bar Chart: Area Comparison (Previous Week vs Selected Week) */}
      <section className="bg-white/95 border border-blue-100 rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#1B3B6F]">
              {t.weeklyView.chartTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.weeklyView.chartSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-slate-300 border border-slate-400/50" />
              <span>{t.weeklyView.legendPrevWeek}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-[#1B3B6F]" />
              <span className="font-semibold text-[#1B3B6F]">
                {t.weeklyView.legendCurrentWeek}
              </span>
            </span>
          </div>
        </div>

        <div className="pt-2">
          <div className="grid grid-cols-5 gap-3 sm:gap-6 items-end h-56 px-2 sm:px-6 pt-6 pb-3 border-b border-slate-200 bg-slate-50/40 rounded-t-lg">
            {data.areaComparisons.map((item) => {
              const prevH =
                item.previousCount > 0
                  ? Math.max(10, Math.round((item.previousCount / maxAreaBar) * 100))
                  : 0;
              const currH =
                item.currentCount > 0
                  ? Math.max(10, Math.round((item.currentCount / maxAreaBar) * 100))
                  : 0;

              return (
                <div
                  key={item.area}
                  className="h-full flex flex-col justify-end items-center gap-1.5"
                >
                  <div className="w-full flex-1 flex items-end justify-center gap-1.5 sm:gap-2.5">
                    {/* Previous Week Bar */}
                    <div className="flex flex-col items-center justify-end h-full w-6 sm:w-9">
                      <span className="text-[11px] font-mono-tabular font-semibold text-slate-500 mb-1">
                        {item.previousCount}
                      </span>
                      <div
                        style={{
                          height: prevH > 0 ? `${prevH}%` : '4px',
                        }}
                        className={`w-full rounded-t-md transition-all duration-300 ${
                          prevH > 0
                            ? 'bg-slate-300 border border-slate-400/40'
                            : 'bg-slate-200/70'
                        }`}
                        title={`${item.area} (${t.weeklyView.previousWeekBadge}): ${item.previousCount}`}
                      />
                    </div>

                    {/* Current Selected Week Bar */}
                    <div className="flex flex-col items-center justify-end h-full w-6 sm:w-9">
                      <span className="text-[11px] font-mono-tabular font-bold text-[#1B3B6F] mb-1">
                        {item.currentCount}
                      </span>
                      <div
                        style={{
                          height: currH > 0 ? `${currH}%` : '4px',
                        }}
                        className={`w-full rounded-t-md transition-all duration-300 ${
                          currH > 0 ? 'bg-[#1B3B6F]' : 'bg-blue-100'
                        }`}
                        title={`${item.area} (${t.weeklyView.currentWeekBadge}): ${item.currentCount}`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-5 gap-3 sm:gap-6 px-2 sm:px-6 pt-2.5">
            {data.areaComparisons.map((item) => (
              <div
                key={item.area}
                className="flex flex-col items-center text-center gap-0.5"
              >
                <span className="text-xs font-bold text-[#1B3B6F] truncate max-w-full">
                  {item.area}
                </span>
                <span
                  className={`text-[11px] font-mono-tabular font-semibold ${
                    item.delta < 0
                      ? 'text-emerald-700'
                      : item.delta > 0
                        ? 'text-[#B91C1C]'
                        : 'text-slate-400'
                  }`}
                >
                  {item.delta > 0
                    ? `↑ +${item.delta}`
                    : item.delta < 0
                      ? `↓ ${item.delta}`
                      : '= 0'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section A: New Issues This Week */}
      <section className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 border-b border-blue-100 bg-blue-50/60 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#1B3B6F]">
              {t.weeklyView.secATitle(data.newIssuesList.length)}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.weeklyView.secASubtitle}
            </p>
          </div>
          <span className="text-xs font-mono-tabular font-semibold text-[#1B3B6F]">
            {currentPeriodLabel}
          </span>
        </div>

        {data.newIssuesList.length === 0 ? (
          <div className="p-8 text-center text-xs sm:text-sm text-slate-500">
            {t.weeklyView.secAEmpty}
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-blue-100 bg-blue-50/40 text-xs font-semibold text-[#1B3B6F]">
                    <th className="py-2.5 pl-5 pr-3 whitespace-nowrap">
                      {t.table.colId}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.weeklyView.colPhoto}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colArea}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colRisk}
                    </th>
                    <th className="py-2.5 px-3 min-w-[240px]">
                      {t.table.colDetail}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colAssignee}
                    </th>
                    <th className="py-2.5 pl-3 pr-5 whitespace-nowrap">
                      {t.table.colStatus}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                  {data.newIssuesList.map((r) => {
                    const hasPhoto =
                      Boolean(r.beforeImageUrl) && !brokenThumbs[`a-${r.id}`];
                    return (
                      <tr
                        key={r.id}
                        onClick={() => onSelectRecord(r)}
                        className="hover:bg-blue-50/40 cursor-pointer transition-colors"
                      >
                        <td className="py-3 pl-5 pr-3 align-top whitespace-nowrap">
                          <div className="font-mono-tabular font-semibold text-[#1B3B6F]">
                            {r.id}
                          </div>
                          <div className="text-[11px] font-mono-tabular text-slate-400 mt-0.5">
                            {formatDisplayDate(r.inspectionDate, lang)}
                          </div>
                        </td>
                        <td className="py-3 px-3 align-top whitespace-nowrap">
                          <div className="h-12 w-18 rounded-md border border-slate-200 bg-slate-100 overflow-hidden flex items-center justify-center">
                            {hasPhoto ? (
                              <img
                                src={r.beforeImageUrl}
                                alt={`Before ${r.id}`}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setBrokenThumbs((prev) => ({
                                    ...prev,
                                    [`a-${r.id}`]: true,
                                  }))
                                }
                                className="h-full w-full object-cover"
                              />
                            ) : brokenThumbs[`a-${r.id}`] ? (
                              <ImageOff className="h-4 w-4 text-slate-400" />
                            ) : (
                              <Camera className="h-4 w-4 text-slate-400" />
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-3 align-top whitespace-nowrap font-medium text-slate-800">
                          {r.area}
                        </td>
                        <td className="py-3 px-3 align-top whitespace-nowrap">
                          <RiskIndicator level={r.riskLevel} t={t} />
                        </td>
                        <td className="py-3 px-3 align-top max-w-md">
                          <div className="text-slate-900 font-medium line-clamp-2">
                            {r.unsafeConditionDetail}
                          </div>
                          {r.correctiveActionDetail && (
                            <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                              {t.table.actionLabel} {r.correctiveActionDetail}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 align-top whitespace-nowrap">
                          <div className="text-slate-700 max-w-[160px] truncate">
                            {r.assignee || '—'}
                          </div>
                          <div className="text-[11px] font-mono-tabular text-slate-400 mt-0.5">
                            {t.table.mobileDue}{' '}
                            {formatDisplayDate(r.dueDate, lang)}
                          </div>
                        </td>
                        <td className="py-3 pl-3 pr-5 align-top whitespace-nowrap">
                          <StatusIndicator status={r.status} t={t} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="md:hidden divide-y divide-slate-100">
              {data.newIssuesList.map((r) => {
                const hasPhoto =
                  Boolean(r.beforeImageUrl) && !brokenThumbs[`am-${r.id}`];
                return (
                  <div
                    key={r.id}
                    onClick={() => onSelectRecord(r)}
                    className="p-4 space-y-2.5 hover:bg-blue-50/40 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono-tabular font-bold text-[#1B3B6F]">
                          {r.id}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="font-semibold text-slate-700">
                          {r.area}
                        </span>
                      </div>
                      <StatusIndicator status={r.status} t={t} />
                    </div>
                    <div className="flex gap-3">
                      <div className="h-14 w-20 rounded-md border border-slate-200 bg-slate-100 overflow-hidden flex items-center justify-center shrink-0">
                        {hasPhoto ? (
                          <img
                            src={r.beforeImageUrl}
                            alt={`Before ${r.id}`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenThumbs((prev) => ({
                                ...prev,
                                [`am-${r.id}`]: true,
                              }))
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Camera className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                      <p className="text-xs font-medium text-slate-900 leading-snug line-clamp-3">
                        {r.unsafeConditionDetail}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                      <RiskIndicator level={r.riskLevel} t={t} />
                      <span>·</span>
                      <span>{r.assignee || '—'}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Section B: All Unresolved Issues (Overdue + Critical/High first) */}
      <section className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 border-b border-blue-100 bg-red-50/40 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#B91C1C]">
              {t.weeklyView.secBTitle(data.unresolvedIssuesList.length)}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {t.weeklyView.secBSubtitle}
            </p>
          </div>
        </div>

        {data.unresolvedIssuesList.length === 0 ? (
          <div className="p-8 text-center space-y-1.5 text-slate-600">
            <CheckCircle2 className="h-7 w-7 text-emerald-600 mx-auto" />
            <div className="text-sm font-medium">{t.weeklyView.secBEmpty}</div>
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-blue-100 bg-blue-50/40 text-xs font-semibold text-[#1B3B6F]">
                    <th className="py-2.5 pl-5 pr-3 whitespace-nowrap">
                      {t.table.colId}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colArea}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colRisk}
                    </th>
                    <th className="py-2.5 px-3 min-w-[260px]">
                      {t.table.colDetail}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colAssignee}
                    </th>
                    <th className="py-2.5 px-3 whitespace-nowrap">
                      {t.table.colDueDate}
                    </th>
                    <th className="py-2.5 pl-3 pr-5 whitespace-nowrap">
                      {t.table.colStatus}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                  {data.unresolvedIssuesList.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => onSelectRecord(r)}
                      className={`hover:bg-blue-50/40 cursor-pointer transition-colors ${
                        r.status === 'Overdue' ? 'bg-red-50/20' : ''
                      }`}
                    >
                      <td className="py-3 pl-5 pr-3 align-top whitespace-nowrap">
                        <div className="font-mono-tabular font-semibold text-[#1B3B6F]">
                          {r.id}
                        </div>
                        <div className="text-[11px] font-mono-tabular text-slate-400 mt-0.5">
                          {formatDisplayDate(r.inspectionDate, lang)}
                        </div>
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap font-medium text-slate-800">
                        {r.area}
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap">
                        <RiskIndicator level={r.riskLevel} t={t} />
                      </td>
                      <td className="py-3 px-3 align-top max-w-md">
                        <div className="text-slate-900 font-medium line-clamp-2">
                          {r.unsafeConditionDetail}
                        </div>
                        {r.correctiveActionDetail && (
                          <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                            {t.table.actionLabel} {r.correctiveActionDetail}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap text-slate-700 max-w-[160px] truncate">
                        {r.assignee || '—'}
                      </td>
                      <td
                        className={`py-3 px-3 align-top whitespace-nowrap font-mono-tabular ${
                          r.status === 'Overdue'
                            ? 'font-bold text-[#B91C1C]'
                            : 'text-slate-700'
                        }`}
                      >
                        {formatDisplayDate(r.dueDate, lang)}
                      </td>
                      <td className="py-3 pl-3 pr-5 align-top">
                        <div className="flex flex-col items-start gap-1">
                          <StatusIndicator status={r.status} t={t} />
                          <EscalationBadge
                            dueDate={r.dueDate}
                            status={r.status}
                            t={t}
                            compact
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden divide-y divide-slate-100">
              {data.unresolvedIssuesList.map((r) => (
                <div
                  key={r.id}
                  onClick={() => onSelectRecord(r)}
                  className={`p-4 space-y-2 hover:bg-blue-50/40 cursor-pointer ${
                    r.status === 'Overdue' ? 'bg-red-50/20' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono-tabular font-bold text-[#1B3B6F]">
                        {r.id}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="font-semibold text-slate-700">
                        {r.area}
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <StatusIndicator status={r.status} t={t} />
                      <EscalationBadge
                        dueDate={r.dueDate}
                        status={r.status}
                        t={t}
                        compact
                      />
                    </div>
                  </div>
                  <p className="text-xs font-medium text-slate-900 leading-snug">
                    {r.unsafeConditionDetail}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    <RiskIndicator level={r.riskLevel} t={t} />
                    <span>·</span>
                    <span>{r.assignee || '—'}</span>
                    <span>·</span>
                    <span
                      className={`font-mono-tabular ${
                        r.status === 'Overdue'
                          ? 'font-bold text-[#B91C1C]'
                          : ''
                      }`}
                    >
                      {t.table.mobileDue} {formatDisplayDate(r.dueDate, lang)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </section>
  );
}
