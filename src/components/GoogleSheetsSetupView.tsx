import { useState } from 'react';
import {
  Check,
  Copy,
  Database,
  Download,
  ExternalLink,
  Loader2,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { APPS_SCRIPT_CODE } from '../data/seedData';
import { Language, TranslationDict } from '../i18n/translations';
import { SheetConnectionConfig } from '../types/safety';
import { SHEET_COLUMNS } from '../utils/dateUtils';

interface GoogleSheetsSetupViewProps {
  config: SheetConnectionConfig;
  recordCount: number;
  syncing: boolean;
  syncError: string | null;
  onSaveConfig: (next: SheetConnectionConfig) => Promise<void>;
  onSyncNow: () => Promise<void>;
  onExportCsv: () => void;
  onResetDemoData: () => void;
  lang: Language;
  t: TranslationDict;
}

export function GoogleSheetsSetupView({
  config,
  recordCount,
  syncing,
  syncError,
  onSaveConfig,
  onSyncNow,
  onExportCsv,
  onResetDemoData,
  lang,
  t,
}: GoogleSheetsSetupViewProps) {
  const [urlInput, setUrlInput] = useState(config.webAppUrl);
  const [copiedHeaders, setCopiedHeaders] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleCopyHeaders = async () => {
    await navigator.clipboard.writeText(SHEET_COLUMNS.join('\t'));
    setCopiedHeaders(true);
    setTimeout(() => setCopiedHeaders(false), 2000);
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(APPS_SCRIPT_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleConnectAppsScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    await onSaveConfig({
      ...config,
      mode: 'apps_script',
      webAppUrl: urlInput.trim(),
    });
  };

  const handleSwitchLocal = async () => {
    await onSaveConfig({
      ...config,
      mode: 'local',
    });
  };

  const localeStr = lang === 'ch' ? 'zh-CN' : lang === 'mm' ? 'my-MM' : 'th-TH';

  return (
    <div className="space-y-6 max-w-5xl">
      <section className="bg-white/95 border border-blue-100 rounded-xl p-5 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-blue-100">
          <div>
            <h2 className="text-base font-bold text-[#1B3B6F]">
              {t.setup.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.setup.subtitle}</p>
          </div>

          <div className="inline-flex p-1 bg-blue-50/80 border border-blue-100 rounded-lg shrink-0 self-start">
            <button
              type="button"
              onClick={handleSwitchLocal}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                config.mode === 'local'
                  ? 'bg-[#1B3B6F] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B3B6F]'
              }`}
            >
              {t.setup.modeLocal}
            </button>
            <button
              type="button"
              onClick={() => {
                if (urlInput.trim()) {
                  onSaveConfig({
                    ...config,
                    mode: 'apps_script',
                    webAppUrl: urlInput.trim(),
                  });
                }
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                config.mode === 'apps_script'
                  ? 'bg-[#1B3B6F] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1B3B6F]'
              }`}
            >
              {t.setup.modeSheets}
            </button>
          </div>
        </div>

        <form onSubmit={handleConnectAppsScript} className="space-y-3">
          <label
            htmlFor="apps-script-url"
            className="block text-xs font-semibold text-slate-700"
          >
            {t.setup.urlLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="apps-script-url"
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://script.google.com/macros/s/AKfycb.../exec"
              className="flex-1 h-10 rounded-lg border border-slate-200 px-3 text-xs sm:text-sm font-mono-tabular text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
            <button
              type="submit"
              disabled={syncing || !urlInput.trim()}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-[#1B3B6F] text-xs sm:text-sm font-medium text-white hover:bg-[#152E58] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {syncing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Database className="h-4 w-4" />
              )}
              <span>{t.setup.connectSyncBtn}</span>
            </button>
            {config.mode === 'apps_script' && config.webAppUrl && (
              <button
                type="button"
                onClick={onSyncNow}
                disabled={syncing}
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg border border-blue-200 bg-white text-xs sm:text-sm font-medium text-[#1B3B6F] hover:bg-blue-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`}
                />
                <span>{t.setup.pullLatestBtn}</span>
              </button>
            )}
          </div>
        </form>

        {syncError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
            <strong>{t.setup.errorPrefix}</strong> {syncError}
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div className="space-y-0.5">
            <div>
              {t.setup.currentStatusLabel}{' '}
              <strong className="text-slate-900">
                {config.mode === 'apps_script' && config.webAppUrl
                  ? t.setup.statusSheetsLive
                  : t.setup.statusLocal}
              </strong>
            </div>
            <div className="font-mono-tabular text-slate-500">
              {t.setup.recordCountPrefix(recordCount)}
              {config.lastSyncedAt &&
                ` · ${t.setup.lastSyncedPrefix} ${new Date(config.lastSyncedAt).toLocaleString(localeStr)}`}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50"
            >
              <Download className="h-3.5 w-3.5" />
              {t.setup.exportCsvBtn}
            </button>

            {config.mode === 'local' && (
              <>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-white text-xs font-medium text-[#B91C1C] hover:bg-red-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t.setup.resetDemoBtn}
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDemoData();
                        setConfirmReset(false);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-[#B91C1C] text-xs font-medium text-white hover:bg-[#991B1B]"
                    >
                      {t.setup.confirmResetBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1.5 rounded-lg border border-blue-200 text-xs text-[#1B3B6F] hover:bg-blue-50"
                    >
                      {t.setup.cancelBtn}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white/95 border border-blue-100 rounded-xl p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#1B3B6F]">
              {t.setup.guideTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.setup.guideSubtitle}
            </p>
          </div>
          <a
            href="https://sheets.new"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 text-xs font-medium text-[#1B3B6F] hover:bg-blue-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {t.setup.createSheetBtn}
          </a>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
          <li className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-slate-900">
              {t.setup.step1Title}
            </div>
            <p className="text-slate-600 leading-relaxed">
              {t.setup.step1Desc}
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-slate-900">
              {t.setup.step2Title}
            </div>
            <p className="text-slate-600 leading-relaxed">
              {t.setup.step2Desc}
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-slate-900">
              {t.setup.step3Title}
            </div>
            <p className="text-slate-600 leading-relaxed">
              {t.setup.step3Desc}
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-slate-900">
              {t.setup.step4Title}
            </div>
            <p className="text-slate-600 leading-relaxed">
              {t.setup.step4Desc}
            </p>
          </li>
        </ol>

        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-800">
              {t.setup.scriptTitle}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B3B6F] text-xs font-medium text-white hover:bg-[#152E58]"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{t.setup.copiedCode}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.setup.copyCode}</span>
                </>
              )}
            </button>
          </div>
          <pre className="max-h-72 overflow-auto rounded-xl bg-slate-950 text-slate-100 p-4 text-[11px] leading-relaxed font-mono-tabular">
            <code>{APPS_SCRIPT_CODE}</code>
          </pre>
        </div>
      </section>

      <section className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 border-b border-blue-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#1B3B6F]">
              {t.setup.schemaTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.setup.schemaSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyHeaders}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50"
          >
            {copiedHeaders ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span>{t.setup.copiedHeaders}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.setup.copyHeaders}</span>
              </>
            )}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-blue-50/80 border-b border-blue-100 text-[#1B3B6F] font-semibold">
                <th className="py-2.5 pl-5 pr-3">{t.setup.colLetter}</th>
                <th className="py-2.5 px-3">{t.setup.colHeader}</th>
                <th className="py-2.5 px-3">{t.setup.colDesc}</th>
                <th className="py-2.5 pl-3 pr-5">{t.setup.colExample}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {t.setup.schemaRows.map((item, idx) => (
                <tr key={item.col} className="hover:bg-blue-50/40">
                  <td className="py-2 pl-5 pr-3 font-mono-tabular text-slate-500">
                    {String.fromCharCode(65 + idx)}
                  </td>
                  <td className="py-2 px-3 font-mono-tabular font-semibold text-[#1B3B6F] whitespace-nowrap">
                    {item.col}
                  </td>
                  <td className="py-2 px-3 text-slate-700">{item.desc}</td>
                  <td className="py-2 pl-3 pr-5 font-mono-tabular text-slate-500">
                    {item.example}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
