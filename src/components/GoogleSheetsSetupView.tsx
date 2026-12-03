import { useState } from 'react';
import {
  Check,
  Copy,
  Database,
  Download,
  ExternalLink,
  KeyRound,
  Loader2,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { APPS_SCRIPT_CODE } from '../data/seedData';
import { Language, TranslationDict } from '../i18n/translations';
import { getDefaultRedirectUri } from '../services/authService';
import { OAuthConfig, SheetConnectionConfig } from '../types/safety';
import { SHEET_COLUMNS } from '../utils/dateUtils';

interface GoogleSheetsSetupViewProps {
  config: SheetConnectionConfig;
  oauthConfig: OAuthConfig;
  recordCount: number;
  syncing: boolean;
  syncError: string | null;
  onSaveConfig: (next: SheetConnectionConfig) => Promise<void>;
  onSaveOAuthConfig: (next: OAuthConfig) => void;
  onSyncNow: () => Promise<void>;
  onExportCsv: () => void;
  onResetDemoData: () => void;
  lang: Language;
  t: TranslationDict;
}

export function GoogleSheetsSetupView({
  config,
  oauthConfig,
  recordCount,
  syncing,
  syncError,
  onSaveConfig,
  onSaveOAuthConfig,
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
  const [oauthDraft, setOauthDraft] = useState<OAuthConfig>(oauthConfig);
  const [copiedRedirect, setCopiedRedirect] = useState(false);
  const [oauthSaved, setOauthSaved] = useState(false);

  const handleCopyRedirect = async () => {
    const uri = oauthDraft.redirectUri.trim() || getDefaultRedirectUri();
    await navigator.clipboard.writeText(uri);
    setCopiedRedirect(true);
    setTimeout(() => setCopiedRedirect(false), 2000);
  };

  const handleSaveOAuth = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveOAuthConfig({
      ...oauthDraft,
      redirectUri: oauthDraft.redirectUri.trim() || getDefaultRedirectUri(),
      fallbackPasscode: oauthDraft.fallbackPasscode.trim() || '1234',
    });
    setOauthSaved(true);
    setTimeout(() => setOauthSaved(false), 2400);
  };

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
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {t.setup.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.setup.subtitle}</p>
          </div>

          <div className="inline-flex p-1 bg-slate-100 rounded-lg shrink-0 self-start">
            <button
              type="button"
              onClick={handleSwitchLocal}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                config.mode === 'local'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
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
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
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
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-slate-900 text-xs sm:text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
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
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50"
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
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-xs font-medium text-white"
                    >
                      {t.setup.confirmResetBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600"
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

      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-blue-700 hover:bg-blue-50"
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-xs font-medium text-white hover:bg-slate-800"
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

      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {t.setup.schemaTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.setup.schemaSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyHeaders}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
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
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                <th className="py-2.5 pl-5 pr-3">{t.setup.colLetter}</th>
                <th className="py-2.5 px-3">{t.setup.colHeader}</th>
                <th className="py-2.5 px-3">{t.setup.colDesc}</th>
                <th className="py-2.5 pl-3 pr-5">{t.setup.colExample}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {t.setup.schemaRows.map((item, idx) => (
                <tr key={item.col} className="hover:bg-slate-50/70">
                  <td className="py-2 pl-5 pr-3 font-mono-tabular text-slate-500">
                    {String.fromCharCode(65 + idx)}
                  </td>
                  <td className="py-2 px-3 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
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
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-start gap-2.5 pb-3 border-b border-slate-100">
          <div className="h-8 w-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
            <KeyRound className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {t.oauthSettings.sectionTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.oauthSettings.sectionSubtitle}
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveOAuth} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.oauthSettings.lineClientIdLabel}
              </label>
              <input
                type="text"
                value={oauthDraft.lineClientId}
                onChange={(e) =>
                  setOauthDraft({ ...oauthDraft, lineClientId: e.target.value })
                }
                placeholder="165xxxxxxx"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.oauthSettings.wechatAppIdLabel}
              </label>
              <input
                type="text"
                value={oauthDraft.wechatAppId}
                onChange={(e) =>
                  setOauthDraft({ ...oauthDraft, wechatAppId: e.target.value })
                }
                placeholder="wx..."
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.oauthSettings.qqAppIdLabel}
              </label>
              <input
                type="text"
                value={oauthDraft.qqAppId}
                onChange={(e) =>
                  setOauthDraft({ ...oauthDraft, qqAppId: e.target.value })
                }
                placeholder="10xxxxxxx"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.oauthSettings.redirectUriLabel}
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={oauthDraft.redirectUri}
                  onChange={(e) =>
                    setOauthDraft({
                      ...oauthDraft,
                      redirectUri: e.target.value,
                    })
                  }
                  className="flex-1 h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono-tabular text-slate-700 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={handleCopyRedirect}
                  className="inline-flex items-center gap-1 px-3 h-9 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  {copiedRedirect ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{t.oauthSettings.copiedRedirectBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.oauthSettings.copyRedirectBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.oauthSettings.fallbackPinLabel}
              </label>
              <input
                type="text"
                value={oauthDraft.fallbackPasscode}
                onChange={(e) =>
                  setOauthDraft({
                    ...oauthDraft,
                    fallbackPasscode: e.target.value,
                  })
                }
                placeholder="1234"
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                {t.oauthSettings.fallbackPinHint}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] text-slate-500">
              {t.oauthSettings.usersSheetHint}
            </span>
            <div className="flex items-center gap-2">
              {oauthSaved && (
                <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" />
                  {t.oauthSettings.savedMsg}
                </span>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap"
              >
                {t.oauthSettings.saveBtn}
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
