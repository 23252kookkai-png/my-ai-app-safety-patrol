export type SafetyArea =
  | '1. WH A'
  | '2. ATE'
  | '3. UV'
  | '4. PVC'
  | '5. Other';

export const SAFETY_AREAS: SafetyArea[] = [
  '1. WH A',
  '2. ATE',
  '3. UV',
  '4. PVC',
  '5. Other',
];

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export const RISK_LEVELS: RiskLevel[] = ['Low', 'Medium', 'High', 'Critical'];

export type ActionStatus = 'Open' | 'In Progress' | 'Completed' | 'Overdue';

export const ACTION_STATUSES: ActionStatus[] = [
  'Open',
  'In Progress',
  'Completed',
  'Overdue',
];

export type RiskCategory =
  | 'Housekeeping & Walkway'
  | 'Machine Guarding'
  | 'Chemical & Hazardous Material'
  | 'Electrical Safety'
  | 'Fire & Emergency'
  | 'Ergonomics & PPE'
  | 'Other';

export const RISK_CATEGORIES: RiskCategory[] = [
  'Housekeeping & Walkway',
  'Machine Guarding',
  'Chemical & Hazardous Material',
  'Electrical Safety',
  'Fire & Emergency',
  'Ergonomics & PPE',
  'Other',
];

export interface SafetyRecord {
  id: string;
  inspectionDate: string; // YYYY-MM-DD
  week: string; // YYYY-Www e.g. 2026-W48
  monthYear: string; // YYYY-MM e.g. 2026-11
  area: SafetyArea;
  riskCategory: string;
  unsafeConditionDetail: string;
  riskLevel: RiskLevel;
  assignee: string;
  dueDate: string; // YYYY-MM-DD
  closedDate: string; // YYYY-MM-DD or ''
  status: ActionStatus;
  correctiveActionDetail: string;
  beforeImageUrl: string;
  afterImageUrl: string;
}

export type TimeViewMode = 'all' | 'weekly' | 'monthly';

export type SortField =
  | 'id'
  | 'inspectionDate'
  | 'area'
  | 'riskLevel'
  | 'dueDate'
  | 'status';

export type SortDirection = 'asc' | 'desc';

export interface FilterState {
  timeMode: TimeViewMode;
  selectedWeek: string; // 'ALL' or '2026-W48'
  selectedMonth: string; // 'ALL' or '2026-11'
  area: 'ALL' | SafetyArea;
  status: 'ALL' | ActionStatus;
  riskLevel: 'ALL' | RiskLevel;
  searchQuery: string;
}

export interface SheetConnectionConfig {
  mode: 'local' | 'apps_script';
  webAppUrl: string;
  sheetName: string;
  lastSyncedAt: string | null;
}

export type ActiveTab = 'overview' | 'records' | 'gallery' | 'setup';
