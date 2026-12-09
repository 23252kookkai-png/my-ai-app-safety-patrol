import { useMemo } from 'react';
import { Language, TranslationDict } from '../i18n/translations';
import { SafetyArea, SafetyRecord } from '../types/safety';
import { formatDisplayDate } from '../utils/dateUtils';
import { groupPendingByArea } from '../utils/pendingGrouping';

interface PrintablePendingByAreaReportProps {
  records: SafetyRecord[];
  selectedArea: 'ALL' | SafetyArea;
  lang: Language;
  t: TranslationDict;
}

export function PrintablePendingByAreaReport({
  records,
  selectedArea,
  lang,
  t,
}: PrintablePendingByAreaReportProps) {
  const areaGroups = useMemo(
    () => groupPendingByArea(records, selectedArea),
    [records, selectedArea]
  );

  const localeStr = lang === 'ch' ? 'zh-CN' : lang === 'mm' ? 'my-MM' : 'th-TH';
  const generatedTime = new Date().toLocaleString(localeStr);

  if (areaGroups.length === 0) {
    return (
      <section className="hidden print:block bg-white text-slate-900 w-full text-[11px] p-4">
        <div className="border border-slate-300 rounded p-6 text-center text-slate-600">
          {t.pendingByArea.emptyTitle}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={t.pendingByArea.printReportTitle}
      className="hidden print:block bg-white text-slate-900 w-full text-[11px] leading-snug"
    >
      {areaGroups.map((group, idx) => (
        <div
          key={group.area}
          className={idx > 0 ? 'print-page-break-before' : ''}
        >
          {/* Area Page Header */}
          <div className="border-t-4 border-t-[#B91C1C] border-b-2 border-b-[#1B3B6F] pt-2 pb-2.5 mb-3 flex items-start justify-between gap-4 print-avoid-break">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/aistudio/______1_9987d73f.jpg"
                  alt="Banfert New Material (Thailand) Co.,Ltd."
                  className="h-6 w-auto object-contain shrink-0"
                />
                <div className="text-[10px] leading-tight">
                  <span className="font-bold text-[#1B3B6F]">
                    邦弗特新材料（泰国）有限公司
                  </span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span className="font-medium text-slate-700">
                    Banfert New Material (Thailand) Co.,Ltd.
                  </span>
                </div>
              </div>
              <h1 className="text-sm font-bold text-[#1B3B6F]">
                {t.pendingByArea.printReportTitle}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-[11px]">
                <span className="font-bold text-[#1B3B6F]">
                  {t.pendingByArea.printAreaHeader(group.area)}
                </span>
                <span className="text-slate-300">|</span>
                <span className="font-mono-tabular font-semibold text-slate-800">
                  {t.pendingByArea.totalPendingLabel(group.items.length)}
                </span>
                {group.overdueCount > 0 && (
                  <>
                    <span className="text-slate-300">|</span>
                    <span className="font-mono-tabular font-bold text-[#B91C1C]">
                      {t.pendingByArea.overdueCountLabel(group.overdueCount)}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="text-right text-[10px] text-slate-600 shrink-0">
              <div>
                <strong>{t.pendingByArea.printGeneratedAt}</strong>{' '}
                <span className="font-mono-tabular">{generatedTime}</span>
              </div>
            </div>
          </div>

          {/* 2-Column Visual Follow-up Cards */}
          <div className="grid grid-cols-2 gap-3">
            {group.items.map((record) => {
              const isOverdue = record.status === 'Overdue';
              const localizedCategory =
                t.categoryLabels[record.riskCategory] || record.riskCategory;

              return (
                <div
                  key={record.id}
                  className={`border rounded-lg overflow-hidden flex flex-col justify-between print-avoid-break ${
                    isOverdue
                      ? 'border-red-400 bg-red-50/20'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <div className="h-32 bg-slate-100 border-b border-slate-200 relative overflow-hidden">
                      <span className="absolute top-1.5 left-1.5 z-10 rounded bg-[#1B3B6F] px-1.5 py-0.5 text-[8px] font-bold text-white">
                        BEFORE
                      </span>
                      {record.beforeImageUrl ? (
                        <img
                          src={record.beforeImageUrl}
                          alt={`Before ${record.id}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-[10px] text-slate-500">
                          {t.pendingByArea.noBeforePhoto}
                        </div>
                      )}
                    </div>

                    <div className="p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-bold text-[#1B3B6F]">
                          {record.id}
                        </span>
                        <div className="flex items-center gap-1.5 text-[9px] font-semibold">
                          <span
                            className={`rounded px-1.5 py-0.5 ${
                              isOverdue
                                ? 'bg-[#B91C1C] text-white'
                                : record.status === 'In Progress'
                                  ? 'bg-blue-100 text-[#1B3B6F] border border-blue-200'
                                  : 'bg-amber-100 text-amber-900 border border-amber-300'
                            }`}
                          >
                            {isOverdue
                              ? t.pendingByArea.overdueBadge
                              : t.statusLabels[record.status]}
                          </span>
                          <span className="text-slate-700">
                            {t.riskLabels[record.riskLevel]}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 text-[9px] text-slate-600 font-mono-tabular">
                        <span>
                          {t.pendingByArea.labelInspectDate}{' '}
                          {formatDisplayDate(record.inspectionDate, lang)}
                        </span>
                        <span>·</span>
                        <span
                          className={
                            isOverdue ? 'font-bold text-[#B91C1C]' : ''
                          }
                        >
                          {t.pendingByArea.labelDueDate}{' '}
                          {formatDisplayDate(record.dueDate, lang)}
                        </span>
                      </div>

                      <div className="text-[9px] text-slate-700">
                        <span className="text-slate-500">
                          {t.pendingByArea.labelAssignee}{' '}
                        </span>
                        <strong>{record.assignee || '—'}</strong>
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span className="text-slate-500">
                          {localizedCategory}
                        </span>
                      </div>

                      <div className="text-[10px] font-medium text-slate-900 leading-snug">
                        {record.unsafeConditionDetail}
                      </div>

                      {record.correctiveActionDetail && (
                        <div className="text-[9px] text-slate-600 leading-snug">
                          <strong className="text-[#1B3B6F]">
                            {t.pendingByArea.labelActionPlan}{' '}
                          </strong>
                          {record.correctiveActionDetail}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Shop-floor sign-off strip */}
                  <div className="px-2.5 py-1.5 border-t border-slate-200 bg-slate-50 text-[9px] text-slate-600 font-mono-tabular">
                    {t.pendingByArea.printSignOffLine}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
