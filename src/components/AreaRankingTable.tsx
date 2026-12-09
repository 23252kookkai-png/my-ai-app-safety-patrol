import { useMemo } from 'react';
import { Medal, Trophy } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { SafetyArea, SafetyRecord } from '../types/safety';
import {
  AreaPerformanceGrade,
  computeAreaRankings,
} from '../utils/areaRanking';

interface AreaRankingTableProps {
  records: SafetyRecord[];
  selectedArea: 'ALL' | SafetyArea;
  onSelectArea: (area: 'ALL' | SafetyArea) => void;
  t: TranslationDict;
}

export function getGradeBadgeStyle(grade: AreaPerformanceGrade): string {
  switch (grade) {
    case 'A':
      return 'bg-emerald-700 text-white border border-emerald-800';
    case 'B':
      return 'bg-sky-100 text-sky-900 border border-sky-300';
    case 'C':
      return 'bg-amber-100 text-amber-900 border border-amber-300';
    case 'D':
      return 'bg-[#B91C1C] text-white border border-[#991B1B]';
    default:
      return 'text-slate-400';
  }
}

export function AreaRankingTable({
  records,
  selectedArea,
  onSelectArea,
  t,
}: AreaRankingTableProps) {
  const rankings = useMemo(() => computeAreaRankings(records), [records]);

  const renderRankCell = (rank: number, total: number) => {
    if (total === 0 || rank > 3) {
      return (
        <span className="inline-flex items-center justify-center w-8 h-6 font-mono-tabular text-xs font-semibold text-slate-500">
          {rank}
        </span>
      );
    }

    if (rank === 1) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-50 border border-red-200 text-[#B91C1C] font-mono-tabular text-xs font-bold whitespace-nowrap">
          <Trophy className="h-3.5 w-3.5 shrink-0" />
          <span>{rank}</span>
        </span>
      );
    }

    if (rank === 2) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[#1B3B6F] font-mono-tabular text-xs font-bold whitespace-nowrap">
          <Medal className="h-3.5 w-3.5 shrink-0" />
          <span>{rank}</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-mono-tabular text-xs font-bold whitespace-nowrap">
        <Medal className="h-3.5 w-3.5 shrink-0" />
        <span>{rank}</span>
      </span>
    );
  };

  return (
    <section className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs">
      <div className="px-5 py-4 border-b border-blue-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[#1B3B6F]">
            {t.areaRanking.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.areaRanking.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 shrink-0">
          <span className="font-medium text-slate-500">
            {t.areaRanking.legendTitle}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-emerald-700" />
            <span>{t.areaRanking.gradeCriteria.A}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-sky-500" />
            <span>{t.areaRanking.gradeCriteria.B}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" />
            <span>{t.areaRanking.gradeCriteria.C}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#B91C1C]" />
            <span>{t.areaRanking.gradeCriteria.D}</span>
          </span>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-blue-100 bg-blue-50/80 text-xs font-semibold text-[#1B3B6F]">
              <th className="py-3 pl-5 pr-3 w-20 whitespace-nowrap">
                {t.areaRanking.colRank}
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                {t.areaRanking.colArea}
              </th>
              <th className="py-3 px-3 text-right whitespace-nowrap">
                {t.areaRanking.colTotal}
              </th>
              <th className="py-3 px-3 whitespace-nowrap">
                {t.areaRanking.colCompletedPending}
              </th>
              <th className="py-3 px-3 min-w-[230px]">
                {t.areaRanking.colProgress}
              </th>
              <th className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                {t.areaRanking.colGrade}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
            {rankings.map((row) => {
              const isSelected = selectedArea === row.area;
              const isDimmed = selectedArea !== 'ALL' && !isSelected;
              const completedPct =
                row.total > 0 ? (row.completed / row.total) * 100 : 0;
              const openInProgPct =
                row.total > 0 ? (row.inProgressOrOpen / row.total) * 100 : 0;
              const overduePct =
                row.total > 0 ? (row.overdue / row.total) * 100 : 0;

              return (
                <tr
                  key={row.area}
                  onClick={() => onSelectArea(isSelected ? 'ALL' : row.area)}
                  className={`transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/90'
                      : 'hover:bg-blue-50/40'
                  } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                >
                  <td className="py-3 pl-5 pr-3 whitespace-nowrap">
                    {renderRankCell(row.rank, row.total)}
                  </td>
                  <td className="py-3 px-3 font-semibold text-[#1B3B6F] whitespace-nowrap">
                    {row.area}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular font-bold whitespace-nowrap">
                    <span
                      className={
                        row.total > 0 ? 'text-[#1B3B6F]' : 'text-slate-400'
                      }
                    >
                      {row.total}
                    </span>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    {row.total > 0 ? (
                      <div className="flex items-center gap-1.5 font-mono-tabular">
                        <span className="font-semibold text-emerald-700">
                          {row.completed}
                        </span>
                        <span className="text-slate-400">/</span>
                        <span
                          className={`font-semibold ${
                            row.pending > 0
                              ? 'text-[#B91C1C]'
                              : 'text-slate-500'
                          }`}
                        >
                          {row.pending}
                        </span>
                        {row.overdue > 0 && (
                          <span className="text-[11px] font-sans text-[#B91C1C]/90">
                            · {t.areaRanking.overdueShort(row.overdue)}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">
                        {t.areaRanking.noFindings}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    {row.total > 0 && row.closureRate !== null ? (
                      <div className="flex items-center gap-3">
                        <div className="h-3 flex-1 bg-slate-100 rounded-full overflow-hidden flex">
                          {completedPct > 0 && (
                            <div
                              style={{ width: `${completedPct}%` }}
                              className="h-full bg-emerald-600 transition-all duration-300"
                            />
                          )}
                          {openInProgPct > 0 && (
                            <div
                              style={{ width: `${openInProgPct}%` }}
                              className="h-full bg-amber-400 transition-all duration-300"
                            />
                          )}
                          {overduePct > 0 && (
                            <div
                              style={{ width: `${overduePct}%` }}
                              className="h-full bg-red-600 transition-all duration-300"
                            />
                          )}
                        </div>
                        <span className="w-13 text-right font-mono-tabular font-semibold text-[#1B3B6F] shrink-0">
                          {row.closureRate.toFixed(1)}%
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div className="h-3 flex-1 bg-slate-100 rounded-full" />
                        <span className="w-13 text-right font-mono-tabular text-slate-400 shrink-0">
                          —
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                    {row.grade === 'N/A' ? (
                      <span className="font-mono-tabular text-sm font-semibold text-slate-400">
                        -
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${getGradeBadgeStyle(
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

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-slate-100">
        {rankings.map((row) => {
          const isSelected = selectedArea === row.area;
          const completedPct =
            row.total > 0 ? (row.completed / row.total) * 100 : 0;
          const openInProgPct =
            row.total > 0 ? (row.inProgressOrOpen / row.total) * 100 : 0;
          const overduePct =
            row.total > 0 ? (row.overdue / row.total) * 100 : 0;

          return (
            <div
              key={row.area}
              onClick={() => onSelectArea(isSelected ? 'ALL' : row.area)}
              className={`p-4 space-y-2.5 cursor-pointer transition-colors ${
                isSelected ? 'bg-blue-50/80' : 'hover:bg-blue-50/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {renderRankCell(row.rank, row.total)}
                  <span className="text-sm font-semibold text-[#1B3B6F] truncate">
                    {row.area}
                  </span>
                </div>
                {row.grade === 'N/A' ? (
                  <span className="font-mono-tabular text-sm font-semibold text-slate-400">
                    -
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap ${getGradeBadgeStyle(
                      row.grade
                    )}`}
                  >
                    {t.areaRanking.grades[row.grade]}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 font-mono-tabular">
                <span>
                  {t.areaRanking.colTotal}:{' '}
                  <strong className="text-[#1B3B6F]">{row.total}</strong>
                </span>
                {row.total > 0 ? (
                  <span>
                    <span className="text-emerald-700 font-semibold">
                      {t.areaRanking.completedShort} {row.completed}
                    </span>
                    <span className="text-slate-400"> · </span>
                    <span className="text-[#B91C1C] font-semibold">
                      {t.areaRanking.pendingShort} {row.pending}
                    </span>
                  </span>
                ) : (
                  <span className="font-sans text-slate-400">
                    {t.areaRanking.noFindings}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="h-2.5 flex-1 bg-slate-100 rounded-full overflow-hidden flex">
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
                <span className="w-12 text-right text-xs font-mono-tabular font-semibold text-[#1B3B6F] shrink-0">
                  {row.closureRate !== null
                    ? `${row.closureRate.toFixed(1)}%`
                    : '—'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
