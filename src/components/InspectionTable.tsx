import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Camera,
  Eye,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import {
  SafetyRecord,
  SortDirection,
  SortField,
} from '../types/safety';
import { formatDisplayDate } from '../utils/dateUtils';
import {
  EscalationBadge,
  RiskIndicator,
  StatusIndicator,
} from './StatusBadge';

interface InspectionTableProps {
  records: SafetyRecord[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
  onSelectRecord: (record: SafetyRecord) => void;
  onCreateNew: () => void;
  onResetFilters: () => void;
  lang: Language;
  t: TranslationDict;
}

export function InspectionTable({
  records,
  sortField,
  sortDirection,
  onSort,
  onSelectRecord,
  onCreateNew,
  onResetFilters,
  lang,
  t,
}: InspectionTableProps) {
  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-[#1B3B6F]" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-[#1B3B6F]" />
    );
  };

  if (records.length === 0) {
    return (
      <div className="bg-white/95 border border-blue-100 rounded-xl p-10 text-center shadow-xs">
        <div className="mx-auto max-w-md space-y-3">
          <h3 className="text-base font-semibold text-[#1B3B6F]">
            {t.table.emptyTitle}
          </h3>
          <p className="text-sm text-slate-500">{t.table.emptyDesc}</p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.table.resetAll}
            </button>
            <button
              type="button"
              onClick={onCreateNew}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B91C1C] text-xs font-medium text-white hover:bg-[#991B1B]"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.table.createNew}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 border-b border-blue-100 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-[#1B3B6F]">
            {t.table.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.table.subtitle}</p>
        </div>
        <span className="text-xs font-mono-tabular text-[#1B3B6F] font-semibold whitespace-nowrap shrink-0">
          {t.filter.showingCount(records.length)}
        </span>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-blue-100 bg-blue-50/80 text-xs font-semibold text-[#1B3B6F]">
              <th className="py-3 pl-5 pr-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('id')}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  {t.table.colId} {renderSortIcon('id')}
                </button>
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('inspectionDate')}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  {t.table.colDate} {renderSortIcon('inspectionDate')}
                </button>
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('area')}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  {t.table.colArea} {renderSortIcon('area')}
                </button>
              </th>
              <th className="py-3 px-3 min-w-[260px]">{t.table.colDetail}</th>
              <th className="py-3 px-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('riskLevel')}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  {t.table.colRisk} {renderSortIcon('riskLevel')}
                </button>
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                {t.table.colAssignee}
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('dueDate')}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  {t.table.colDueDate} {renderSortIcon('dueDate')}
                </button>
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('status')}
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                >
                  {t.table.colStatus} {renderSortIcon('status')}
                </button>
              </th>
              <th className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                {t.table.colAction}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
            {records.map((r) => {
              const hasBefore = Boolean(r.beforeImageUrl);
              const hasAfter = Boolean(r.afterImageUrl);
              const localizedCat =
                t.categoryLabels[r.riskCategory] || r.riskCategory;
              return (
                <tr
                  key={r.id}
                  onClick={() => onSelectRecord(r)}
                  className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                >
                  <td className="py-3 pl-5 pr-3 font-mono-tabular font-semibold text-[#1B3B6F] whitespace-nowrap align-top">
                    {r.id}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap align-top">
                    <div className="font-mono-tabular text-slate-800">
                      {formatDisplayDate(r.inspectionDate, lang)}
                    </div>
                    <div className="text-[11px] font-mono-tabular text-slate-400 mt-0.5">
                      {t.filter.weekOfMonthOption(r.weekOfMonth)} · {r.monthYear}
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap align-top font-medium text-slate-800">
                    {r.area}
                  </td>
                  <td className="py-3 px-3 align-top max-w-md">
                    <div className="text-slate-900 font-medium line-clamp-2">
                      {r.unsafeConditionDetail}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500 line-clamp-1">
                      <span>{localizedCat}</span>
                      {r.correctiveActionDetail && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="text-slate-600">
                            {t.table.actionLabel} {r.correctiveActionDetail}
                          </span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap align-top">
                    <RiskIndicator level={r.riskLevel} t={t} />
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap align-top text-slate-700 max-w-[160px] truncate">
                    {r.assignee || '—'}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap align-top">
                    <div className="font-mono-tabular text-slate-800">
                      {formatDisplayDate(r.dueDate, lang)}
                    </div>
                    {r.closedDate && (
                      <div className="text-[11px] font-mono-tabular text-emerald-700 mt-0.5">
                        {t.table.closedPrefix}{' '}
                        {formatDisplayDate(r.closedDate, lang)}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3 align-top">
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
                  <td
                    className="py-3 pl-3 pr-5 whitespace-nowrap align-top text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectRecord(r)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-[#1B3B6F] hover:text-white hover:border-[#1B3B6F] transition-colors"
                    >
                      {hasBefore || hasAfter ? (
                        <Camera className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Eye className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        {hasBefore && hasAfter
                          ? t.table.btnBeforeAfter
                          : hasBefore || hasAfter
                            ? t.table.btnPhotoUpdate
                            : t.table.btnManage}
                      </span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-slate-100">
        {records.map((r) => (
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
                <span className="font-semibold text-slate-700">{r.area}</span>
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

            <p className="text-sm font-medium text-slate-900 leading-snug">
              {r.unsafeConditionDetail}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <RiskIndicator level={r.riskLevel} t={t} />
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {t.table.mobileInspect}{' '}
                {formatDisplayDate(r.inspectionDate, lang)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {t.table.mobileDue} {formatDisplayDate(r.dueDate, lang)}
              </span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-600 truncate max-w-[60%]">
                {t.table.mobileAssignee} {r.assignee || '—'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                <Camera className="h-3.5 w-3.5" />
                {t.table.mobileCompare}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
