import { Language } from '../i18n/translations';
import { ActionStatus, SafetyRecord } from '../types/safety';

function getLocaleForLang(lang: Language): string {
  if (lang === 'ch') return 'zh-CN';
  if (lang === 'mm') return 'my-MM';
  return 'th-TH';
}

/**
 * Computes Week of Month (1 to 5) from YYYY-MM-DD date string:
 * Day 1-7 => 1, Day 8-14 => 2, Day 15-21 => 3, Day 22-28 => 4, Day 29-31 => 5
 */
export function getWeekOfMonth(dateStr: string): number {
  if (!dateStr) return 1;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || isNaN(parts[2])) return 1;
  const day = parts[2];
  return Math.min(5, Math.max(1, Math.ceil(day / 7)));
}

/**
 * Computes ISO week string (e.g. "2026-W48") from YYYY-MM-DD date string.
 */
export function getIsoWeekString(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

/**
 * Computes YYYY-MM string from YYYY-MM-DD date string.
 */
export function getMonthYearString(dateStr: string): string {
  if (!dateStr || dateStr.length < 7) return '';
  return dateStr.slice(0, 7);
}

/**
 * Formats YYYY-MM-DD into a concise readable short date in the active language.
 */
export function formatDisplayDate(
  dateStr: string,
  lang: Language = 'th'
): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  try {
    return date.toLocaleDateString(getLocaleForLang(lang), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Formats YYYY-MM into localized month-year label.
 */
export function formatMonthYearLabel(
  monthYear: string,
  lang: Language = 'th'
): string {
  if (!monthYear || !monthYear.includes('-')) return monthYear;
  const [y, m] = monthYear.split('-').map(Number);
  if (isNaN(y) || isNaN(m)) return monthYear;
  const date = new Date(y, m - 1, 1);
  try {
    return date.toLocaleDateString(getLocaleForLang(lang), {
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return monthYear;
  }
}

/**
 * Determines effective status: if not Completed and dueDate < referenceToday, mark Overdue.
 */
export function computeEffectiveStatus(
  status: ActionStatus,
  dueDate: string,
  referenceDateStr = '2026-12-01'
): ActionStatus {
  if (status === 'Completed') return 'Completed';
  if (status === 'Overdue') return 'Overdue';
  if (dueDate && dueDate < referenceDateStr) {
    return 'Overdue';
  }
  return status;
}

/**
 * Generates next sequential ID like UC-2026-015.
 */
export function generateNextId(records: SafetyRecord[]): string {
  const year = new Date().getFullYear();
  let maxNum = 0;
  for (const r of records) {
    const match = r.id.match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `UC-${year}-${String(maxNum + 1).padStart(3, '0')}`;
}

export const SHEET_COLUMNS = [
  'ID',
  'Inspection Date',
  'Week',
  'Week of Month',
  'Month-Year',
  'Area',
  'Risk Category',
  'Unsafe Condition Detail',
  'Risk Level',
  'Assignee',
  'Due Date',
  'Closed Date',
  'Status',
  'Corrective Action Detail',
  'Before Image URL',
  'After Image URL',
] as const;

export function recordsToCsv(records: SafetyRecord[]): string {
  const escape = (val: string | number) => {
    const s = String(val ?? '');
    if (s.includes('"') || s.includes(',') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const header = SHEET_COLUMNS.join(',');
  const rows = records.map((r) =>
    [
      r.id,
      r.inspectionDate,
      r.week,
      r.weekOfMonth,
      r.monthYear,
      r.area,
      r.riskCategory,
      r.unsafeConditionDetail,
      r.riskLevel,
      r.assignee,
      r.dueDate,
      r.closedDate,
      r.status,
      r.correctiveActionDetail,
      r.beforeImageUrl,
      r.afterImageUrl,
    ]
      .map(escape)
      .join(',')
  );
  return '\uFEFF' + [header, ...rows].join('\n');
}
