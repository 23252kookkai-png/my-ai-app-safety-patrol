import { useState } from 'react';
import {
  AlertCircle,
  Check,
  KeyRound,
  Loader2,
  Lock,
  Settings2,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  Language,
  LANGUAGE_OPTIONS,
  TranslationDict,
} from '../i18n/translations';
import {
  buildOAuthAuthorizeUrl,
  getDefaultRedirectUri,
  verifyPasscodeLogin,
} from '../services/authService';
import { AuthProvider, AuthUser, OAuthConfig } from '../types/safety';

interface LoginScreenProps {
  oauthConfig: OAuthConfig;
  onSaveOAuthConfig: (next: OAuthConfig) => void;
  webAppUrl: string;
  onLoginSuccess: (user: AuthUser) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDict;
}

function LineBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596a.626.626 0 01-.199.031.63.63 0 01-.504-.253l-2.448-3.326v2.952c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.27.174-.51.432-.596a.626.626 0 01.703.222l2.448 3.325V8.108c0-.345.282-.63.63-.63.346 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}

function WeChatBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 01-.023-.156.49.49 0 01.201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.969-.982z" />
    </svg>
  );
}

function QqBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M21.395 15.035a39.548 39.548 0 00-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.527 4.212 16.161 0 12 0 7.839 0 4.474 4.212 4.474 9.24c0 .274.013.804.014.836l-1.08 2.695a38.97 38.97 0 00-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.672z" />
    </svg>
  );
}

