import { useMemo } from 'react';
import { Printer, X } from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import {
  PrintFilterConfig,
  PrintStatusScope,
  PrintTimeMode,
  SAFETY_AREAS,
  SafetyRecord,
  WEEKS_OF_MONTH,
} from '../types/safety';
import { formatMonthYearLabel } from '../utils/dateUtils';

export function filterRecordsForPrint(
  records: SafetyRecord[],
  config: PrintFilterConfig
): SafetyRecord[] {
  return records.filter((r) => {
    if (config.timeMode === 'weekly') {
      if (
        config.selectedMonth !== 'ALL' &&
        r.monthYear !== config.selectedMonth
      ) {
        return false;
      }
      if (
        config.selectedWeekOfMonth !== 'ALL' &&
        r.weekOfMonth !== config.selectedWeekOfMonth
      ) {
        return false;
      }
    } else if (config.timeMode === 'monthly') {
      if (
        config.selectedMonth !== 'ALL' &&
        r.monthYear !== config.selectedMonth
      ) {
        return false;
      }
    }

    if (config.statusScope === 'UNRESOLVED') {
      if (r.status === 'Completed') return false;
    } else if (config.statusScope === 'COMPLETED') {
      if (r.status !== 'Completed') return false;
    }

    if (config.area !== 'ALL' && r.area !== config.area) {
      return false;
    }

    return true;
  });
}

interface PrintReportModalProps {
  config: PrintFilterConfig;
  onChange: (next: PrintFilterConfig) => void;
  records: SafetyRecord[];
  availableMonths: string[];
  onClose: () => void;
  onConfirmPrint: () => void;
  lang: Language;
  t: TranslationDict;
}

export function PrintReportModal({
  config,
  onChange,
  records,
  availableMonths,
  onClose,
  onConfirmPrint,
  lang,
  t,
}: PrintReportModalProps) {
  const matchingCount = useMemo(
    () => filterRecordsForPrint(records, config).length,
    [records, config]
  );

  const handleTimeModeChange = (mode: PrintTimeMode) => {
    if (mode === 'all') {
      onChange({
        ...config,
        timeMode: 'all',
        selectedMonth: 'ALL',
        selectedWeekOfMonth: 'ALL',
      });
    } else if (mode === 'monthly') {
      onChange({
        ...config,
        timeMode: 'monthly',
        selectedMonth:
          config.selectedMonth === 'ALL' && availableMonths.length > 0
            ? availableMonths[0]
            : config.selectedMonth,
        selectedWeekOfMonth: 'ALL',
      });
    } else {
      onChange({
        ...config,
        timeMode: 'weekly',
        selectedWeekOfMonth:
          config.selectedWeekOfMonth === 'ALL' ? 1 : config.selectedWeekOfMonth,
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.printModal.title}
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl shadow-xl w-full max-w-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0 mt-0.5">
              <Printer className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                {t.printModal.title}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t.printModal.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.printModal.cancelBtn}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 text-xs sm:text-sm">
          {/* 1. Time Period */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-800">
              {t.printModal.timeModeLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'all', label: t.printModal.timeAll },
                  { id: 'weekly', label: t.printModal.timeWeekly },
                  { id: 'monthly', label: t.printModal.timeMonthly },
                ] as { id: PrintTimeMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleTimeModeChange(opt.id)}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium text-center transition-colors ${
                    config.timeMode === opt.id
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {config.timeMode !== 'all' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    {t.printModal.selectMonthLabel}
                  </label>
                  <select
                    value={config.selectedMonth}
                    onChange={(e) =>
                      onChange({ ...config, selectedMonth: e.target.value })
                    }
                    className="w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="ALL">{t.filter.allMonths}</option>
                    {availableMonths.map((m) => (
                      <option key={m} value={m}>
                        {formatMonthYearLabel(m, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                {config.timeMode === 'weekly' && (
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      {t.printModal.selectWeekLabel}
                    </label>
                    <select
                      value={
                        config.selectedWeekOfMonth === 'ALL'
                          ? 'ALL'
                          : String(config.selectedWeekOfMonth)
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        onChange({
                          ...config,
                          selectedWeekOfMonth:
                            val === 'ALL' ? 'ALL' : Number(val),
                        });
                      }}
                      className="w-full h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="ALL">{t.filter.allWeeks}</option>
                      {WEEKS_OF_MONTH.map((w) => (
                        <option key={w} value={String(w)}>
                          {t.filter.weekOfMonthOption(w)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2. Status Scope */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-800">
              {t.printModal.statusScopeLabel}
            </label>
            <div className="space-y-2">
              {(
                [
                  { id: 'ALL', label: t.printModal.statusAll },
                  { id: 'UNRESOLVED', label: t.printModal.statusUnresolved },
                  { id: 'COMPLETED', label: t.printModal.statusCompleted },
                ] as { id: PrintStatusScope; label: string }[]
              ).map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                    config.statusScope === opt.id
                      ? 'border-blue-600 bg-blue-50/50 text-slate-900 font-medium'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="print-status-scope"
                    checked={config.statusScope === opt.id}
                    onChange={() =>
                      onChange({ ...config, statusScope: opt.id })
                    }
                    className="h-4 w-4 text-blue-600 border-slate-300"
                  />
                  <span className="text-xs">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 3. Area */}
          <div className="space-y-1.5">
            <label
              htmlFor="print-area-select"
              className="block text-xs font-semibold text-slate-800"
            >
              {t.printModal.areaLabel}
            </label>
            <select
              id="print-area-select"
              value={config.area}
              onChange={(e) =>
                onChange({
                  ...config,
                  area: e.target.value as PrintFilterConfig['area'],
                })
              }
              className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="ALL">{t.printModal.areaAll}</option>
              {SAFETY_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          {/* Live Matching Count Preview */}
          <div
            className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
              matchingCount > 0
                ? 'border-slate-200 bg-slate-50 text-slate-800'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            }`}
          >
            {matchingCount > 0
              ? t.printModal.previewCount(matchingCount)
              : t.printModal.noMatchWarning}
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            {t.printModal.cancelBtn}
          </button>
          <button
            type="button"
            onClick={onConfirmPrint}
            disabled={matchingCount === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-40"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{t.printModal.confirmPrintBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
