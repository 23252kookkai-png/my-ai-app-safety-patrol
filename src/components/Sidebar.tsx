import {
  BarChart3,
  ClipboardList,
  Database,
  Images,
  ShieldCheck,
  X,
} from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { ActiveTab, SheetConnectionConfig } from '../types/safety';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  connectionConfig: SheetConnectionConfig;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  totalCount: number;
  overdueCount: number;
  t: TranslationDict;
}

export function Sidebar({
  activeTab,
  onSelectTab,
  connectionConfig,
  mobileOpen,
  onCloseMobile,
  totalCount,
  overdueCount,
  t,
}: SidebarProps) {
  const navItems: {
    id: ActiveTab;
    label: string;
    icon: typeof BarChart3;
    meta?: string;
  }[] = [
    {
      id: 'overview',
      label: t.nav.overview,
      icon: BarChart3,
    },
    {
      id: 'records',
      label: t.nav.records,
      icon: ClipboardList,
      meta: `${totalCount}`,
    },
    {
      id: 'gallery',
      label: t.nav.gallery,
      icon: Images,
    },
    {
      id: 'setup',
      label: t.nav.setup,
      icon: Database,
    },
  ];

  const handleNav = (id: ActiveTab) => {
    onSelectTab(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-slate-200">
      <div>
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
              SafeTrack EHS
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t.nav.closeMenu}
            className="lg:hidden rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0 truncate">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.meta !== undefined && (
                  <span
                    className={`font-mono-tabular text-xs ${
                      isActive ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {item.meta}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 space-y-3">
        {overdueCount > 0 && (
          <button
            type="button"
            onClick={() => handleNav('records')}
            className="w-full text-left rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 hover:bg-red-100/70 transition-colors"
          >
            <div className="text-xs font-semibold text-red-800">
              {t.nav.overdueAlertTitle}
            </div>
            <div className="mt-0.5 text-xs text-red-700 font-mono-tabular">
              {t.nav.overdueAlertCount(overdueCount)}
            </div>
          </button>
        )}

        <div className="text-xs text-slate-500 space-y-1">
          <div className="font-medium text-slate-700">
            {t.nav.dataSourceLabel}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate">
              {connectionConfig.mode === 'apps_script' &&
              connectionConfig.webAppUrl
                ? t.nav.googleSheetsWebApp
                : t.nav.localWorkspace}
            </span>
            <button
              type="button"
              onClick={() => handleNav('setup')}
              className="text-blue-700 hover:underline font-medium shrink-0"
            >
              {t.nav.configure}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
