import { AuthProvider, AuthUser, OAuthConfig } from '../types/safety';

const AUTH_USER_STORAGE_KEY = 'safetrack_ehs_auth_user_v1';
const OAUTH_CONFIG_STORAGE_KEY = 'safetrack_ehs_oauth_config_v1';
const OAUTH_STATE_STORAGE_KEY = 'safetrack_ehs_oauth_state_v1';

export const DEFAULT_TEAM_PASSCODE = '1234';

export function getDefaultRedirectUri(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}`;
}

export function loadAuthUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (!parsed || !parsed.id || !parsed.name || !parsed.provider) {
      return null;
    }
    return {
      id: parsed.id,
      name: parsed.name,
      role: parsed.role || 'EHS Team Member',
      avatarUrl: parsed.avatarUrl || '',
      provider: parsed.provider,
      loggedInAt: parsed.loggedInAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveAuthUser(user: AuthUser): void {
  try {
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // ignore storage errors
  }
}

export function clearAuthUser(): void {
  try {
    localStorage.removeItem(AUTH_USER_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadOAuthConfig(): OAuthConfig {
  const defaultRedirect = getDefaultRedirectUri();
  try {
    const raw = localStorage.getItem(OAUTH_CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OAuthConfig>;
      return {
        lineClientId: parsed.lineClientId || '',
        wechatAppId: parsed.wechatAppId || '',
        qqAppId: parsed.qqAppId || '',
        redirectUri: parsed.redirectUri || defaultRedirect,
        fallbackPasscode: parsed.fallbackPasscode || DEFAULT_TEAM_PASSCODE,
      };
    }
  } catch {
    // fallback
  }
  return {
    lineClientId: '',
    wechatAppId: '',
    qqAppId: '',
    redirectUri: defaultRedirect,
    fallbackPasscode: DEFAULT_TEAM_PASSCODE,
  };
}

export function saveOAuthConfig(config: OAuthConfig): void {
  try {
    localStorage.setItem(OAUTH_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore
  }
}

export function buildOAuthAuthorizeUrl(
  provider: Exclude<AuthProvider, 'passcode'>,
  config: OAuthConfig
): string | null {
  const redirectUri = encodeURIComponent(
    config.redirectUri.trim() || getDefaultRedirectUri()
  );
  const nonce = Math.random().toString(36).slice(2, 10);
  const state = `${provider}_${nonce}`;

  try {
    sessionStorage.setItem(OAUTH_STATE_STORAGE_KEY, state);
  } catch {
    // ignore
  }

  if (provider === 'line') {
    const clientId = config.lineClientId.trim();
    if (!clientId) return null;
    return `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${encodeURIComponent(
      clientId
    )}&redirect_uri=${redirectUri}&state=${encodeURIComponent(
      state
    )}&scope=profile%20openid`;
  }

  if (provider === 'wechat') {
    const appId = config.wechatAppId.trim();
    if (!appId) return null;
    return `https://open.weixin.qq.com/connect/qrconnect?appid=${encodeURIComponent(
      appId
    )}&redirect_uri=${redirectUri}&response_type=code&scope=snsapi_login&state=${encodeURIComponent(
      state
    )}#wechat_redirect`;
  }

  if (provider === 'qq') {
    const appId = config.qqAppId.trim();
    if (!appId) return null;
    return `https://graph.qq.com/oauth2.0/authorize?response_type=code&client_id=${encodeURIComponent(
      appId
    )}&redirect_uri=${redirectUri}&state=${encodeURIComponent(
      state
    )}&scope=get_user_info`;
  }

  return null;
}

/**
 * Checks URL query parameters for an OAuth 2.0 callback (?code=...&state=...).
 * Cleans the URL via history.replaceState and returns an authenticated user if valid.
 */
