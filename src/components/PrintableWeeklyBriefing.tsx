import { useMemo } from 'react';
import { Language, TranslationDict } from '../i18n/translations';
import { SafetyRecord } from '../types/safety';
import { formatDisplayDate, formatMonthYearLabel } from '../utils/dateUtils';
import { getEscalationTier, getOverdueDays } from '../utils/slaUtils';
import { computeWeeklyComparison, WeekPeriod } from '../utils/weeklyComparison';

interface PrintableWeeklyBriefingProps {
  records: SafetyRecord[];
  selectedPeriod: WeekPeriod;
  lang: Language;
  t: TranslationDict;
}

const COMPANY_LOGO_SRC = '/assets/aistudio/______1_9987d73f.jpg';
const COMPANY_NAME_ZH = '邦弗特新材料（泰国）有限公司';
const COMPANY_NAME_EN = 'Banfert New Material (Thailand) Co.,Ltd.';

export function PrintableWeeklyBriefing({
  records,
  selectedPeriod,
  lang,
  t,
}: PrintableWeeklyBriefingProps) {
  const data = useMemo(
    () => computeWeeklyComparison(records, selectedPeriod),
    [records, selectedPeriod]
  );

  const localeStr = lang === 'ch' ? 'zh-CN' : lang === 'mm' ? 'my-MM' : 'th-TH';
  const generatedTime = new Date().toLocaleString(localeStr);

  const currentLabel = `${formatMonthYearLabel(data.currentPeriod.monthYear, lang)} · ${t.filter.weekOfMonthOption(data.currentPeriod.weekOfMonth)}`;
  const prevLabel = `${formatMonthYearLabel(data.previousPeriod.monthYear, lang)} · ${t.filter.weekOfMonthOption(data.previousPeriod.weekOfMonth)}`;

  const maxArea = Math.max(
    1,
    ...data.areaComparisons.flatMap((a) => [a.previousCount, a.currentCount])
  );

  const formatDelta = (delta: number, pct: number) => {
    if (delta === 0) return '0 (0%)';
    const sign = delta > 0 ? '+' : '-';
    return `${sign}${Math.abs(delta)} (${sign}${Math.abs(pct)}%)`;
  };

  return (
    <section
      aria-label={t.weeklyView.printReportTitle}
      className="hidden print:block bg-white text-slate-900 w-full text-[10.5px] leading-snug"
    >
      {/* Header */}
      <div className="border-t-4 border-t-[#B91C1C] border-b-2 border-b-[#1B3B6F] pt-2 pb-2.5 mb-3 flex items-start justify-between gap-4 print-avoid-break">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <img
              src={COMPANY_LOGO_SRC}
              alt={COMPANY_NAME_EN}
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain shrink-0"
            />
            <div className="text-[10px]">
              <span className="font-bold text-[#1B3B6F]">
                {COMPANY_NAME_ZH}
              </span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="font-medium text-slate-700">
                {COMPANY_NAME_EN}
              </span>
            </div>
          </div>
          <h1 className="text-sm font-bold text-[#1B3B6F]">
            {t.weeklyView.printReportTitle}
          </h1>
          <div className="text-[10px] text-slate-700">
            <strong>{t.weeklyView.comparingLabel}</strong>{' '}
            <span className="font-bold text-[#1B3B6F]">{currentLabel}</span>{' '}
            <span className="text-slate-400">vs</span>{' '}
            <span>{prevLabel}</span>
          </div>
        </div>

        <div className="text-right text-[10px] text-slate-600 shrink-0">
          <div>
            <strong>{t.weeklyView.printGeneratedAt}</strong>{' '}
            <span className="font-mono-tabular">{generatedTime}</span>
          </div>
        </div>
      </div>

      {/* 4 WoW KPI Strip */}
      <div className="grid grid-cols-4 gap-2.5 mb-3 print-avoid-break">
        <div className="border border-slate-300 rounded p-2">
          <div className="text-[9.5px] text-slate-600 font-semibold">
            {t.weeklyView.kpiNewTitle}
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-base font-bold font-mono-tabular text-[#1B3B6F]">
              {data.newIssues.current}
            </span>
            <span
              className={`text-[9.5px] font-mono-tabular font-semibold ${
                data.newIssues.delta < 0
                  ? 'text-emerald-700'
                  : data.newIssues.delta > 0
                    ? 'text-[#B91C1C]'
                    : 'text-slate-600'
              }`}
            >
              {formatDelta(data.newIssues.delta, data.newIssues.percentChange)}
            </span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono-tabular mt-0.5">
            {t.weeklyView.vsPrevWeek(data.newIssues.previous)}
          </div>
        </div>

        <div className="border border-slate-300 rounded p-2">
          <div className="text-[9.5px] text-slate-600 font-semibold">
            {t.weeklyView.kpiCompletedTitle}
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-base font-bold font-mono-tabular text-emerald-700">
              {data.completedIssues.current}
            </span>
            <span
              className={`text-[9.5px] font-mono-tabular font-semibold ${
                data.completedIssues.delta > 0
                  ? 'text-emerald-700'
                  : data.completedIssues.delta < 0
                    ? 'text-[#B91C1C]'
                    : 'text-slate-600'
              }`}
            >
              {formatDelta(
                data.completedIssues.delta,
                data.completedIssues.percentChange
              )}
            </span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono-tabular mt-0.5">
            {t.weeklyView.vsPrevWeek(data.completedIssues.previous)}
          </div>
        </div>

        <div className="border border-slate-300 rounded p-2">
          <div className="text-[9.5px] text-slate-600 font-semibold">
            {t.weeklyView.kpiUnresolvedTitle}
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-base font-bold font-mono-tabular text-amber-700">
              {data.totalUnresolved.current}
            </span>
            <span
              className={`text-[9.5px] font-mono-tabular font-semibold ${
                data.totalUnresolved.delta < 0
                  ? 'text-emerald-700'
                  : data.totalUnresolved.delta > 0
                    ? 'text-[#B91C1C]'
                    : 'text-slate-600'
              }`}
            >
              {formatDelta(
                data.totalUnresolved.delta,
                data.totalUnresolved.percentChange
              )}
            </span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono-tabular mt-0.5">
            {t.weeklyView.vsPrevWeek(data.totalUnresolved.previous)}
          </div>
        </div>

        <div className="border border-red-300 bg-red-50/30 rounded p-2">
          <div className="text-[9.5px] text-[#B91C1C] font-semibold">
            {t.weeklyView.kpiOverdueTitle}
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-base font-bold font-mono-tabular text-[#B91C1C]">
              {data.overdueIssues.current}
            </span>
            <span
              className={`text-[9.5px] font-mono-tabular font-semibold ${
                data.overdueIssues.delta < 0
                  ? 'text-emerald-700'
                  : data.overdueIssues.delta > 0
                    ? 'text-[#B91C1C]'
                    : 'text-slate-600'
              }`}
            >
              {formatDelta(
                data.overdueIssues.delta,
                data.overdueIssues.percentChange
              )}
            </span>
          </div>
          <div className="text-[9px] text-slate-500 font-mono-tabular mt-0.5">
            {t.weeklyView.vsPrevWeek(data.overdueIssues.previous)}
          </div>
        </div>
      </div>

      {/* Area Comparison Chart Table */}
      <div className="mb-3 border border-slate-300 rounded p-2.5 print-avoid-break">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold text-[#1B3B6F]">
            {t.weeklyView.chartTitle}
          </h2>
          <div className="flex items-center gap-3 text-[9px] text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 bg-slate-300 border border-slate-400" />
              {t.weeklyView.legendPrevWeek}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 bg-[#1B3B6F]" />
              {t.weeklyView.legendCurrentWeek}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {data.areaComparisons.map((item) => {
            const prevW =
              item.previousCount > 0
                ? Math.max(8, Math.round((item.previousCount / maxArea) * 100))
                : 0;
            const currW =
              item.currentCount > 0
                ? Math.max(8, Math.round((item.currentCount / maxArea) * 100))
                : 0;
            return (
              <div
                key={item.area}
                className="border border-slate-200 rounded p-2 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-[#1B3B6F]">{item.area}</span>
                  <span
                    className={`font-mono-tabular font-bold ${
                      item.delta < 0
                        ? 'text-emerald-700'
                        : item.delta > 0
                          ? 'text-[#B91C1C]'
                          : 'text-slate-500'
                    }`}
                  >
                    {item.delta > 0
                      ? `+${item.delta}`
                      : item.delta < 0
                        ? `${item.delta}`
                        : '0'}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-xs overflow-hidden">
                      <div
                        style={{ width: `${prevW}%` }}
                        className="h-full bg-slate-400"
                      />
                    </div>
                    <span className="font-mono-tabular text-[9px] text-slate-600 w-4 text-right">
                      {item.previousCount}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-xs overflow-hidden">
                      <div
                        style={{ width: `${currW}%` }}
                        className="h-full bg-[#1B3B6F]"
                      />
                    </div>
                    <span className="font-mono-tabular text-[9px] font-bold text-[#1B3B6F] w-4 text-right">
                      {item.currentCount}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section A Table */}
      <div className="mb-3">
        <h2 className="text-xs font-bold text-[#1B3B6F] mb-1">
          {t.weeklyView.secATitle(data.newIssuesList.length)}
        </h2>
        {data.newIssuesList.length === 0 ? (
          <div className="border border-slate-300 rounded p-3 text-center text-[10px] text-slate-500">
            {t.weeklyView.secAEmpty}
          </div>
        ) : (
          <table className="print-table border border-slate-300 text-[9.5px]">
            <thead>
              <tr className="bg-[#1B3B6F] text-white">
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colId}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.weeklyView.colPhoto}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colArea} / {t.table.colRisk}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colDetail}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colAssignee} / {t.table.colStatus}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.newIssuesList.map((r) => (
                <tr key={r.id}>
                  <td className="py-1.5 px-2 border border-slate-300 font-mono-tabular align-top whitespace-nowrap">
                    <div className="font-bold text-[#1B3B6F]">{r.id}</div>
                    <div className="text-[8.5px] text-slate-500">
                      {formatDisplayDate(r.inspectionDate, lang)}
                    </div>
                  </td>
                  <td className="py-1.5 px-2 border border-slate-300 align-top">
                    {r.beforeImageUrl ? (
                      <img
                        src={r.beforeImageUrl}
                        alt={`Before ${r.id}`}
                        referrerPolicy="no-referrer"
                        className="h-10 w-14 object-cover rounded border border-slate-200"
                      />
                    ) : (
                      <span className="text-[8.5px] text-slate-400">
                        {t.weeklyView.noPhoto}
                      </span>
                    )}
                  </td>
                  <td className="py-1.5 px-2 border border-slate-300 align-top whitespace-nowrap">
                    <div className="font-semibold">{r.area}</div>
                    <div className="text-[8.5px] text-slate-700">
                      {t.riskLabels[r.riskLevel]}
                    </div>
                  </td>
                  <td className="py-1.5 px-2 border border-slate-300 align-top">
                    <div className="font-medium text-slate-900">
                      {r.unsafeConditionDetail}
                    </div>
                    {r.correctiveActionDetail && (
                      <div className="text-[8.5px] text-slate-600 mt-0.5">
                        {t.table.actionLabel} {r.correctiveActionDetail}
                      </div>
                    )}
                  </td>
                  <td className="py-1.5 px-2 border border-slate-300 align-top whitespace-nowrap">
                    <div>{r.assignee || '—'}</div>
                    <div className="text-[8.5px] font-semibold text-[#1B3B6F] mt-0.5">
                      {t.statusLabels[r.status]}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Section B Table */}
      <div className="mb-3">
        <h2 className="text-xs font-bold text-[#B91C1C] mb-1">
          {t.weeklyView.secBTitle(data.unresolvedIssuesList.length)}
        </h2>
        {data.unresolvedIssuesList.length === 0 ? (
          <div className="border border-slate-300 rounded p-3 text-center text-[10px] text-slate-500">
            {t.weeklyView.secBEmpty}
          </div>
        ) : (
          <table className="print-table border border-slate-300 text-[9.5px]">
            <thead>
              <tr className="bg-[#B91C1C] text-white">
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colId}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colArea} / {t.table.colRisk}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colDetail}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colAssignee} / {t.table.colDueDate}
                </th>
                <th className="py-1.5 px-2 text-left border border-slate-300">
                  {t.table.colStatus} / SLA
                </th>
              </tr>
            </thead>
            <tbody>
              {data.unresolvedIssuesList.map((r) => {
                const overdueDays = getOverdueDays(r.dueDate, r.status);
                const tier = getEscalationTier(overdueDays);
                const slaNotice =
                  r.status === 'Overdue'
                    ? tier === 2
                      ? t.sla.escalationTier2(overdueDays)
                      : tier === 1
                        ? t.sla.escalationTier1(overdueDays)
                        : t.sla.escalationOverdueGeneric
                    : '';

                return (
                  <tr
                    key={r.id}
                    className={r.status === 'Overdue' ? 'bg-red-50/40' : ''}
                  >
                    <td className="py-1.5 px-2 border border-slate-300 font-mono-tabular align-top whitespace-nowrap">
                      <div className="font-bold text-[#1B3B6F]">{r.id}</div>
                      <div className="text-[8.5px] text-slate-500">
                        {formatDisplayDate(r.inspectionDate, lang)}
                      </div>
                    </td>
                    <td className="py-1.5 px-2 border border-slate-300 align-top whitespace-nowrap">
                      <div className="font-semibold">{r.area}</div>
                      <div className="text-[8.5px] font-semibold">
                        {t.riskLabels[r.riskLevel]}
                      </div>
                    </td>
                    <td className="py-1.5 px-2 border border-slate-300 align-top">
                      <div className="font-medium text-slate-900">
                        {r.unsafeConditionDetail}
                      </div>
                      {r.correctiveActionDetail && (
                        <div className="text-[8.5px] text-slate-600 mt-0.5">
                          {t.table.actionLabel} {r.correctiveActionDetail}
                        </div>
                      )}
                    </td>
                    <td className="py-1.5 px-2 border border-slate-300 align-top whitespace-nowrap">
                      <div>{r.assignee || '—'}</div>
                      <div
                        className={`text-[8.5px] font-mono-tabular mt-0.5 ${
                          r.status === 'Overdue'
                            ? 'font-bold text-[#B91C1C]'
                            : 'text-slate-600'
                        }`}
                      >
                        {formatDisplayDate(r.dueDate, lang)}
                      </div>
                    </td>
                    <td className="py-1.5 px-2 border border-slate-300 align-top">
                      <div className="font-semibold">
                        {t.statusLabels[r.status]}
                      </div>
                      {slaNotice && (
                        <div className="text-[8.5px] font-bold text-[#B91C1C] mt-0.5">
                          {slaNotice}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer Sign-off */}
      <div className="pt-2.5 border-t border-slate-300 flex items-center justify-between text-[9.5px] text-slate-600 print-avoid-break">
        <span className="font-semibold text-[#1B3B6F]">
          {t.policy.footerSignLabel}
        </span>
        <span className="font-mono-tabular">
          {t.weeklyView.printMeetingSignOff}
        </span>
      </div>
    </section>
  );
}
