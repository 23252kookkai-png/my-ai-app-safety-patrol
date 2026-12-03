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

export const WEEKS_OF_MONTH = [1, 2, 3, 4, 5] as const;

export interface SafetyRecord {
  id: string;
  inspectionDate: string; // YYYY-MM-DD
  week: string; // YYYY-Www e.g. 2026-W48
  weekOfMonth: number; // 1 to 5 (Day 1-7 => 1, 8-14 => 2, 15-21 => 3, 22-28 => 4, 29-31 => 5)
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
  selectedWeekOfMonth: 'ALL' | number; // 'ALL' or 1..5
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

export type AuthProvider = 'passcode' | 'line' | 'wechat' | 'qq';

export interface AuthUser {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  provider: AuthProvider;
  loggedInAt: string;
}

export interface OAuthConfig {
  lineClientId: string;
  wechatAppId: string;
  qqAppId: string;
  redirectUri: string;
  fallbackPasscode: string;
}

export type PrintTimeMode = 'all' | 'weekly' | 'monthly';
export type PrintStatusScope = 'ALL' | 'UNRESOLVED' | 'COMPLETED';

export interface PrintFilterConfig {
  timeMode: PrintTimeMode;
  selectedMonth: string; // 'ALL' or 'YYYY-MM'
  selectedWeekOfMonth: 'ALL' | number; // 'ALL' or 1..5
  statusScope: PrintStatusScope;
  area: 'ALL' | SafetyArea;
}