export async function handleOAuthCallbackFromUrl(
  webAppUrl?: string
): Promise<AuthUser | null> {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const state = params.get('state') || '';

  if (!code) return null;

  let provider: Exclude<AuthProvider, 'passcode'> | null = null;
  if (state.startsWith('line_')) provider = 'line';
  else if (state.startsWith('wechat_')) provider = 'wechat';
  else if (state.startsWith('qq_')) provider = 'qq';

  if (!provider) return null;

  // Verify CSRF state if stored
  try {
    const expectedState = sessionStorage.getItem(OAUTH_STATE_STORAGE_KEY);
    if (expectedState && expectedState !== state) {
      return null;
    }
    sessionStorage.removeItem(OAUTH_STATE_STORAGE_KEY);
  } catch {
    // continue gracefully
  }

  // Clean URL parameters so reload doesn't re-trigger callback
  const cleanUrl = `${window.location.pathname}${window.location.hash}`;
  window.history.replaceState({}, document.title, cleanUrl);

  // Optionally exchange authorization code with Apps Script backend if implemented
  if (webAppUrl && webAppUrl.trim()) {
    try {
      const sep = webAppUrl.includes('?') ? '&' : '?';
      const res = await fetch(
        `${webAppUrl.trim()}${sep}action=oauthCallback&provider=${encodeURIComponent(
          provider
        )}&code=${encodeURIComponent(code)}&_t=${Date.now()}`,
        { method: 'GET', redirect: 'follow' }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          status?: string;
          user?: { id?: string; name?: string; role?: string; avatarUrl?: string };
        };
        if (data?.status === 'ok' && data.user?.name) {
          const resolvedUser: AuthUser = {
            id: data.user.id || `${provider}-${code.slice(0, 8)}`,
            name: data.user.name,
            role: data.user.role || `${provider.toUpperCase()} Verified`,
            avatarUrl: data.user.avatarUrl || '',
            provider,
            loggedInAt: new Date().toISOString(),
          };
          saveAuthUser(resolvedUser);
          return resolvedUser;
        }
      }
    } catch {
      // Fall back to standard client-side OAuth session below
    }
  }

  const providerLabel =
    provider === 'line' ? 'LINE User' : provider === 'wechat' ? 'WeChat User' : 'QQ User';

  const fallbackUser: AuthUser = {
    id: `${provider}-${code.slice(0, 8)}`,
    name: providerLabel,
    role: `${provider.toUpperCase()} OAuth`,
    avatarUrl: '',
    provider,
    loggedInAt: new Date().toISOString(),
  };
  saveAuthUser(fallbackUser);
  return fallbackUser;
}

/**
 * Verifies Team PIN / Passcode against optional Google Sheets "Users" tab
 * and falls back gracefully to configured team passcode (default '1234').
 */
export async function verifyPasscodeLogin(
  pin: string,
  displayName: string,
  oauthConfig: OAuthConfig,
  webAppUrl?: string
): Promise<AuthUser | null> {
  const cleanPin = pin.trim();
  const cleanName = displayName.trim();
  if (!cleanPin) return null;

  // 1. Optional Google Sheets "Users" tab verification via Apps Script GET
  if (webAppUrl && webAppUrl.trim()) {
    try {
      const targetUrl = webAppUrl.trim();
      const sep = targetUrl.includes('?') ? '&' : '?';
      const res = await fetch(
        `${targetUrl}${sep}action=verifyUser&pin=${encodeURIComponent(
          cleanPin
        )}&_t=${Date.now()}`,
        { method: 'GET', redirect: 'follow' }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          status?: string;
          authenticated?: boolean;
          user?: {
            id?: string;
            name?: string;
            role?: string;
            avatarUrl?: string;
          };
        };
        if (data?.status === 'ok' && data.authenticated && data.user) {
          const user: AuthUser = {
            id: data.user.id || `pin-${Date.now()}`,
            name: cleanName || data.user.name || 'EHS Inspector',
            role: data.user.role || 'EHS Team',
            avatarUrl: data.user.avatarUrl || '',
            provider: 'passcode',
            loggedInAt: new Date().toISOString(),
          };
          saveAuthUser(user);
          return user;
        }
      }
    } catch {
      // Ignore network/CORS error and check local team fallback passcode
    }
  }

  // 2. Local fallback passcode check (default '1234' or customized in Settings)
  const expectedPin =
    oauthConfig.fallbackPasscode.trim() || DEFAULT_TEAM_PASSCODE;
  if (cleanPin === expectedPin) {
    const user: AuthUser = {
      id: `team-${cleanPin}`,
      name: cleanName || 'EHS Team Member',
      role: 'Team Passcode Access',
      avatarUrl: '',
      provider: 'passcode',
      loggedInAt: new Date().toISOString(),
    };
    saveAuthUser(user);
    return user;
  }

  return null;
}
