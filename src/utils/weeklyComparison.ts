import {
  RISK_LEVELS,
  SAFETY_AREAS,
  SafetyArea,
  SafetyRecord,
} from '../types/safety';
import { getMonthYearString, getWeekOfMonth } from './dateUtils';

export interface WeekPeriod {
  monthYear: string; // YYYY-MM
  weekOfMonth: number; // 1..5
}

export interface KpiComparisonMetric {
  current: number;
  previous: number;
  delta: number;
  percentChange: number; // rounded integer percentage
}

export interface WeeklyAreaComparison {
  area: SafetyArea;
  previousCount: number;
  currentCount: number;
  delta: number;
}

export interface WeeklyComparisonData {
  currentPeriod: WeekPeriod;
  previousPeriod: WeekPeriod;
  newIssues: KpiComparisonMetric;
  completedIssues: KpiComparisonMetric;
  totalUnresolved: KpiComparisonMetric;
  overdueIssues: KpiComparisonMetric;
  areaComparisons: WeeklyAreaComparison[];
  newIssuesList: SafetyRecord[];
  unresolvedIssuesList: SafetyRecord[];
}

const RISK_PRIORITY: Record<string, number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

function daysInMonth(year: number, month1To12: number): number {
  return new Date(Date.UTC(year, month1To12, 0)).getUTCDate();
}

export function getLastWeekOfMonth(monthYear: string): number {
  const [y, m] = monthYear.split('-').map(Number);
  if (isNaN(y) || isNaN(m)) return 4;
  return daysInMonth(y, m) >= 29 ? 5 : 4;
}

/**
 * Returns the end-of-week YYYY-MM-DD boundary for a given (monthYear, weekOfMonth).
 * Week 1: day 7, Week 2: day 14, Week 3: day 21, Week 4: day 28, Week 5: last day of month.
 */
