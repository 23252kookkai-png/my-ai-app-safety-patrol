import { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  Camera,
  CheckCircle2,
  ImageOff,
  Maximize2,
  Printer,
  Wrench,
  X,
} from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import {
  SAFETY_AREAS,
  SafetyArea,
  SafetyRecord,
} from '../types/safety';
import { formatDisplayDate } from '../utils/dateUtils';
import { groupPendingByArea } from '../utils/pendingGrouping';
import {
  EscalationBadge,
  RiskIndicator,
  StatusIndicator,
} from './StatusBadge';

interface PendingByAreaViewProps {
  records: SafetyRecord[];
  selectedArea: 'ALL' | SafetyArea;
  onSelectArea: (area: 'ALL' | SafetyArea) => void;
  onSelectRecord: (record: SafetyRecord) => void;
  onPrintFollowUp: () => void;
  lang: Language;
  t: TranslationDict;
}

export function PendingByAreaView({
  records,
  selectedArea,
  onSelectArea,
  onSelectRecord,
  onPrintFollowUp,
  lang,
  t,
}: PendingByAreaViewProps) {
  const [zoomedRecord, setZoomedRecord] = useState<SafetyRecord | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!zoomedRecord) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedRecord(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedRecord]);

  const unresolvedRecords = useMemo(
    () => records.filter((r) => r.status !== 'Completed'),
    [records]
  );

  const areaCounts = useMemo(() => {
    const map: Record<SafetyArea, number> = {
      '1. WH A': 0,
      '2. ATE': 0,
      '3. UV': 0,
      '4. PVC': 0,
      '5. Other': 0,
    };
    for (const r of unresolvedRecords) {
      map[r.area] = (map[r.area] || 0) + 1;
    }
    return map;
  }, [unresolvedRecords]);

  const areaGroups = useMemo(
    () => groupPendingByArea(unresolvedRecords, selectedArea),
    [unresolvedRecords, selectedArea]
  );

  const visibleCount = useMemo(
    () => areaGroups.reduce((acc, g) => acc + g.items.length, 0),
    [areaGroups]
  );

  return (
    <section className="space-y-5">
      {/* Header Controls: Area Filter + Print Follow-up Sheet */}
      <div className="bg-white/95 border border-blue-100 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[#1B3B6F]">
              {t.pendingByArea.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.pendingByArea.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onPrintFollowUp}
            disabled={visibleCount === 0}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#B91C1C] text-xs sm:text-sm font-medium text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 self-start md:self-auto"
          >
            <Printer className="h-4 w-4 shrink-0" />
            <span>{t.pendingByArea.printBtn}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-blue-100">
          <button
            type="button"
            onClick={() => onSelectArea('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              selectedArea === 'ALL'
                ? 'bg-[#1B3B6F] border-[#1B3B6F] text-white shadow-xs'
                : 'bg-white border-blue-200 text-[#1B3B6F] hover:bg-blue-50'
            }`}
          >
            {t.pendingByArea.allAreasBtn(unresolvedRecords.length)}
          </button>

          {SAFETY_AREAS.map((area) => {
            const count = areaCounts[area] || 0;
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => onSelectArea(active ? 'ALL' : area)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1B3B6F] border-[#1B3B6F] text-white shadow-xs'
                    : 'bg-white border-blue-200 text-[#1B3B6F] hover:bg-blue-50'
                }`}
              >
                <span>{area}</span>
                <span
                  className={`font-mono-tabular text-[11px] ${
                    active ? 'text-blue-200' : 'text-slate-500'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Area Sections */}
      {areaGroups.length === 0 ? (
        <div className="bg-white/95 border border-blue-100 rounded-xl p-10 text-center shadow-xs">
          <div className="mx-auto max-w-md space-y-2">
            <CheckCircle2 className="h-9 w-9 text-emerald-600 mx-auto" />
            <h3 className="text-base font-semibold text-[#1B3B6F]">
              {t.pendingByArea.emptyTitle}
            </h3>
            <p className="text-sm text-slate-500">{t.pendingByArea.emptyDesc}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {areaGroups.map((group) => (
            <div
              key={group.area}
              className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs"
            >
              {/* Area Group Header */}
              <div className="px-5 py-3.5 bg-blue-50/80 border-b border-blue-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#1B3B6F]">
                    {group.area}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular">
                  <span className="font-semibold text-[#1B3B6F]">
                    {t.pendingByArea.totalPendingLabel(group.items.length)}
                  </span>
                  {group.overdueCount > 0 && (
                    <>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#B91C1C]">
                        <AlertOctagon className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {t.pendingByArea.overdueCountLabel(group.overdueCount)}
                        </span>
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Visual Card Grid: 2 columns desktop, 1 column mobile */}
              <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map((record) => {
                  const isOverdue = record.status === 'Overdue';
                  const hasPhoto =
                    Boolean(record.beforeImageUrl) && !brokenImages[record.id];
                  const localizedCategory =
                    t.categoryLabels[record.riskCategory] || record.riskCategory;

                  return (
                    <article
                      key={record.id}
                      className={`rounded-xl border overflow-hidden flex flex-col justify-between transition-colors ${
                        isOverdue
                          ? 'border-red-300 bg-red-50/20'
                          : 'border-blue-100 bg-white'
                      }`}
                    >
                      <div>
                        {/* Before Image Frame */}
                        <div className="relative aspect-16/10 bg-slate-100 border-b border-blue-100 overflow-hidden">
                          <span className="absolute top-2.5 left-2.5 z-10 rounded bg-[#1B3B6F]/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                            BEFORE
                          </span>

                          {hasPhoto ? (
                            <button
                              type="button"
                              onClick={() => setZoomedRecord(record)}
                              className="group relative block h-full w-full text-left focus:outline-none"
                              aria-label={`${t.pendingByArea.clickToZoom} - ${record.id}`}
                            >
                              <img
                                src={record.beforeImageUrl}
                                alt={`Before ${record.id}`}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setBrokenImages((prev) => ({
                                    ...prev,
                                    [record.id]: true,
                                  }))
                                }
                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                              />
                              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-[1px]">
                                <Maximize2 className="h-3 w-3" />
                                <span>{t.pendingByArea.clickToZoom}</span>
                              </span>
                            </button>
                          ) : (
                            <div className="h-full w-full flex flex-col items-center justify-center gap-1.5 px-4 text-center text-slate-400">
                              {brokenImages[record.id] ? (
                                <ImageOff className="h-7 w-7" />
                              ) : (
                                <Camera className="h-7 w-7" />
                              )}
                              <span className="text-xs font-medium text-slate-500">
                                {t.pendingByArea.noBeforePhoto}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Status & Risk Strip */}
                        <div className="p-4 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono-tabular text-sm font-bold text-[#1B3B6F]">
                              {record.id}
                            </span>

                            <div className="flex flex-wrap items-center gap-2">
                              {isOverdue ? (
                                <span className="inline-flex items-center gap-1 rounded bg-[#B91C1C] px-2 py-0.5 text-xs font-semibold text-white whitespace-nowrap shrink-0">
                                  <AlertOctagon className="h-3.5 w-3.5 shrink-0" />
                                  <span>{t.pendingByArea.overdueBadge}</span>
                                </span>
                              ) : (
                                <StatusIndicator status={record.status} t={t} />
                              )}
                              <RiskIndicator level={record.riskLevel} t={t} />
                            </div>
                          </div>

                          {isOverdue && (
                            <div>
                              <EscalationBadge
                                dueDate={record.dueDate}
                                status={record.status}
                                t={t}
                              />
                            </div>
                          )}

                          {/* Metadata Row (Unboxed Typographic Layout) */}
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600 font-mono-tabular">
                            <span>
                              <span className="font-sans text-slate-500">
                                {t.pendingByArea.labelInspectDate}{' '}
                              </span>
                              {formatDisplayDate(record.inspectionDate, lang)}
                            </span>
                            <span className="text-slate-300" aria-hidden="true">
                              ·
                            </span>
                            <span
                              className={
                                isOverdue
                                  ? 'font-bold text-[#B91C1C]'
                                  : 'text-slate-700'
                              }
                            >
                              <span className="font-sans text-slate-500 font-normal">
                                {t.pendingByArea.labelDueDate}{' '}
                              </span>
                              {formatDisplayDate(record.dueDate, lang)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
                            <span>
                              <span className="text-slate-500">
                                {t.pendingByArea.labelAssignee}{' '}
                              </span>
                              <strong className="font-semibold text-slate-800">
                                {record.assignee || '—'}
                              </strong>
                            </span>
                            <span className="text-slate-300" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-slate-500">
                              {t.pendingByArea.labelCategory}{' '}
                              <span className="text-slate-700">
                                {localizedCategory}
                              </span>
                            </span>
                          </div>

                          {/* Unsafe Condition & Corrective Action */}
                          <div className="space-y-1.5 pt-1">
                            <p className="text-sm font-medium text-slate-900 leading-snug">
                              {record.unsafeConditionDetail}
                            </p>
                            {record.correctiveActionDetail && (
                              <p className="text-xs text-slate-600 leading-relaxed">
                                <span className="font-semibold text-[#1B3B6F]">
                                  {t.pendingByArea.labelActionPlan}{' '}
                                </span>
                                {record.correctiveActionDetail}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quick Update Action Footer */}
                      <div className="px-4 pb-4 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectRecord(record)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B3B6F] text-xs font-semibold text-white hover:bg-[#152E58] transition-colors whitespace-nowrap"
                        >
                          <Wrench className="h-3.5 w-3.5 shrink-0" />
                          <span>{t.pendingByArea.quickUpdateBtn}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Before Image Lightbox */}
      {zoomedRecord && zoomedRecord.beforeImageUrl && (
        <div
          className="fixed inset-0 z-60 bg-slate-950/92 flex flex-col p-4 sm:p-6"
          onClick={() => setZoomedRecord(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Before ${zoomedRecord.id}`}
        >
          <div
            className="flex items-center justify-between gap-4 text-white pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 text-sm">
                <span className="font-mono-tabular font-bold">
                  {zoomedRecord.id}
                </span>
                <span className="text-slate-400">·</span>
                <span className="font-medium text-slate-200">
                  {zoomedRecord.area}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                {zoomedRecord.unsafeConditionDetail}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setZoomedRecord(null)}
              aria-label={t.detailModal.closeLightbox}
              className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="flex-1 min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedRecord.beforeImageUrl}
              alt={`Before ${zoomedRecord.id}`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] max-w-full object-contain rounded-lg border border-white/15"
            />
          </div>
        </div>
      )}
    </section>
  );
}
