import { Language, TranslationDict } from '../i18n/translations';

interface PrintablePolicyViewProps {
  lang: Language;
  t: TranslationDict;
}

const COMPANY_LOGO_SRC = '/assets/aistudio/______1_9987d73f.jpg';
const COMPANY_NAME_ZH = '邦弗特新材料（泰国）有限公司';
const COMPANY_NAME_EN = 'Banfert New Material (Thailand) Co.,Ltd.';

export function PrintablePolicyView({ lang, t }: PrintablePolicyViewProps) {
  const { policy } = t;
  const localeStr = lang === 'ch' ? 'zh-CN' : lang === 'mm' ? 'my-MM' : 'th-TH';
  const generatedTime = new Date().toLocaleString(localeStr);

  return (
    <section
      aria-label={policy.title}
      className="hidden print:block bg-white text-slate-900 w-full text-[11px] leading-snug"
    >
      {/* Official Header Banner */}
      <div className="border-t-4 border-t-[#B91C1C] border-b-2 border-b-[#1B3B6F] pt-2 pb-2.5 mb-3 flex items-start justify-between gap-4 print-avoid-break">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <img
              src={COMPANY_LOGO_SRC}
              alt={COMPANY_NAME_EN}
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain shrink-0"
            />
            <div className="text-[10px]">
              <span className="font-bold text-[#1B3B6F]">
                {COMPANY_NAME_ZH}
              </span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="font-medium text-slate-700">
                {COMPANY_NAME_EN}
              </span>
            </div>
          </div>
          <div className="text-[10px] font-bold text-[#B91C1C]">
            {policy.docBadge}
          </div>
          <h1 className="text-sm font-bold text-[#1B3B6F]">{policy.title}</h1>
          <p className="text-[10px] text-slate-600">{policy.subtitle}</p>
        </div>

        <div className="text-right text-[10px] text-slate-600 shrink-0">
          <div>
            <strong>{t.printReport.generatedAtLabel}</strong>{' '}
            <span className="font-mono-tabular">{generatedTime}</span>
          </div>
        </div>
      </div>

      {/* Section 1 */}
      <div className="mb-3 print-avoid-break">
        <h2 className="text-xs font-bold text-[#1B3B6F] mb-1.5">
          {policy.sec1Title}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {policy.sec1Items.map((item, idx) => (
            <div
              key={idx}
              className="border border-slate-300 rounded p-2 bg-slate-50/60 flex items-start gap-1.5"
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#1B3B6F] text-white text-[9px] font-bold font-mono-tabular shrink-0">
                {idx + 1}
              </span>
              <span className="text-[10px] text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: SLA Table */}
      <div className="mb-3 print-avoid-break">
        <h2 className="text-xs font-bold text-[#1B3B6F] mb-1.5">
          {policy.sec2Title}
        </h2>
        <table className="print-table border border-slate-300 text-[10px]">
          <thead>
            <tr className="bg-[#1B3B6F] text-white">
              <th className="py-1.5 px-2.5 text-left border border-slate-300">
                {policy.sec2ColRisk}
              </th>
              <th className="py-1.5 px-2.5 text-left border border-slate-300">
                {policy.sec2ColSla}
              </th>
              <th className="py-1.5 px-2.5 text-left border border-slate-300">
                {policy.sec2ColAction}
              </th>
            </tr>
          </thead>
          <tbody>
            {policy.sec2Rows.map((row) => (
              <tr
                key={row.level}
                className={row.level === 'Critical' ? 'bg-red-50/60' : ''}
              >
                <td className="py-1.5 px-2.5 border border-slate-300 font-semibold whitespace-nowrap">
                  {row.levelLabel}
                </td>
                <td
                  className={`py-1.5 px-2.5 border border-slate-300 font-mono-tabular whitespace-nowrap ${
                    row.level === 'Critical'
                      ? 'font-bold text-[#B91C1C]'
                      : 'font-semibold text-slate-800'
                  }`}
                >
                  {row.slaText}
                </td>
                <td className="py-1.5 px-2.5 border border-slate-300 text-slate-800">
                  {row.actionText}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-1.5 border border-amber-300 bg-amber-50 rounded px-2.5 py-1.5 text-[9.5px] text-amber-900">
          {policy.sec2Note}
        </div>
      </div>

      {/* Section 3 & 4 Side by Side */}
      <div className="mb-3 print-avoid-break">
        <h2 className="text-xs font-bold text-[#1B3B6F] mb-1.5">
          {policy.sec3Title}
        </h2>
        <div className="grid grid-cols-4 gap-2 mb-2">
          {policy.sec3Steps.map((stepObj, idx) => (
            <div
              key={idx}
              className={`border rounded p-2 ${
                idx >= 2
                  ? 'border-red-300 bg-red-50/40'
                  : 'border-slate-300 bg-white'
              }`}
            >
              <div
                className={`text-[9px] font-bold mb-0.5 ${
                  idx >= 2 ? 'text-[#B91C1C]' : 'text-[#1B3B6F]'
                }`}
              >
                {stepObj.step}
              </div>
              <div className="text-[10px] font-bold text-slate-900 mb-0.5">
                {stepObj.title}
              </div>
              <div className="text-[9.5px] text-slate-700">{stepObj.desc}</div>
            </div>
          ))}
        </div>
        <div className="border border-blue-300 bg-blue-50/60 rounded px-2.5 py-1.5 text-[10px] font-medium text-[#1B3B6F]">
          {policy.sec3ClosureRule}
        </div>
      </div>

      <div className="mb-4 print-avoid-break">
        <h2 className="text-xs font-bold text-[#1B3B6F] mb-1">
          {policy.sec4Title}
        </h2>
        <div className="border border-slate-300 rounded px-2.5 py-1.5 text-[10px] text-slate-800 bg-slate-50/50">
          {policy.sec4Desc}
        </div>
      </div>

      {/* Sign-off Footer */}
      <div className="pt-3 border-t border-slate-300 flex items-end justify-between text-[10px] text-slate-600 print-avoid-break">
        <div className="font-semibold text-[#1B3B6F]">
          {policy.footerSignLabel}
        </div>
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="h-5 border-b border-slate-400 w-36 mb-1" />
            <div>{t.printReport.sigApprover}</div>
          </div>
          <div className="text-center">
            <div className="h-5 border-b border-slate-400 w-32 mb-1" />
            <div>{t.printReport.sigDateLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