export function getWeekEndDate(period: WeekPeriod): string {
  const [y, m] = period.monthYear.split('-').map(Number);
  if (isNaN(y) || isNaN(m)) return '9999-12-31';
  const maxDay = daysInMonth(y, m);
  const endDay =
    period.weekOfMonth >= 5
      ? maxDay
      : Math.min(maxDay, period.weekOfMonth * 7);
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(endDay).padStart(2, '0')}`;
}

/**
 * Computes the calendar previous week for comparison:
 * - If week > 1 -> (same month, week - 1)
 * - If week === 1 -> (previous month, last week of previous month)
 */
export function getPreviousWeekPeriod(period: WeekPeriod): WeekPeriod {
  if (period.weekOfMonth > 1) {
    return {
      monthYear: period.monthYear,
      weekOfMonth: period.weekOfMonth - 1,
    };
  }
  const [y, m] = period.monthYear.split('-').map(Number);
  if (isNaN(y) || isNaN(m)) {
    return { monthYear: period.monthYear, weekOfMonth: 1 };
  }
  const prevDate = new Date(Date.UTC(y, m - 2, 1));
  const prevMonthYear = `${prevDate.getUTCFullYear()}-${String(
    prevDate.getUTCMonth() + 1
  ).padStart(2, '0')}`;
  return {
    monthYear: prevMonthYear,
    weekOfMonth: getLastWeekOfMonth(prevMonthYear),
  };
}

/**
 * Finds the latest (monthYear, weekOfMonth) that has inspection or closure activity,
 * falling back to current month & week of month if dataset is empty.
 */
export function getLatestActiveWeekPeriod(
  records: SafetyRecord[]
): WeekPeriod {
  if (records.length === 0) {
    const today = new Date().toISOString().slice(0, 10);
    return {
      monthYear: getMonthYearString(today),
      weekOfMonth: getWeekOfMonth(today),
    };
  }

  let best: WeekPeriod | null = null;
  for (const r of records) {
    if (!r.monthYear) continue;
    const candidate: WeekPeriod = {
      monthYear: r.monthYear,
      weekOfMonth: r.weekOfMonth || getWeekOfMonth(r.inspectionDate),
    };
    if (
      !best ||
      candidate.monthYear > best.monthYear ||
      (candidate.monthYear === best.monthYear &&
        candidate.weekOfMonth > best.weekOfMonth)
    ) {
      best = candidate;
    }
  }

  if (best) return best;
  const today = new Date().toISOString().slice(0, 10);
  return {
    monthYear: getMonthYearString(today),
    weekOfMonth: getWeekOfMonth(today),
  };
}

function buildMetric(current: number, previous: number): KpiComparisonMetric {
  const delta = current - previous;
  let percentChange = 0;
  if (previous === 0) {
    percentChange = current === 0 ? 0 : 100;
  } else {
    percentChange = Math.round((delta / previous) * 100);
  }
  return { current, previous, delta, percentChange };
}

function isCompletedInPeriod(r: SafetyRecord, period: WeekPeriod): boolean {
  if (r.status !== 'Completed') return false;
  if (r.closedDate) {
    return (
      getMonthYearString(r.closedDate) === period.monthYear &&
      getWeekOfMonth(r.closedDate) === period.weekOfMonth
    );
  }
  return (
    r.monthYear === period.monthYear && r.weekOfMonth === period.weekOfMonth
  );
}

/**
 * Computes full Week-over-Week comparison analytics for WeeklyComparisonView & PrintableWeeklyBriefing.
 */
export function computeWeeklyComparison(
  records: SafetyRecord[],
  selectedPeriod: WeekPeriod
): WeeklyComparisonData {
  const previousPeriod = getPreviousWeekPeriod(selectedPeriod);
  const prevEndDate = getWeekEndDate(previousPeriod);

  const currentFound = records.filter(
    (r) =>
      r.monthYear === selectedPeriod.monthYear &&
      r.weekOfMonth === selectedPeriod.weekOfMonth
  );
  const previousFound = records.filter(
    (r) =>
      r.monthYear === previousPeriod.monthYear &&
      r.weekOfMonth === previousPeriod.weekOfMonth
  );

  const currentCompletedCount = records.filter((r) =>
    isCompletedInPeriod(r, selectedPeriod)
  ).length;
  const previousCompletedCount = records.filter((r) =>
    isCompletedInPeriod(r, previousPeriod)
  ).length;

  // Current unresolved & overdue totals up to present
  const currentUnresolved = records.filter((r) => r.status !== 'Completed');
  const currentOverdueCount = records.filter(
    (r) => r.status === 'Overdue'
  ).length;

  // Snapshot as of end of previous week for fair WoW comparison
  const prevSnapshotUnresolved = records.filter((r) => {
    if (!r.inspectionDate || r.inspectionDate > prevEndDate) return false;
    if (r.status === 'Completed') {
      if (!r.closedDate) return false;
      return r.closedDate > prevEndDate;
    }
    return true;
  });
  const prevSnapshotOverdueCount = prevSnapshotUnresolved.filter(
    (r) => Boolean(r.dueDate) && r.dueDate < prevEndDate
  ).length;

  const areaComparisons: WeeklyAreaComparison[] = SAFETY_AREAS.map((area) => {
    const previousCount = previousFound.filter((r) => r.area === area).length;
    const currentCount = currentFound.filter((r) => r.area === area).length;
    return {
      area,
      previousCount,
      currentCount,
      delta: currentCount - previousCount,
    };
  });

  // Section A: New issues this week sorted by Risk Priority desc, then Inspection Date desc
  const newIssuesList = [...currentFound].sort((a, b) => {
    const riskDiff =
      (RISK_PRIORITY[b.riskLevel] || 0) - (RISK_PRIORITY[a.riskLevel] || 0);
    if (riskDiff !== 0) return riskDiff;
    return b.inspectionDate.localeCompare(a.inspectionDate);
  });

  // Section B: All unresolved issues sorted by Overdue first, then Risk (Critical/High first), then earliest Due Date
  const unresolvedIssuesList = [...currentUnresolved].sort((a, b) => {
    const aOver = a.status === 'Overdue' ? 1 : 0;
    const bOver = b.status === 'Overdue' ? 1 : 0;
    if (bOver !== aOver) return bOver - aOver;

    const riskDiff =
      (RISK_PRIORITY[b.riskLevel] || 0) - (RISK_PRIORITY[a.riskLevel] || 0);
    if (riskDiff !== 0) return riskDiff;

    const dueCmp = (a.dueDate || '9999-12-31').localeCompare(
      b.dueDate || '9999-12-31'
    );
    if (dueCmp !== 0) return dueCmp;

    return a.id.localeCompare(b.id);
  });

  // Keep RISK_LEVELS referenced cleanly if needed
  void RISK_LEVELS;

  return {
    currentPeriod: selectedPeriod,
    previousPeriod,
    newIssues: buildMetric(currentFound.length, previousFound.length),
    completedIssues: buildMetric(currentCompletedCount, previousCompletedCount),
    totalUnresolved: buildMetric(
      currentUnresolved.length,
      prevSnapshotUnresolved.length
    ),
    overdueIssues: buildMetric(currentOverdueCount, prevSnapshotOverdueCount),
    areaComparisons,
    newIssuesList,
    unresolvedIssuesList,
  };
}
