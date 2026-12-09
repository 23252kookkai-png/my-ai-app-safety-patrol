import { SAFETY_AREAS, SafetyArea, SafetyRecord } from '../types/safety';

export type AreaPerformanceGrade = 'A' | 'B' | 'C' | 'D' | 'N/A';

export interface AreaRankingRow {
  rank: number;
  area: SafetyArea;
  total: number;
  completed: number;
  pending: number;
  inProgressOrOpen: number;
  overdue: number;
  closureRate: number | null;
  grade: AreaPerformanceGrade;
}

export function getAreaGrade(
  closureRate: number | null
): AreaPerformanceGrade {
  if (closureRate === null) return 'N/A';
  if (closureRate >= 90) return 'A';
  if (closureRate >= 75) return 'B';
  if (closureRate >= 50) return 'C';
  return 'D';
}

export function computeAreaRankings(
  records: SafetyRecord[]
): AreaRankingRow[] {
  const areaOrder = new Map<SafetyArea, number>(
    SAFETY_AREAS.map((area, index) => [area, index])
  );

  const rawRows = SAFETY_AREAS.map((area) => {
    const items = records.filter((r) => r.area === area);
    const total = items.length;
    const completed = items.filter((r) => r.status === 'Completed').length;
    const overdue = items.filter((r) => r.status === 'Overdue').length;
    const inProgressOrOpen = items.filter(
      (r) => r.status === 'Open' || r.status === 'In Progress'
    ).length;
    const pending = total - completed;
    const closureRate =
      total > 0 ? Math.round((completed / total) * 1000) / 10 : null;
    const grade = getAreaGrade(closureRate);

    return {
      area,
      total,
      completed,
      pending,
      inProgressOrOpen,
      overdue,
      closureRate,
      grade,
    };
  });

  rawRows.sort((a, b) => {
    if (b.total !== a.total) {
      return b.total - a.total;
    }
    if (a.total > 0 && b.total > 0) {
      const rateA = a.closureRate ?? 0;
      const rateB = b.closureRate ?? 0;
      if (rateA !== rateB) {
        return rateA - rateB;
      }
    }
    return (areaOrder.get(a.area) ?? 0) - (areaOrder.get(b.area) ?? 0);
  });

  return rawRows.map((row, idx) => ({
    ...row,
    rank: idx + 1,
  }));
}
