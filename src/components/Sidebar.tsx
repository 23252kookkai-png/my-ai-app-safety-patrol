import {
  BarChart3,
  CalendarRange,
  ClipboardList,
  Database,
  Images,
  ListTodo,
  ShieldCheck,
  X,
} from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import { ActiveTab, SheetConnectionConfig } from '../types/safety';

const COMPANY_LOGO_SRC = '/assets/aistudio/______1_9987d73f.jpg';
const COMPANY_NAME_ZH = '邦弗特新材料（泰国）有限公司';
const COMPANY_NAME_EN = 'Banfert New Material (Thailand) Co.,Ltd.';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  connectionConfig: SheetConnectionConfig;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  totalCount: number;
  pendingCount: number;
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
  pendingCount,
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
      id: 'weekly',
      label: t.nav.weekly,
      icon: CalendarRange,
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
      id: 'pending',
      label: t.nav.pending,
      icon: ListTodo,
      meta: `${pendingCount}`,
    },
    {
      id: 'policy',
      label: t.nav.policy,
      icon: ShieldCheck,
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
    <div className="flex h-full flex-col justify-between bg-white/95 backdrop-blur-xs border-r border-blue-100">
      <div>
        <div className="h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#B91C1C] to-[#1B3B6F]" />
        <div className="flex items-start justify-between gap-2 px-4 py-3.5 border-b border-blue-100">
          <div className="min-w-0 space-y-1.5">
            <img
              src={COMPANY_LOGO_SRC}
              alt={COMPANY_NAME_EN}
              className="h-7 w-auto max-w-[180px] object-contain object-left block"
            />
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#1B3B6F] leading-snug">
                {COMPANY_NAME_ZH}
              </div>
              <div className="text-[11px] font-medium text-slate-600 leading-tight">
                {COMPANY_NAME_EN}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#B91C1C] pt-0.5">
                SafeTrack EHS
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t.nav.closeMenu}
            className="lg:hidden rounded-md p-1.5 text-slate-500 hover:bg-blue-50 hover:text-[#1B3B6F] shrink-0"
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
                    ? 'bg-[#1B3B6F] text-white'
                    : 'text-slate-700 hover:bg-blue-50 hover:text-[#1B3B6F]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0 truncate">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-[#1B3B6F]/70'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.meta !== undefined && (
                  <span
                    className={`font-mono-tabular text-xs ${
                      isActive ? 'text-blue-200' : 'text-slate-400'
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

      <div className="p-4 border-t border-blue-100 space-y-3">
        {overdueCount > 0 && (
          <button
            type="button"
            onClick={() => handleNav('pending')}
            className="w-full text-left rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 hover:bg-red-100/70 transition-colors"
          >
            <div className="text-xs font-semibold text-[#B91C1C]">
              {t.nav.overdueAlertTitle}
            </div>
            <div className="mt-0.5 text-xs text-red-700 font-mono-tabular">
              {t.nav.overdueAlertCount(overdueCount)}
            </div>
          </button>
        )}

        <div className="text-xs text-slate-500 space-y-1">
          <div className="font-medium text-[#1B3B6F]">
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
              className="text-[#1B3B6F] hover:text-[#B91C1C] hover:underline font-semibold shrink-0"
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
