import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { ActionStatus, RiskLevel } from '../types/safety';

export function StatusIndicator({
  status,
  t,
}: {
  status: ActionStatus;
  t?: TranslationDict;
}) {
  const label = t ? t.statusLabels[status] : status;
  switch (status) {
    case 'Completed':
      return (
        <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>{label}</span>
        </span>
      );
    case 'In Progress':
      return (
        <span className="inline-flex items-center gap-1.5 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-800 whitespace-nowrap shrink-0">
          <Clock className="h-3.5 w-3.5 text-blue-600 shrink-0" />
          <span>{label}</span>
        </span>
      );
    case 'Overdue':
      return (
        <span className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-800 whitespace-nowrap shrink-0">
          <AlertOctagon className="h-3.5 w-3.5 text-red-600 shrink-0" />
          <span>{label}</span>
        </span>
      );
    case 'Open':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 whitespace-nowrap shrink-0">
          <CircleDot className="h-3.5 w-3.5 text-amber-600 shrink-0" />
          <span>{label}</span>
        </span>
      );
  }
}

export function RiskIndicator({
  level,
  t,
}: {
  level: RiskLevel;
  t?: TranslationDict;
}) {
  const label = t ? t.riskLabels[level] : level;
  switch (level) {
    case 'Critical':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
          <ShieldAlert className="h-3.5 w-3.5 text-red-600 shrink-0" />
          <span>{label}</span>
        </span>
      );
    case 'High':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 whitespace-nowrap shrink-0">
          <AlertTriangle className="h-3.5 w-3.5 text-orange-600 shrink-0" />
          <span>{label}</span>
        </span>
      );
    case 'Medium':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap shrink-0">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
          <span>{label}</span>
        </span>
      );
    case 'Low':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
          <CircleDot className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span>{label}</span>
        </span>
      );
  }
}
