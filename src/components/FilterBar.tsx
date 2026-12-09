import { RotateCcw, Search } from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import {
  ACTION_STATUSES,
  FilterState,
  RISK_LEVELS,
  SAFETY_AREAS,
  TimeViewMode,
  WEEKS_OF_MONTH,
} from '../types/safety';
import { formatMonthYearLabel } from '../utils/dateUtils';

interface FilterBarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  availableMonths: string[];
  onReset: () => void;
  totalMatching: number;
  lang: Language;
  t: TranslationDict;
}

export function FilterBar({
  filters,
  onChange,
  availableMonths,
  onReset,
  totalMatching,
  lang,
  t,
}: FilterBarProps) {
  const setTimeMode = (timeMode: TimeViewMode) => {
    onChange({
      ...filters,
      timeMode,
      selectedMonth:
        timeMode === 'monthly' &&
        filters.selectedMonth === 'ALL' &&
        availableMonths[0]
          ? availableMonths[0]
          : timeMode === 'all'
            ? 'ALL'
            : filters.selectedMonth,
      selectedWeekOfMonth:
        timeMode === 'all' ? 'ALL' : filters.selectedWeekOfMonth,
    });
  };

  const hasActiveFilters =
    filters.timeMode !== 'all' ||
    filters.selectedMonth !== 'ALL' ||
    filters.selectedWeekOfMonth !== 'ALL' ||
    filters.area !== 'ALL' ||
    filters.status !== 'ALL' ||
    filters.riskLevel !== 'ALL' ||
    filters.searchQuery.trim() !== '';

  return (
    <section className="bg-white/95 border border-blue-100 rounded-xl p-4 space-y-3.5">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            className="inline-flex items-center p-1 bg-blue-50/80 border border-blue-100 rounded-lg"
          >
            {(
              [
                { id: 'all', label: t.filter.allTime },
                { id: 'weekly', label: t.filter.weekly },
                { id: 'monthly', label: t.filter.monthly },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTimeMode(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filters.timeMode === opt.id
                    ? 'bg-[#1B3B6F] text-white shadow-xs'
                    : 'text-[#1B3B6F]/75 hover:text-[#1B3B6F]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {filters.timeMode !== 'all' && (
            <>
              <select
                aria-label={t.filter.allMonths}
                value={filters.selectedMonth}
                onChange={(e) =>
                  onChange({ ...filters, selectedMonth: e.target.value })
                }
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="ALL">{t.filter.allMonths}</option>
                {availableMonths.map((m) => (
                  <option key={m} value={m}>
                    {formatMonthYearLabel(m, lang)} ({m})
                  </option>
                ))}
              </select>

              <select
                aria-label={t.filter.allWeeks}
                value={
                  filters.selectedWeekOfMonth === 'ALL'
                    ? 'ALL'
                    : String(filters.selectedWeekOfMonth)
                }
                onChange={(e) => {
                  const val = e.target.value;
                  onChange({
                    ...filters,
                    selectedWeekOfMonth: val === 'ALL' ? 'ALL' : Number(val),
                  });
                }}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="ALL">{t.filter.allWeeks}</option>
                {WEEKS_OF_MONTH.map((w) => (
                  <option key={w} value={String(w)}>
                    {t.filter.weekOfMonthOption(w)}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>

        <div
          role="group"
          className="flex flex-wrap items-center gap-1 p-1 bg-blue-50/80 border border-blue-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => onChange({ ...filters, area: 'ALL' })}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filters.area === 'ALL'
                ? 'bg-[#1B3B6F] text-white shadow-xs'
                : 'text-[#1B3B6F]/75 hover:text-[#1B3B6F]'
            }`}
          >
            {t.filter.allAreas}
          </button>
          {SAFETY_AREAS.map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => onChange({ ...filters, area })}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filters.area === area
                  ? 'bg-[#1B3B6F] text-white shadow-xs'
                  : 'text-[#1B3B6F]/75 hover:text-[#1B3B6F]'
              }`}
            >
              {area}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-3 pt-2 border-t border-slate-100">
        <div className="relative flex-1 min-w-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={filters.searchQuery}
            onChange={(e) =>
              onChange({ ...filters, searchQuery: e.target.value })
            }
            placeholder={t.filter.searchPlaceholder}
            className="w-full h-9 rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filters.status}
            onChange={(e) =>
              onChange({
                ...filters,
                status: e.target.value as FilterState['status'],
              })
            }
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="ALL">{t.filter.allStatuses}</option>
            {ACTION_STATUSES.map((s) => (
              <option key={s} value={s}>
                {t.statusLabels[s]}
              </option>
            ))}
          </select>

          <select
            value={filters.riskLevel}
            onChange={(e) =>
              onChange({
                ...filters,
                riskLevel: e.target.value as FilterState['riskLevel'],
              })
            }
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="ALL">{t.filter.allRisks}</option>
            {RISK_LEVELS.map((r) => (
              <option key={r} value={r}>
                {t.riskLabels[r]}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-red-200 bg-white text-xs font-medium text-[#B91C1C] hover:bg-red-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.filter.resetFilters}</span>
            </button>
          )}

          <span className="text-xs text-[#1B3B6F] font-semibold font-mono-tabular whitespace-nowrap ml-auto md:ml-1">
            {t.filter.showingCount(totalMatching)}
          </span>
        </div>
      </div>
    </section>
  );
}
