import { ActionStatus, RiskLevel } from '../types/safety';

export const SLA_DAYS_BY_RISK: Record<RiskLevel, number> = {
  Critical: 0,
  High: 3,
  Medium: 7,
  Low: 15,
};

/**
 * Adds calendar days to YYYY-MM-DD cleanly in UTC without timezone drift.
 */
export function addCalendarDays(dateStr: string, days: number): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const utcMs =
    Date.UTC(parts[0], parts[1] - 1, parts[2]) + days * 86400000;
  const dt = new Date(utcMs);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Computes automatic SLA Due Date from inspectionDate and riskLevel:
 * Critical -> +0 days (same day)
 * High     -> +3 calendar days
 * Medium   -> +7 calendar days
 * Low      -> +15 calendar days
 */
export function computeSlaDueDate(
  inspectionDate: string,
  riskLevel: RiskLevel
): string {
  const days = SLA_DAYS_BY_RISK[riskLevel] ?? 7;
  return addCalendarDays(inspectionDate, days);
}

/**
 * Computes exact calendar days overdue if not Completed and dueDate < today.
 */
export function getOverdueDays(
  dueDate: string,
  status: ActionStatus,
  referenceDateStr = new Date().toISOString().slice(0, 10)
): number {
  if (status === 'Completed' || !dueDate) return 0;
  const dueParts = dueDate.split('-').map(Number);
  const refParts = referenceDateStr.split('-').map(Number);
  if (
    dueParts.length !== 3 ||
    dueParts.some(isNaN) ||
    refParts.length !== 3 ||
    refParts.some(isNaN)
  ) {
    return 0;
  }
  const dueMs = Date.UTC(dueParts[0], dueParts[1] - 1, dueParts[2]);
  const refMs = Date.UTC(refParts[0], refParts[1] - 1, refParts[2]);
  const diffDays = Math.floor((refMs - dueMs) / 86400000);
  return diffDays > 0 ? diffDays : 0;
}

/**
 * Escalation tier based on calendar days overdue:
 * 0 -> Not past due date
 * 1 -> Overdue 1-3 days (Written notice #1 + Department Head)
 * 2 -> Overdue >= 4 days (Written notice #2 + Factory Manager / Executive)
 */
export function getEscalationTier(overdueDays: number): 0 | 1 | 2 {
  if (overdueDays <= 0) return 0;
  if (overdueDays <= 3) return 1;
  return 2;
}