export function LoginScreen({
  oauthConfig,
  onSaveOAuthConfig,
  webAppUrl,
  onLoginSuccess,
  lang,
  onChangeLang,
  t,
}: LoginScreenProps) {
  const [displayName, setDisplayName] = useState('');
  const [pin, setPin] = useState('');
  const [pinLoading, setPinLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [missingProvider, setMissingProvider] = useState<string | null>(null);

  const [showOAuthDrawer, setShowOAuthDrawer] = useState(false);
  const [draftConfig, setDraftConfig] = useState<OAuthConfig>(oauthConfig);
  const [oauthSavedNotice, setOauthSavedNotice] = useState(false);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setMissingProvider(null);
    setPinLoading(true);
    try {
      const user = await verifyPasscodeLogin(
        pin,
        displayName,
        oauthConfig,
        webAppUrl
      );
      if (!user) {
        setErrorMessage(t.auth.invalidPinError);
        return;
      }
      onLoginSuccess(user);
    } finally {
      setPinLoading(false);
    }
  };

  const handleSocialLogin = (provider: Exclude<AuthProvider, 'passcode'>) => {
    setErrorMessage(null);
    setMissingProvider(null);
    const url = buildOAuthAuthorizeUrl(provider, oauthConfig);
    if (!url) {
      const label =
        provider === 'line'
          ? 'LINE'
          : provider === 'wechat'
            ? 'WeChat'
            : 'QQ';
      setMissingProvider(label);
      setShowOAuthDrawer(true);
      return;
    }
    window.location.href = url;
  };

  const handleSaveInlineOAuth = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveOAuthConfig({
      ...draftConfig,
      redirectUri: draftConfig.redirectUri.trim() || getDefaultRedirectUri(),
      fallbackPasscode: draftConfig.fallbackPasscode.trim() || '1234',
    });
    setMissingProvider(null);
    setOauthSavedNotice(true);
    setTimeout(() => setOauthSavedNotice(false), 2600);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar with Brand & 3-Language Switcher */}
      <header className="h-16 px-4 sm:px-8 border-b border-slate-200 bg-white flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-9 w-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-slate-900 tracking-tight truncate">
              {t.auth.brandTitle}
            </div>
            <div className="text-[11px] text-slate-500 truncate hidden sm:block">
              {t.auth.brandSubtitle}
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Language"
          className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200/80 shrink-0"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeLang(opt.id)}
              title={opt.label}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                lang === opt.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {opt.code}
            </button>
          ))}
        </div>
      </header>

      {/* Main Auth Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                <Lock className="h-3.5 w-3.5" />
                <span>EHS Inspection Portal</span>
              </div>
              <h1 className="text-lg font-bold text-slate-900">
                {t.auth.loginTitle}
              </h1>
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.auth.loginSubtitle}
              </p>
            </div>

            {/* Method 1: Team Passcode / PIN */}
            <form onSubmit={handlePinSubmit} className="space-y-3">
              <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-slate-500" />
                <span>{t.auth.pinSectionTitle}</span>
              </div>

              <div>
                <label
                  htmlFor="login-display-name"
                  className="block text-[11px] font-medium text-slate-600 mb-1"
                >
                  {t.auth.displayNameLabel}
                </label>
                <div className="relative">
                  <User className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-display-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={t.auth.displayNamePlaceholder}
                    className="w-full h-10 rounded-lg border border-slate-200 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-pin"
                  className="block text-[11px] font-medium text-slate-600 mb-1"
                >
                  {t.auth.pinLabel}
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-pin"
                    type="password"
                    inputMode="numeric"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder={t.auth.pinPlaceholder}
                    className="w-full h-10 rounded-lg border border-slate-200 pl-9 pr-3 text-xs sm:text-sm font-mono-tabular text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  {t.auth.pinHint}
                </p>
              </div>

              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={pinLoading || !pin.trim()}
                className="w-full h-10 rounded-lg bg-slate-900 text-xs sm:text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50 inline-flex items-center justify-center gap-2 transition-colors"
              >
                {pinLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.auth.verifyingBtn}</span>
                  </>
                ) : (
                  <span>{t.auth.loginWithPinBtn}</span>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="shrink-0 mx-3 text-[11px] font-medium text-slate-400">
                {t.auth.orDivider}
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Method 2: Social Login (OAuth 2.0) */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleSocialLogin('line')}
                  className="w-full h-10 rounded-lg bg-[#06C755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <LineBrandIcon />
                  <span>{t.auth.lineBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialLogin('wechat')}
                  className="w-full h-10 rounded-lg bg-[#07C160] hover:bg-[#06ad56] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <WeChatBrandIcon />
                  <span>{t.auth.wechatBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialLogin('qq')}
                  className="w-full h-10 rounded-lg bg-[#12B7F5] hover:bg-[#0ea5e0] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <QqBrandIcon />
                  <span>{t.auth.qqBtn}</span>
                </button>
              </div>

              {missingProvider && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 space-y-1">
                  <div className="font-semibold">
                    {t.auth.missingOAuthTitle(missingProvider)}
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    {t.auth.missingOAuthDesc(missingProvider)}
                  </p>
                </div>
              )}

              <div className="pt-1 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowOAuthDrawer((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 hover:text-slate-900"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  <span>
                    {showOAuthDrawer
                      ? t.auth.closeOAuthConfig
                      : t.auth.configureOAuthToggle}
                  </span>
                </button>
              </div>

              {showOAuthDrawer && (
                <form
                  onSubmit={handleSaveInlineOAuth}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-xs"
                >
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      {t.oauthSettings.lineClientIdLabel}
                    </label>
                    <input
                      type="text"
                      value={draftConfig.lineClientId}
                      onChange={(e) =>
                        setDraftConfig({
                          ...draftConfig,
                          lineClientId: e.target.value,
                        })
                      }
                      placeholder="165xxxxxxx"
                      className="w-full h-8 rounded border border-slate-200 bg-white px-2.5 text-xs font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      {t.oauthSettings.wechatAppIdLabel}
                    </label>
                    <input
                      type="text"
                      value={draftConfig.wechatAppId}
                      onChange={(e) =>
                        setDraftConfig({
                          ...draftConfig,
                          wechatAppId: e.target.value,
                        })
                      }
                      placeholder="wx..."
                      className="w-full h-8 rounded border border-slate-200 bg-white px-2.5 text-xs font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      {t.oauthSettings.qqAppIdLabel}
                    </label>
                    <input
                      type="text"
                      value={draftConfig.qqAppId}
                      onChange={(e) =>
                        setDraftConfig({
                          ...draftConfig,
                          qqAppId: e.target.value,
                        })
                      }
                      placeholder="10xxxxxxx"
                      className="w-full h-8 rounded border border-slate-200 bg-white px-2.5 text-xs font-mono-tabular"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    {oauthSavedNotice ? (
                      <span className="text-[11px] text-emerald-700 inline-flex items-center gap-1 font-medium">
                        <Check className="h-3.5 w-3.5" />
                        {t.auth.oauthSavedHint}
                      </span>
                    ) : (
                      <span />
                    )}
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-slate-900 text-[11px] font-medium text-white hover:bg-slate-800"
                    >
                      {t.auth.saveOAuthBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-500">
            {t.auth.footerNote}
          </p>
        </div>
      </main>
    </div>
  );
}
