import { useMemo } from 'react';
import { Language, TranslationDict } from '../i18n/translations';
import { PrintFilterConfig, SafetyRecord } from '../types/safety';
import { computeAreaRankings } from '../utils/areaRanking';
import { formatDisplayDate, formatMonthYearLabel } from '../utils/dateUtils';
import { getGradeBadgeStyle } from './AreaRankingTable';
import { filterRecordsForPrint } from './PrintReportModal';

interface PrintableReportProps {
  records: SafetyRecord[];
  config: PrintFilterConfig;
  lang: Language;
  t: TranslationDict;
}

export function PrintableReport({
  records,
  config,
  lang,
  t,
}: PrintableReportProps) {
  const reportRows = useMemo(
    () => filterRecordsForPrint(records, config),
    [records, config]
  );

  const summary = useMemo(() => {
    const total = reportRows.length;
    const completed = reportRows.filter((r) => r.status === 'Completed').length;
    const pending = total - completed;
    const closureRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, closureRate };
  }, [reportRows]);

  const areaRankings = useMemo(
    () => computeAreaRankings(reportRows),
    [reportRows]
  );

  const periodDescription = useMemo(() => {
    if (config.timeMode === 'all') return t.printModal.timeAll;
    const monthPart =
      config.selectedMonth === 'ALL'
        ? t.filter.allMonths
        : formatMonthYearLabel(config.selectedMonth, lang);
    if (config.timeMode === 'monthly') return monthPart;
    const weekPart =
      config.selectedWeekOfMonth === 'ALL'
        ? t.filter.allWeeks
        : t.filter.weekOfMonthOption(config.selectedWeekOfMonth);
    return `${monthPart} · ${weekPart}`;
  }, [config, lang, t]);

  const statusDescription =
    config.statusScope === 'UNRESOLVED'
      ? t.printModal.statusUnresolved
      : config.statusScope === 'COMPLETED'
        ? t.printModal.statusCompleted
        : t.printModal.statusAll;

  const areaDescription =
    config.area === 'ALL' ? t.filter.allAreas : config.area;

  const localeStr = lang === 'ch' ? 'zh-CN' : lang === 'mm' ? 'my-MM' : 'th-TH';

  const statusBadgeStyle = (status: SafetyRecord['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'Overdue':
        return 'bg-red-50 text-red-800 border-red-300';
      case 'In Progress':
        return 'bg-blue-50 text-blue-800 border-blue-300';
      default:
        return 'bg-amber-50 text-amber-800 border-amber-300';
    }
  };

  return (
    <section
      aria-label={t.printReport.reportTitle}
      className="hidden print:block bg-white text-slate-900 w-full text-[11px] leading-snug"
    >
      {/* Header Banner */}
      <div className="border-t-4 border-t-[#B91C1C] border-b-2 border-b-[#1B3B6F] pt-2 pb-3 mb-3 flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/______1_9987d73f.jpg"
              alt="Banfert New Material (Thailand) Co.,Ltd."
              className="h-7 w-auto object-contain shrink-0"
            />
            <div className="text-[11px] leading-tight">
              <div className="font-bold text-[#1B3B6F]">
                邦弗特新材料（泰国）有限公司
              </div>
              <div className="font-medium text-slate-700">
                Banfert New Material (Thailand) Co.,Ltd.
              </div>
            </div>
          </div>
          <h1 className="text-base font-bold text-[#1B3B6F] pt-0.5">
            {t.printReport.reportTitle}
          </h1>
          <p className="text-[11px] text-slate-600">
            {t.printReport.reportSubtitle}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[10px] text-slate-700">
            <span>
              <strong>{t.printReport.criteriaPeriodLabel}</strong>{' '}
              {periodDescription}
            </span>
            <span>
              <strong>{t.printReport.criteriaStatusLabel}</strong>{' '}
              {statusDescription}
            </span>
            <span>
              <strong>{t.printReport.criteriaAreaLabel}</strong>{' '}
              {areaDescription}
            </span>
          </div>
        </div>

        <div className="text-right text-[10px] text-slate-600 shrink-0 space-y-0.5">
          <div>
            <strong>{t.printReport.generatedAtLabel}</strong>{' '}
            <span className="font-mono-tabular">
              {new Date().toLocaleString(localeStr)}
            </span>
          </div>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-4 gap-2.5 mb-3 print-avoid-break">
        <div className="border border-blue-200 rounded px-3 py-2 bg-blue-50/40">
          <div className="text-[10px] text-slate-600">
            {t.printReport.summaryTotal}
          </div>
          <div className="text-base font-bold text-[#1B3B6F] font-mono-tabular">
            {summary.total}
          </div>
        </div>
        <div className="border border-emerald-300 rounded px-3 py-2 bg-emerald-50/70">
          <div className="text-[10px] text-emerald-800">
            {t.printReport.summaryCompleted}
          </div>
          <div className="text-base font-bold text-emerald-900 font-mono-tabular">
            {summary.completed}
          </div>
        </div>
        <div className="border border-red-200 rounded px-3 py-2 bg-red-50/60">
          <div className="text-[10px] text-[#B91C1C]">
            {t.printReport.summaryPending}
          </div>
          <div className="text-base font-bold text-[#B91C1C] font-mono-tabular">
            {summary.pending}
          </div>
        </div>
        <div className="border border-blue-200 rounded px-3 py-2 bg-blue-50/40">
          <div className="text-[10px] text-slate-600">
            {t.printReport.summaryClosureRate}
          </div>
          <div className="text-base font-bold text-[#1B3B6F] font-mono-tabular">
            {summary.closureRate}%
          </div>
        </div>
      </div>

      {/* Area Ranking & Grading Summary Table */}
      <div className="mb-3 print-avoid-break">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="text-[11px] font-bold text-[#1B3B6F]">
            {t.areaRanking.title}
          </div>
          <div className="text-[9px] text-slate-600">
            {t.areaRanking.legendTitle} {t.areaRanking.gradeCriteria.A} ·{' '}
            {t.areaRanking.gradeCriteria.B} · {t.areaRanking.gradeCriteria.C} ·{' '}
            {t.areaRanking.gradeCriteria.D}
          </div>
        </div>
        <table className="print-table border border-slate-300 text-[10px]">
          <thead>
            <tr className="bg-[#1B3B6F] text-white">
              <th className="border border-slate-300 px-2 py-1 text-center w-[7%]">
                {t.areaRanking.colRank}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-left w-[15%]">
                {t.areaRanking.colArea}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-right w-[10%]">
                {t.areaRanking.colTotal}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-left w-[18%]">
                {t.areaRanking.colCompletedPending}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-left w-[30%]">
                {t.areaRanking.colProgress}
              </th>
              <th className="border border-slate-300 px-2 py-1 text-center w-[20%]">
                {t.areaRanking.colGrade}
              </th>
            </tr>
          </thead>
          <tbody>
            {areaRankings.map((row) => {
              const completedPct =
                row.total > 0 ? (row.completed / row.total) * 100 : 0;
              const openInProgPct =
                row.total > 0 ? (row.inProgressOrOpen / row.total) * 100 : 0;
              const overduePct =
                row.total > 0 ? (row.overdue / row.total) * 100 : 0;

              return (
                <tr key={row.area}>
                  <td className="border border-slate-300 px-2 py-1 text-center font-mono-tabular font-bold text-[#1B3B6F]">
                    #{row.rank}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 font-semibold text-slate-900">
                    {row.area}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-right font-mono-tabular font-bold text-[#1B3B6F]">
                    {row.total}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 font-mono-tabular">
                    {row.total > 0 ? (
                      <span>
                        <strong className="text-emerald-700">
                          {row.completed}
                        </strong>
                        {' / '}
                        <strong className="text-[#B91C1C]">{row.pending}</strong>
                        {row.overdue > 0 && (
                          <span className="text-[9px] text-[#B91C1C]">
                            {' '}
                            ({t.areaRanking.overdueShort(row.overdue)})
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="text-slate-400">
                        {t.areaRanking.noFindings}
                      </span>
                    )}
                  </td>
                  <td className="border border-slate-300 px-2 py-1">
                    {row.total > 0 && row.closureRate !== null ? (
                      <div className="flex items-center gap-2">
                        <div className="h-2.5 flex-1 bg-slate-200 rounded-full overflow-hidden flex">
                          {completedPct > 0 && (
                            <div
                              style={{ width: `${completedPct}%` }}
                              className="h-full bg-emerald-600"
                            />
                          )}
                          {openInProgPct > 0 && (
                            <div
                              style={{ width: `${openInProgPct}%` }}
                              className="h-full bg-amber-400"
                            />
                          )}
                          {overduePct > 0 && (
                            <div
                              style={{ width: `${overduePct}%` }}
                              className="h-full bg-red-600"
                            />
                          )}
                        </div>
                        <span className="w-11 text-right font-mono-tabular font-bold text-[#1B3B6F] shrink-0">
                          {row.closureRate.toFixed(1)}%
                        </span>
                      </div>
                    ) : (
                      <span className="text-slate-400 font-mono-tabular">—</span>
                    )}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-center">
                    {row.grade === 'N/A' ? (
                      <span className="font-mono-tabular text-slate-400">-</span>
                    ) : (
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[9px] font-semibold whitespace-nowrap ${getGradeBadgeStyle(
                          row.grade
                        )}`}
                      >
                        {t.areaRanking.grades[row.grade]}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Inspection Data Table with Before / After Thumbnails */}
      {reportRows.length === 0 ? (
        <div className="border border-slate-300 rounded py-8 text-center text-slate-500">
          {t.printReport.emptyRows}
        </div>
      ) : (
        <table className="print-table border border-slate-300 text-[10px]">
          <thead>
            <tr className="bg-[#1B3B6F] text-white">
              <th className="border border-slate-300 px-2 py-1.5 text-left w-[12%]">
                {t.printReport.colIdDate}
              </th>
              <th className="border border-slate-300 px-2 py-1.5 text-left w-[12%]">
                {t.printReport.colAreaRisk}
              </th>
              <th className="border border-slate-300 px-2 py-1.5 text-left w-[36%]">
                {t.printReport.colConditionAction}
              </th>
              <th className="border border-slate-300 px-2 py-1.5 text-left w-[16%]">
                {t.printReport.colOwnerStatus}
              </th>
              <th className="border border-slate-300 px-2 py-1.5 text-center w-[24%]">
                {t.printReport.colBeforeAfter}
              </th>
            </tr>
          </thead>
          <tbody>
            {reportRows.map((record) => (
              <tr key={record.id} className="align-top">
                <td className="border border-slate-300 px-2 py-1.5">
                  <div className="font-mono-tabular font-bold text-slate-900">
                    {record.id}
                  </div>
                  <div className="text-slate-600 font-mono-tabular mt-0.5">
                    {formatDisplayDate(record.inspectionDate, lang)}
                  </div>
                  <div className="text-[9px] text-slate-500 mt-0.5">
                    {t.filter.weekOfMonthOption(record.weekOfMonth)}
                  </div>
                </td>

                <td className="border border-slate-300 px-2 py-1.5">
                  <div className="font-semibold text-slate-900">
                    {record.area}
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    {t.riskLabels[record.riskLevel]}
                  </div>
                  <div className="text-[9px] text-slate-500 mt-0.5">
                    {t.categoryLabels[record.riskCategory] || record.riskCategory}
                  </div>
                </td>

                <td className="border border-slate-300 px-2 py-1.5 space-y-1">
                  <div className="text-slate-900 font-medium">
                    {record.unsafeConditionDetail || '—'}
                  </div>
                  {record.correctiveActionDetail && (
                    <div className="text-slate-600 pt-1 border-t border-slate-200">
                      <span className="font-semibold text-slate-700">
                        {t.table.actionLabel}{' '}
                      </span>
                      {record.correctiveActionDetail}
                    </div>
                  )}
                </td>

                <td className="border border-slate-300 px-2 py-1.5 space-y-1">
                  <div className="font-medium text-slate-900">
                    {record.assignee || '—'}
                  </div>
                  <div className="text-slate-600 font-mono-tabular text-[9px]">
                    {t.table.colDueDate}:{' '}
                    {formatDisplayDate(record.dueDate, lang)}
                  </div>
                  {record.closedDate && (
                    <div className="text-emerald-700 font-mono-tabular text-[9px]">
                      {t.table.closedPrefix}{' '}
                      {formatDisplayDate(record.closedDate, lang)}
                    </div>
                  )}
                  <div className="pt-0.5">
                    <span
                      className={`inline-block rounded border px-1.5 py-0.5 text-[9px] font-semibold ${statusBadgeStyle(
                        record.status
                      )}`}
                    >
                      {t.statusLabels[record.status]}
                    </span>
                  </div>
                </td>

                <td className="border border-slate-300 px-2 py-1.5">
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="border border-slate-200 rounded bg-slate-50 p-1 text-center">
                      <div className="text-[8px] font-semibold text-slate-500 uppercase mb-0.5">
                        {t.printReport.beforeTag}
                      </div>
                      {record.beforeImageUrl ? (
                        <img
                          src={record.beforeImageUrl}
                          alt={`${record.id} Before`}
                          referrerPolicy="no-referrer"
                          className="w-full h-14 object-cover rounded border border-slate-200 bg-white"
                        />
                      ) : (
                        <div className="w-full h-14 flex items-center justify-center text-[9px] text-slate-400">
                          {t.printReport.noPhoto}
                        </div>
                      )}
                    </div>

                    <div className="border border-slate-200 rounded bg-slate-50 p-1 text-center">
                      <div className="text-[8px] font-semibold text-slate-500 uppercase mb-0.5">
                        {t.printReport.afterTag}
                      </div>
                      {record.afterImageUrl ? (
                        <img
                          src={record.afterImageUrl}
                          alt={`${record.id} After`}
                          referrerPolicy="no-referrer"
                          className="w-full h-14 object-cover rounded border border-slate-200 bg-white"
                        />
                      ) : (
                        <div className="w-full h-14 flex items-center justify-center text-[9px] text-slate-400">
                          {t.printReport.noPhoto}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Signature Block at Bottom */}
      <div className="mt-6 pt-3 grid grid-cols-3 gap-6 print-avoid-break">
        {[
          t.printReport.sigInspector,
          t.printReport.sigAreaOwner,
          t.printReport.sigApprover,
        ].map((role) => (
          <div
            key={role}
            className="border border-slate-300 rounded px-4 py-3 text-center space-y-5"
          >
            <div className="text-[10px] font-semibold text-slate-800">
              {role}
            </div>
            <div className="border-b border-slate-400 h-5" />
            <div className="text-[9px] text-slate-500">
              {t.printReport.sigDateLabel}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
