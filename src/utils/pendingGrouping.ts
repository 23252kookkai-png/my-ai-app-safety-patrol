import { SAFETY_AREAS, SafetyArea, SafetyRecord } from '../types/safety';

export interface PendingAreaGroup {
  area: SafetyArea;
  items: SafetyRecord[];
  overdueCount: number;
}

const RISK_PRIORITY: Record<string, number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

const STATUS_PRIORITY: Record<string, number> = {
  Overdue: 3,
  Open: 2,
  'In Progress': 1,
};

export function groupPendingByArea(
  records: SafetyRecord[],
  selectedArea: 'ALL' | SafetyArea
): PendingAreaGroup[] {
  const unresolved = records.filter((r) => r.status !== 'Completed');
  const areaOrder = new Map<SafetyArea, number>(
    SAFETY_AREAS.map((area, idx) => [area, idx])
  );

  const areasToShow =
    selectedArea === 'ALL' ? SAFETY_AREAS : [selectedArea];

  const groups: PendingAreaGroup[] = areasToShow
    .map((area) => {
      const items = unresolved
        .filter((r) => r.area === area)
        .sort((a, b) => {
          const statusDiff =
            (STATUS_PRIORITY[b.status] || 0) - (STATUS_PRIORITY[a.status] || 0);
          if (statusDiff !== 0) return statusDiff;
          const riskDiff =
            (RISK_PRIORITY[b.riskLevel] || 0) - (RISK_PRIORITY[a.riskLevel] || 0);
          if (riskDiff !== 0) return riskDiff;
          return a.dueDate.localeCompare(b.dueDate);
        });
      const overdueCount = items.filter((r) => r.status === 'Overdue').length;
      return {
        area,
        items,
        overdueCount,
      };
    })
    .filter((group) => group.items.length > 0);

  groups.sort((a, b) => {
    if (b.items.length !== a.items.length) {
      return b.items.length - a.items.length;
    }
    if (b.overdueCount !== a.overdueCount) {
      return b.overdueCount - a.overdueCount;
    }
    return (areaOrder.get(a.area) ?? 0) - (areaOrder.get(b.area) ?? 0);
  });

  return groups;
}
