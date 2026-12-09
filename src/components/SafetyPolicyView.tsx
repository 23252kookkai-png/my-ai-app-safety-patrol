import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Printer,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { TranslationDict } from '../i18n/translations';

interface SafetyPolicyViewProps {
  onPrintPolicy: () => void;
  t: TranslationDict;
}

const COMPANY_LOGO_SRC = '/assets/aistudio/______1_9987d73f.jpg';
const COMPANY_NAME_ZH = '邦弗特新材料（泰国）有限公司';
const COMPANY_NAME_EN = 'Banfert New Material (Thailand) Co.,Ltd.';

export function SafetyPolicyView({ onPrintPolicy, t }: SafetyPolicyViewProps) {
  const { policy } = t;

  const getRiskRowStyle = (level: 'Critical' | 'High' | 'Medium' | 'Low') => {
    switch (level) {
      case 'Critical':
        return {
          rowBg: 'bg-red-50/70',
          badge: 'bg-[#B91C1C] text-white border border-[#B91C1C]',
          slaText: 'text-[#B91C1C] font-bold',
          icon: ShieldAlert,
        };
      case 'High':
        return {
          rowBg: 'bg-orange-50/40',
          badge: 'bg-orange-100 text-orange-800 border border-orange-200',
          slaText: 'text-orange-800 font-semibold',
          icon: AlertTriangle,
        };
      case 'Medium':
        return {
          rowBg: 'bg-amber-50/30',
          badge: 'bg-amber-100 text-amber-800 border border-amber-200',
          slaText: 'text-amber-800 font-semibold',
          icon: Clock,
        };
      case 'Low':
      default:
        return {
          rowBg: 'bg-white',
          badge: 'bg-slate-100 text-slate-700 border border-slate-200',
          slaText: 'text-slate-700 font-semibold',
          icon: CheckCircle2,
        };
    }
  };

  return (
    <section className="space-y-5 max-w-5xl mx-auto">
      {/* Official Announcement Header Card */}
      <div className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#B91C1C] via-[#B91C1C] to-[#1B3B6F]" />
        <div className="p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-blue-100">
            <div className="space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src={COMPANY_LOGO_SRC}
                  alt={COMPANY_NAME_EN}
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain shrink-0"
                />
                <div className="text-xs leading-snug">
                  <span className="font-bold text-[#1B3B6F]">
                    {COMPANY_NAME_ZH}
                  </span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span className="font-medium text-slate-600">
                    {COMPANY_NAME_EN}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#B91C1C]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>{policy.docBadge}</span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-[#1B3B6F] leading-snug">
                {policy.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                {policy.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onPrintPolicy}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B91C1C] text-xs sm:text-sm font-medium text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <Printer className="h-4 w-4 shrink-0" />
              <span>{policy.printPolicyBtn}</span>
            </button>
          </div>

          {/* Section 1: Duties & Cooperation */}
          <div className="space-y-3 pt-1">
            <h3 className="text-sm sm:text-base font-bold text-[#1B3B6F] flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-[#B91C1C] shrink-0" />
              <span>{policy.sec1Title}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {policy.sec1Items.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-blue-100 bg-blue-50/40 p-3.5 flex items-start gap-2.5"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#1B3B6F] text-white text-xs font-bold font-mono-tabular shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: SLA Table */}
          <div className="space-y-3 pt-3 border-t border-blue-100">
            <h3 className="text-sm sm:text-base font-bold text-[#1B3B6F] flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#B91C1C] shrink-0" />
              <span>{policy.sec2Title}</span>
            </h3>

            <div className="overflow-x-auto rounded-lg border border-blue-100">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1B3B6F] text-white text-xs font-semibold">
                    <th className="py-2.5 px-4 whitespace-nowrap">
                      {policy.sec2ColRisk}
                    </th>
                    <th className="py-2.5 px-4 whitespace-nowrap">
                      {policy.sec2ColSla}
                    </th>
                    <th className="py-2.5 px-4">{policy.sec2ColAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px]">
                  {policy.sec2Rows.map((row) => {
                    const style = getRiskRowStyle(row.level);
                    const Icon = style.icon;
                    return (
                      <tr key={row.level} className={style.rowBg}>
                        <td className="py-3 px-4 align-top whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${style.badge}`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span>{row.levelLabel}</span>
                          </span>
                        </td>
                        <td
                          className={`py-3 px-4 align-top whitespace-nowrap font-mono-tabular ${style.slaText}`}
                        >
                          {row.slaText}
                        </td>
                        <td className="py-3 px-4 align-top text-slate-700 leading-relaxed">
                          {row.actionText}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 leading-relaxed">
              {policy.sec2Note}
            </div>
          </div>

          {/* Section 3: Escalation & Disciplinary Measures */}
          <div className="space-y-3 pt-3 border-t border-blue-100">
            <h3 className="text-sm sm:text-base font-bold text-[#1B3B6F] flex items-center gap-2">
              <AlertOctagon className="h-4 w-4 text-[#B91C1C] shrink-0" />
              <span>{policy.sec3Title}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {policy.sec3Steps.map((stepObj, idx) => {
                const isSevere = idx >= 2;
                return (
                  <div
                    key={idx}
                    className={`rounded-lg border p-4 space-y-1.5 ${
                      isSevere
                        ? 'border-red-200 bg-red-50/50'
                        : 'border-blue-100 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[11px] font-bold ${
                          isSevere
                            ? 'bg-[#B91C1C] text-white'
                            : 'bg-[#1B3B6F] text-white'
                        }`}
                      >
                        {stepObj.step}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 pt-0.5">
                      {stepObj.title}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {stepObj.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-[13px] text-[#1B3B6F] font-medium leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-[#1B3B6F] shrink-0 mt-0.5" />
              <span>{policy.sec3ClosureRule}</span>
            </div>
          </div>

          {/* Section 4: Progress Reporting */}
          <div className="space-y-2 pt-3 border-t border-blue-100">
            <h3 className="text-sm sm:text-base font-bold text-[#1B3B6F] flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#B91C1C] shrink-0" />
              <span>{policy.sec4Title}</span>
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3">
              {policy.sec4Desc}
            </p>
          </div>

          {/* Official Footer */}
          <div className="pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span className="font-medium text-[#1B3B6F]">
              {policy.footerSignLabel}
            </span>
            <span className="font-mono-tabular">SafeTrack EHS Policy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
