import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Database,
  Download,
  Menu,
  Plus,
  Printer,
  RefreshCw,
} from 'lucide-react';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { AreaRankingTable } from './components/AreaRankingTable';
import { FilterBar } from './components/FilterBar';
import { GoogleSheetsSetupView } from './components/GoogleSheetsSetupView';
import { InspectionTable } from './components/InspectionTable';
import { KpiStrip } from './components/KpiStrip';
import { NewRecordModal } from './components/NewRecordModal';
import { PendingByAreaView } from './components/PendingByAreaView';
import { PhotoGalleryView } from './components/PhotoGalleryView';
import { PrintablePendingByAreaReport } from './components/PrintablePendingByAreaReport';
import { PrintablePolicyView } from './components/PrintablePolicyView';
import { PrintableReport } from './components/PrintableReport';
import { PrintableWeeklyBriefing } from './components/PrintableWeeklyBriefing';
import { PrintReportModal } from './components/PrintReportModal';
import { RecordDetailModal } from './components/RecordDetailModal';
import { SafetyPolicyView } from './components/SafetyPolicyView';
import { Sidebar } from './components/Sidebar';
import { WeeklyComparisonView } from './components/WeeklyComparisonView';
import { INITIAL_SAFETY_RECORDS } from './data/seedData';
import {
  Language,
  LANGUAGE_OPTIONS,
  loadSavedLanguage,
  saveLanguage,
  TRANSLATIONS,
} from './i18n/translations';
import {
  deleteRecordFromAppsScript,
  fetchRecordsFromAppsScript,
  loadConnectionConfig,
  loadLocalRecords,
  saveConnectionConfig,
  saveLocalRecords,
  upsertRecordToAppsScript,
} from './services/sheetsService';
import {
  ActiveTab,
  FilterState,
  PrintFilterConfig,
  SafetyRecord,
  SheetConnectionConfig,
  SortDirection,
  SortField,
} from './types/safety';
import { computeEffectiveStatus, recordsToCsv } from './utils/dateUtils';
import {
  getLatestActiveWeekPeriod,
  WeekPeriod,
} from './utils/weeklyComparison';

const DEFAULT_FILTERS: FilterState = {
  timeMode: 'all',
  selectedWeekOfMonth: 'ALL',
  selectedMonth: 'ALL',
  area: 'ALL',
  status: 'ALL',
  riskLevel: 'ALL',
  searchQuery: '',
};

const RISK_ORDER: Record<string, number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

const STATUS_ORDER: Record<string, number> = {
  Overdue: 4,
  Open: 3,
  'In Progress': 2,
  Completed: 1,
};

