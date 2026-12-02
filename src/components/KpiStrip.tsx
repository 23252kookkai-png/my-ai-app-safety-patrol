import {
  AlertOctagon,
  CheckCircle2,
  ClipboardList,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { TranslationDict } from '../i18n/translations';

interface KpiStripProps {
  total: number;
  completed: number;
  inProgressOrOpen: number;
  overdue: number;
  closureRate: number;
  onQuickStatusFilter?: (
    status: 'ALL' | 'Completed' | 'In Progress' | 'Overdue'
  ) => void;
  t: TranslationDict;
}

export function KpiStrip({
  total,
  completed,
  inProgressOrOpen,
  overdue,
  closureRate,
  onQuickStatusFilter,
  t,
}: KpiStripProps) {
  const cards = [
    {
      label: t.kpi.totalLabel,
      sublabel: t.kpi.totalSub,
      value: total,
      unit: t.kpi.unitItems,
      icon: ClipboardList,
      tone: 'text-slate-900',
      iconTone: 'text-slate-600',
      onClick: () => onQuickStatusFilter?.('ALL'),
    },
    {
      label: t.kpi.completedLabel,
      sublabel: t.kpi.completedSub,
      value: completed,
      unit: t.kpi.unitItems,
      icon: CheckCircle2,
      tone: 'text-emerald-700',
      iconTone: 'text-emerald-600',
      onClick: () => onQuickStatusFilter?.('Completed'),
    },
    {
      label: t.kpi.inProgressLabel,
      sublabel: t.kpi.inProgressSub,
      value: inProgressOrOpen,
      unit: t.kpi.unitItems,
      icon: Clock,
      tone: 'text-blue-700',
      iconTone: 'text-blue-600',
      onClick: () => onQuickStatusFilter?.('In Progress'),
    },
    {
      label: t.kpi.overdueLabel,
      sublabel: t.kpi.overdueSub,
      value: overdue,
      unit: t.kpi.unitItems,
      icon: AlertOctagon,
      tone: overdue > 0 ? 'text-red-700' : 'text-slate-700',
      iconTone: overdue > 0 ? 'text-red-600' : 'text-slate-400',
      onClick: () => onQuickStatusFilter?.('Overdue'),
    },
    {
      label: t.kpi.closureRateLabel,
      sublabel: t.kpi.closureRateSub,
      value: `${closureRate.toFixed(1)}%`,
      unit: `${completed}/${total}`,
      icon: TrendingUp,
      tone: closureRate >= 75 ? 'text-emerald-700' : 'text-slate-900',
      iconTone: closureRate >= 75 ? 'text-emerald-600' : 'text-blue-600',
      onClick: undefined,
    },
  ];

  return (
    <section
      aria-label={t.kpi.totalLabel}
      className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const interactive = Boolean(card.onClick);
        return (
          <button
            key={card.label}
            type="button"
            onClick={card.onClick}
            disabled={!interactive}
            className={`text-left bg-white border border-slate-200 rounded-xl p-4 transition-colors ${
              interactive
                ? 'hover:border-slate-300 hover:bg-slate-50/60 cursor-pointer'
                : 'cursor-default'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-700 truncate">
                  {card.label}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {card.sublabel}
                </div>
              </div>
              <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${card.iconTone}`} />
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span
                className={`text-2xl sm:text-3xl font-bold tracking-tight font-mono-tabular ${card.tone}`}
              >
                {card.value}
              </span>
              <span className="text-xs text-slate-500 font-mono-tabular">
                {card.unit}
              </span>
            </div>
          </button>
        );
      })}
    </section>
  );
}