const DEFAULT_PRINT_CONFIG: PrintFilterConfig = {
  timeMode: 'all',
  selectedMonth: 'ALL',
  selectedWeekOfMonth: 'ALL',
  statusScope: 'ALL',
  area: 'ALL',
};

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadSavedLanguage());
  const t = TRANSLATIONS[lang];

  const [records, setRecords] = useState<SafetyRecord[]>(() =>
    loadLocalRecords()
  );
  const [connectionConfig, setConnectionConfig] =
    useState<SheetConnectionConfig>(() => loadConnectionConfig());
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortField, setSortField] = useState<SortField>('inspectionDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const [selectedRecord, setSelectedRecord] = useState<SafetyRecord | null>(
    null
  );
  const [showNewModal, setShowNewModal] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [printConfig, setPrintConfig] =
    useState<PrintFilterConfig>(DEFAULT_PRINT_CONFIG);
  const [printTarget, setPrintTarget] = useState<
    'summary' | 'pending_by_area' | 'policy' | 'weekly'
  >('summary');
  const [weeklyPeriod, setWeeklyPeriod] = useState<WeekPeriod | null>(null);

  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang =
      lang === 'ch' ? 'zh-CN' : lang === 'mm' ? 'my' : 'th';
  }, [lang]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const normalizedRecords = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    return records.map((r) => ({
      ...r,
      status: computeEffectiveStatus(r.status, r.dueDate, todayStr),
    }));
  }, [records]);

  const syncFromSheet = useCallback(
    async (cfg: SheetConnectionConfig) => {
      if (cfg.mode !== 'apps_script' || !cfg.webAppUrl.trim()) return;
      setSyncing(true);
      setSyncError(null);
      try {
        const result = await fetchRecordsFromAppsScript(cfg.webAppUrl);
        setRecords(result.rows);
        saveLocalRecords(result.rows);
        const updatedCfg: SheetConnectionConfig = {
          ...cfg,
          sheetName: result.sheetName || cfg.sheetName,
          lastSyncedAt: new Date().toISOString(),
        };
        setConnectionConfig(updatedCfg);
        saveConnectionConfig(updatedCfg);
        showToast(TRANSLATIONS[lang].toasts.syncSuccess(result.rows.length));
      } catch (err) {
        setSyncError(
          err instanceof Error ? err.message : 'Sync failed'
        );
      } finally {
        setSyncing(false);
      }
    },
    [lang]
  );

  useEffect(() => {
    if (
      connectionConfig.mode === 'apps_script' &&
      connectionConfig.webAppUrl.trim()
    ) {
      syncFromSheet(connectionConfig);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const availableMonths = useMemo(() => {
    const set = new Set<string>();
    for (const r of normalizedRecords) {
      if (r.monthYear) set.add(r.monthYear);
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [normalizedRecords]);

  const activeWeeklyPeriod = useMemo(
    () => weeklyPeriod ?? getLatestActiveWeekPeriod(normalizedRecords),
    [weeklyPeriod, normalizedRecords]
  );

  const filteredRecords = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();
    return normalizedRecords
      .filter((r) => {
        if (filters.timeMode !== 'all') {
          if (
            filters.selectedMonth !== 'ALL' &&
            r.monthYear !== filters.selectedMonth
          ) {
            return false;
          }
          if (
            filters.selectedWeekOfMonth !== 'ALL' &&
            r.weekOfMonth !== filters.selectedWeekOfMonth
          ) {
            return false;
          }
        }
        if (filters.area !== 'ALL' && r.area !== filters.area) {
          return false;
        }
        if (filters.status !== 'ALL' && r.status !== filters.status) {
          return false;
        }
        if (filters.riskLevel !== 'ALL' && r.riskLevel !== filters.riskLevel) {
          return false;
        }
        if (q) {
          const haystack = [
            r.id,
            r.area,
            r.riskCategory,
            r.unsafeConditionDetail,
            r.correctiveActionDetail,
            r.assignee,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dir = sortDirection === 'asc' ? 1 : -1;
        switch (sortField) {
          case 'riskLevel':
            return (
              ((RISK_ORDER[a.riskLevel] || 0) -
                (RISK_ORDER[b.riskLevel] || 0)) *
              dir
            );
          case 'status':
            return (
              ((STATUS_ORDER[a.status] || 0) - (STATUS_ORDER[b.status] || 0)) *
              dir
            );
          case 'area':
            return a.area.localeCompare(b.area) * dir;
          case 'dueDate':
            return a.dueDate.localeCompare(b.dueDate) * dir;
          case 'id':
            return a.id.localeCompare(b.id) * dir;
          case 'inspectionDate':
          default:
            return a.inspectionDate.localeCompare(b.inspectionDate) * dir;
        }
      });
  }, [normalizedRecords, filters, sortField, sortDirection]);

  const kpis = useMemo(() => {
    const total = filteredRecords.length;
    const completed = filteredRecords.filter(
      (r) => r.status === 'Completed'
    ).length;
    const inProgressOrOpen = filteredRecords.filter(
      (r) => r.status === 'Open' || r.status === 'In Progress'
    ).length;
    const overdue = filteredRecords.filter(
      (r) => r.status === 'Overdue'
    ).length;
    const closureRate = total > 0 ? (completed / total) * 100 : 0;
    return { total, completed, inProgressOrOpen, overdue, closureRate };
  }, [filteredRecords]);

  const pendingViewRecords = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();
    return normalizedRecords.filter((r) => {
      if (r.status === 'Completed') return false;
      if (filters.timeMode !== 'all') {
        if (
          filters.selectedMonth !== 'ALL' &&
          r.monthYear !== filters.selectedMonth
        ) {
          return false;
        }
        if (
          filters.selectedWeekOfMonth !== 'ALL' &&
          r.weekOfMonth !== filters.selectedWeekOfMonth
        ) {
          return false;
        }
      }
      if (
        filters.status !== 'ALL' &&
        filters.status !== 'Completed' &&
        r.status !== filters.status
      ) {
        return false;
      }
      if (filters.riskLevel !== 'ALL' && r.riskLevel !== filters.riskLevel) {
        return false;
      }
      if (q) {
        const haystack = [
          r.id,
          r.area,
          r.riskCategory,
          r.unsafeConditionDetail,
          r.correctiveActionDetail,
          r.assignee,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [normalizedRecords, filters]);

  const globalPendingCount = useMemo(
    () => normalizedRecords.filter((r) => r.status !== 'Completed').length,
    [normalizedRecords]
  );

  const globalOverdueCount = useMemo(
    () => normalizedRecords.filter((r) => r.status === 'Overdue').length,
    [normalizedRecords]
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleSaveRecord = async (updated: SafetyRecord) => {
    const isLiveSheet =
      connectionConfig.mode === 'apps_script' &&
      Boolean(connectionConfig.webAppUrl.trim());
    if (isLiveSheet) {
      await upsertRecordToAppsScript(connectionConfig.webAppUrl, updated);
    }
    setRecords((prev) => {
      const exists = prev.some((r) => r.id === updated.id);
      const next = exists
        ? prev.map((r) => (r.id === updated.id ? updated : r))
        : [updated, ...prev];
      saveLocalRecords(next);
      return next;
    });
    showToast(t.toasts.savedRecord(updated.id));
    if (isLiveSheet) {
      setTimeout(() => {
        void syncFromSheet(connectionConfig);
      }, 1200);
    }
  };

  const handleCreateRecord = async (created: SafetyRecord) => {
    const isLiveSheet =
      connectionConfig.mode === 'apps_script' &&
      Boolean(connectionConfig.webAppUrl.trim());
    if (isLiveSheet) {
      await upsertRecordToAppsScript(connectionConfig.webAppUrl, created);
    }
    setRecords((prev) => {
      const next = [created, ...prev];
      saveLocalRecords(next);
      return next;
    });
    showToast(t.toasts.createdRecord(created.id));
    if (isLiveSheet) {
      setTimeout(() => {
        void syncFromSheet(connectionConfig);
      }, 1200);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    const isLiveSheet =
      connectionConfig.mode === 'apps_script' &&
      Boolean(connectionConfig.webAppUrl.trim());
    if (isLiveSheet) {
      await deleteRecordFromAppsScript(connectionConfig.webAppUrl, id);
    }
    setRecords((prev) => {
      const next = prev.filter((r) => r.id !== id);
      saveLocalRecords(next);
      return next;
    });
    showToast(t.toasts.deletedRecord(id));
    if (isLiveSheet) {
      setTimeout(() => {
        void syncFromSheet(connectionConfig);
      }, 1200);
    }
  };

  const handleSaveConfig = async (nextConfig: SheetConnectionConfig) => {
    setConnectionConfig(nextConfig);
    saveConnectionConfig(nextConfig);
    setSyncError(null);
    if (nextConfig.mode === 'apps_script' && nextConfig.webAppUrl.trim()) {
      await syncFromSheet(nextConfig);
    } else {
      const local = loadLocalRecords();
      setRecords(local);
      showToast(t.toasts.switchedLocal);
    }
  };

  const handleExportCsv = () => {
    const csv = recordsToCsv(filteredRecords);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `safetrack_unsafe_conditions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t.toasts.exportedCsv);
  };

  const handleResetDemoData = () => {
    setRecords(INITIAL_SAFETY_RECORDS);
    saveLocalRecords(INITIAL_SAFETY_RECORDS);
    showToast(t.toasts.resetDemo);
  };

  const handleOpenPrintModal = () => {
    setPrintConfig({
      timeMode: filters.timeMode,
      selectedMonth: filters.selectedMonth,
      selectedWeekOfMonth: filters.selectedWeekOfMonth,
      statusScope:
        filters.status === 'Completed'
          ? 'COMPLETED'
          : filters.status === 'ALL'
            ? 'ALL'
            : 'UNRESOLVED',
      area: filters.area,
    });
    setShowPrintModal(true);
  };

  const handleConfirmPrint = () => {
    setPrintTarget('summary');
    setShowPrintModal(false);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handlePrintPendingByArea = () => {
    setPrintTarget('pending_by_area');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handlePrintPolicy = () => {
    setPrintTarget('policy');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handlePrintWeekly = () => {
    setPrintTarget('weekly');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none print:hidden"
      >
        <img
          src="/assets/aistudio/unnamed__2__d99752ee.webp"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/75 via-slate-50/65 to-slate-100/80 backdrop-blur-[1.5px]" />
      </div>

      <div className="relative z-10 min-h-screen flex text-slate-900 print:hidden">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        connectionConfig={connectionConfig}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        totalCount={normalizedRecords.length}
        pendingCount={globalPendingCount}
        overdueCount={globalOverdueCount}
        t={t}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-blue-100 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.openMenu}
              className="lg:hidden rounded-lg p-2 text-[#1B3B6F] hover:bg-blue-50 shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <img
              src="/assets/aistudio/______1_9987d73f.jpg"
              alt="Banfert New Material (Thailand) Co.,Ltd."
              className="lg:hidden h-5 w-auto max-w-[110px] object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
                <span className="font-semibold text-[#1B3B6F]">
                  邦弗特新材料（泰国）有限公司 · Banfert New Material (Thailand) Co.,Ltd.
                </span>
                <span aria-hidden="true" className="text-slate-300">/</span>
                <span className="text-[#B91C1C] font-medium truncate">
                  {t.header.breadcrumbPrefix}
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-[#1B3B6F] truncate">
                {t.header.titles[activeTab]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* 3-Language Switcher: TH / CH / MM */}
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center p-0.5 bg-blue-50/80 rounded-lg border border-blue-100 shrink-0"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  title={opt.label}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    lang === opt.id
                      ? 'bg-[#1B3B6F] text-white shadow-xs'
                      : 'text-[#1B3B6F]/70 hover:text-[#1B3B6F]'
                  }`}
                >
                  {opt.code}
                </button>
              ))}
            </div>

            {connectionConfig.mode === 'apps_script' &&
            connectionConfig.webAppUrl ? (
              <button
                type="button"
                onClick={() => syncFromSheet(connectionConfig)}
                disabled={syncing}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`}
                />
                <span>{t.header.syncSheet}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('setup')}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50 whitespace-nowrap shrink-0"
              >
                <Database className="h-3.5 w-3.5" />
                <span>{t.header.connectSheets}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.header.exportCsv}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenPrintModal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-white text-xs font-medium text-[#1B3B6F] hover:bg-blue-50 whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.header.printReport}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNewModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B91C1C] text-xs sm:text-sm font-medium text-white hover:bg-[#991B1B] whitespace-nowrap shrink-0 transition-colors"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t.header.newFinding}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {syncError && activeTab !== 'setup' && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-red-800">
              <span>{t.toasts.syncErrorBanner(syncError)}</span>
              <button
                type="button"
                onClick={() => setActiveTab('setup')}
                className="font-semibold underline"
              >
                {t.toasts.checkSettings}
              </button>
            </div>
          )}

          {activeTab !== 'setup' &&
            activeTab !== 'policy' &&
            activeTab !== 'weekly' && (
              <FilterBar
                filters={filters}
                onChange={setFilters}
                availableMonths={availableMonths}
                onReset={() => setFilters(DEFAULT_FILTERS)}
                totalMatching={filteredRecords.length}
                lang={lang}
                t={t}
              />
            )}

          {activeTab === 'overview' && (
            <>
              <KpiStrip
                total={kpis.total}
                completed={kpis.completed}
                inProgressOrOpen={kpis.inProgressOrOpen}
                overdue={kpis.overdue}
                closureRate={kpis.closureRate}
                onQuickStatusFilter={(status) =>
                  setFilters((prev) => ({ ...prev, status }))
                }
                t={t}
              />

              <AnalyticsCharts
                records={filteredRecords}
                selectedArea={filters.area}
                onSelectArea={(area) =>
                  setFilters((prev) => ({ ...prev, area }))
                }
                timeMode={filters.timeMode}
                t={t}
              />

              <AreaRankingTable
                records={filteredRecords}
                selectedArea={filters.area}
                onSelectArea={(area) =>
                  setFilters((prev) => ({ ...prev, area }))
                }
                t={t}
              />

              <InspectionTable
                records={filteredRecords}
                sortField={sortField}
                sortDirection={sortDirection}
                onSort={handleSort}
                onSelectRecord={setSelectedRecord}
                onCreateNew={() => setShowNewModal(true)}
                onResetFilters={() => setFilters(DEFAULT_FILTERS)}
                lang={lang}
                t={t}
              />
            </>
          )}

          {activeTab === 'weekly' && (
            <WeeklyComparisonView
              records={normalizedRecords}
              availableMonths={availableMonths}
              selectedPeriod={activeWeeklyPeriod}
              onChangePeriod={setWeeklyPeriod}
              onSelectRecord={setSelectedRecord}
              onPrintWeekly={handlePrintWeekly}
              lang={lang}
              t={t}
            />
          )}

          {activeTab === 'records' && (
            <InspectionTable
              records={filteredRecords}
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
              onSelectRecord={setSelectedRecord}
              onCreateNew={() => setShowNewModal(true)}
              onResetFilters={() => setFilters(DEFAULT_FILTERS)}
              lang={lang}
              t={t}
            />
          )}

          {activeTab === 'gallery' && (
            <PhotoGalleryView
              records={filteredRecords}
              onSelectRecord={setSelectedRecord}
              lang={lang}
              t={t}
            />
          )}

          {activeTab === 'pending' && (
            <PendingByAreaView
              records={pendingViewRecords}
              selectedArea={filters.area}
              onSelectArea={(area) =>
                setFilters((prev) => ({ ...prev, area }))
              }
              onSelectRecord={setSelectedRecord}
              onPrintFollowUp={handlePrintPendingByArea}
              lang={lang}
              t={t}
            />
          )}

          {activeTab === 'policy' && (
            <SafetyPolicyView onPrintPolicy={handlePrintPolicy} t={t} />
          )}

          {activeTab === 'setup' && (
            <GoogleSheetsSetupView
              config={connectionConfig}
              recordCount={normalizedRecords.length}
              syncing={syncing}
              syncError={syncError}
              onSaveConfig={handleSaveConfig}
              onSyncNow={() => syncFromSheet(connectionConfig)}
              onExportCsv={handleExportCsv}
              onResetDemoData={handleResetDemoData}
              lang={lang}
              t={t}
            />
          )}
        </main>
      </div>

      {selectedRecord && (
        <RecordDetailModal
          record={selectedRecord}
          connectionConfig={connectionConfig}
          onClose={() => setSelectedRecord(null)}
          onSave={handleSaveRecord}
          onDelete={handleDeleteRecord}
          onOpenPolicy={() => {
            setSelectedRecord(null);
            setActiveTab('policy');
          }}
          lang={lang}
          t={t}
        />
      )}

      {showNewModal && (
        <NewRecordModal
          existingRecords={normalizedRecords}
          connectionConfig={connectionConfig}
          onClose={() => setShowNewModal(false)}
          onCreate={handleCreateRecord}
          onOpenPolicy={() => {
            setShowNewModal(false);
            setActiveTab('policy');
          }}
          t={t}
        />
      )}

      {showPrintModal && (
        <PrintReportModal
          config={printConfig}
          onChange={setPrintConfig}
          records={normalizedRecords}
          availableMonths={availableMonths}
          onClose={() => setShowPrintModal(false)}
          onConfirmPrint={handleConfirmPrint}
          lang={lang}
          t={t}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#1B3B6F] text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}
      </div>

      {printTarget === 'pending_by_area' ? (
        <PrintablePendingByAreaReport
          records={pendingViewRecords}
          selectedArea={filters.area}
          lang={lang}
          t={t}
        />
      ) : printTarget === 'policy' ? (
        <PrintablePolicyView lang={lang} t={t} />
      ) : printTarget === 'weekly' ? (
        <PrintableWeeklyBriefing
          records={normalizedRecords}
          selectedPeriod={activeWeeklyPeriod}
          lang={lang}
          t={t}
        />
      ) : (
        <PrintableReport
          records={normalizedRecords}
          config={printConfig}
          lang={lang}
          t={t}
        />
      )}
    </>
  );
}
