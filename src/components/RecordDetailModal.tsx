import {
  ChangeEvent,
  ClipboardEvent,
  DragEvent,
  useRef,
  useState,
} from 'react';
import {
  AlertTriangle,
  Camera,
  Check,
  CheckCircle2,
  ClipboardPaste,
  HelpCircle,
  ImageOff,
  Loader2,
  Maximize2,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import {
  ACTION_STATUSES,
  ActionStatus,
  RISK_CATEGORIES,
  RISK_LEVELS,
  SAFETY_AREAS,
  SafetyRecord,
  SheetConnectionConfig,
} from '../types/safety';
import {
  compressImageFile,
  extractImageFileFromClipboard,
  uploadImageToAppsScript,
} from '../services/sheetsService';
import {
  formatDisplayDate,
  getIsoWeekString,
  getMonthYearString,
  getWeekOfMonth,
} from '../utils/dateUtils';
import { computeSlaDueDate, SLA_DAYS_BY_RISK } from '../utils/slaUtils';
import {
  EscalationBadge,
  RiskIndicator,
  StatusIndicator,
} from './StatusBadge';

interface RecordDetailModalProps {
  record: SafetyRecord;
  connectionConfig: SheetConnectionConfig;
  onClose: () => void;
  onSave: (updated: SafetyRecord) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onOpenPolicy?: () => void;
  lang: Language;
  t: TranslationDict;
}

export function RecordDetailModal({
  record,
  connectionConfig,
  onClose,
  onSave,
  onDelete,
  onOpenPolicy,
  lang,
  t,
}: RecordDetailModalProps) {
  const [form, setForm] = useState<SafetyRecord>({ ...record });
  const [showSlaHelp, setShowSlaHelp] = useState(false);
  const [dueDateAutoCalculated, setDueDateAutoCalculated] = useState(false);
  const [dueDateEditedManually, setDueDateEditedManually] = useState(false);
  const [ehsConfirmed, setEhsConfirmed] = useState(
    record.status === 'Completed'
  );
  const [saving, setSaving] = useState(false);
  const [uploadingSide, setUploadingSide] = useState<'before' | 'after' | null>(
    null
  );
  const [dragOverSide, setDragOverSide] = useState<'before' | 'after' | null>(
    null
  );
  const [pasteReadySide, setPasteReadySide] = useState<
    'before' | 'after' | null
  >(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [lightboxMode, setLightboxMode] = useState<
    null | 'before' | 'after' | 'compare'
  >(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [brokenImages, setBrokenImages] = useState<{
    before: boolean;
    after: boolean;
  }>({ before: false, after: false });

  const beforeFileInputRef = useRef<HTMLInputElement | null>(null);
  const afterFileInputRef = useRef<HTMLInputElement | null>(null);
  const beforeCardRef = useRef<HTMLDivElement | null>(null);
  const afterCardRef = useRef<HTMLDivElement | null>(null);

  const isLiveDrive =
    connectionConfig.mode === 'apps_script' &&
    Boolean(connectionConfig.webAppUrl.trim());

  const hasCloseEvidence =
    Boolean(form.afterImageUrl.trim()) ||
    Boolean(form.correctiveActionDetail.trim());

  const handleStatusChange = (status: ActionStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    if (status === 'Completed' && form.status !== 'Completed') {
      setEhsConfirmed(false);
    }
    setUploadError(null);
    setForm((prev) => ({
      ...prev,
      status,
      closedDate:
        status === 'Completed'
          ? prev.closedDate || today
          : status === 'Open' || status === 'In Progress'
            ? ''
            : prev.closedDate,
    }));
  };

  const handleDateChange = (inspectionDate: string) => {
    setDueDateAutoCalculated(true);
    setDueDateEditedManually(false);
    setForm((prev) => ({
      ...prev,
      inspectionDate,
      week: getIsoWeekString(inspectionDate) || prev.week,
      weekOfMonth: getWeekOfMonth(inspectionDate),
      monthYear: getMonthYearString(inspectionDate) || prev.monthYear,
      dueDate:
        computeSlaDueDate(inspectionDate, prev.riskLevel) || prev.dueDate,
    }));
  };

  const handleRiskLevelChange = (riskLevel: SafetyRecord['riskLevel']) => {
    setDueDateAutoCalculated(true);
    setDueDateEditedManually(false);
    setForm((prev) => ({
      ...prev,
      riskLevel,
      dueDate:
        computeSlaDueDate(prev.inspectionDate, riskLevel) || prev.dueDate,
    }));
  };

  const processImageFile = async (
    file: File | Blob,
    side: 'before' | 'after'
  ) => {
    if (file.type && !file.type.startsWith('image/')) {
      setUploadError(t.detailModal.invalidImageError);
      return;
    }

    setUploadError(null);
    setPasteReadySide(null);
    setUploadingSide(side);
    try {
      const compressed = await compressImageFile(file, 1000, 0.75);
      let finalUrl = compressed.dataUrl;

      if (isLiveDrive) {
        finalUrl = await uploadImageToAppsScript(
          connectionConfig.webAppUrl,
          `${form.id}_${side}_${compressed.fileName}`,
          compressed.mimeType,
          compressed.dataUrl
        );
      }

      setForm((prev) => ({
        ...prev,
        beforeImageUrl: side === 'before' ? finalUrl : prev.beforeImageUrl,
        afterImageUrl: side === 'after' ? finalUrl : prev.afterImageUrl,
      }));
      setBrokenImages((prev) => ({ ...prev, [side]: false }));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingSide(null);
    }
  };

  const handlePhotoUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    side: 'before' | 'after'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await processImageFile(file, side);
  };

  const handleCardPaste = async (
    e: ClipboardEvent<HTMLDivElement>,
    side: 'before' | 'after'
  ) => {
    const imageFile = extractImageFileFromClipboard(e.clipboardData);
    if (!imageFile) return;
    e.preventDefault();
    e.stopPropagation();
    await processImageFile(imageFile, side);
  };

  const handleClipboardButtonClick = async (side: 'before' | 'after') => {
    setUploadError(null);
    const cardRef = side === 'before' ? beforeCardRef : afterCardRef;
    cardRef.current?.focus();
    setPasteReadySide(side);

    if (navigator.clipboard && 'read' in navigator.clipboard) {
      try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((type) =>
            type.startsWith('image/')
          );
          if (imgType) {
            const blob = await item.getType(imgType);
            await processImageFile(blob, side);
            return;
          }
        }
      } catch {
        // Fallback to keyboard Ctrl+V when iframe blocks navigator.clipboard.read()
      }
    }
  };

  const handleDragOver = (
    e: DragEvent<HTMLDivElement>,
    side: 'before' | 'after'
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (dragOverSide !== side) {
      setDragOverSide(side);
    }
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOverSide(null);
    }
  };

  const handleDrop = async (
    e: DragEvent<HTMLDivElement>,
    side: 'before' | 'after'
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverSide(null);
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    await processImageFile(file, side);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.status === 'Completed' && (!hasCloseEvidence || !ehsConfirmed)) {
      setUploadError(t.sla.closeGuardMessage);
      return;
    }
    setSaving(true);
    setUploadError(null);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const renderPhotoCard = (
    side: 'before' | 'after',
    title: string,
    subtitle: string,
    url: string
  ) => {
    const isUploading = uploadingSide === side;
    const isDragOver = dragOverSide === side;
    const isPasteReady = pasteReadySide === side;
    const isBroken = brokenImages[side];
    const fileInputRef =
      side === 'before' ? beforeFileInputRef : afterFileInputRef;
    const cardRef = side === 'before' ? beforeCardRef : afterCardRef;

    return (
      <div
        ref={cardRef}
        tabIndex={0}
        onPaste={(e) => void handleCardPaste(e, side)}
        onDragOver={(e) => handleDragOver(e, side)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => void handleDrop(e, side)}
        onFocus={() => setPasteReadySide(side)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setPasteReadySide((prev) => (prev === side ? null : prev));
          }
        }}
        className={`border rounded-xl overflow-hidden bg-blue-50/30 flex flex-col outline-none transition-all ${
          isDragOver
            ? 'border-[#1B3B6F] ring-2 ring-[#1B3B6F]/30 bg-blue-50/60'
            : isPasteReady
              ? 'border-[#1B3B6F] ring-2 ring-[#1B3B6F]/20'
              : 'border-blue-100 focus-within:border-[#1B3B6F] focus-within:ring-2 focus-within:ring-[#1B3B6F]/20'
        }`}
      >
        <div className="px-3.5 py-2.5 bg-white border-b border-blue-100 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#1B3B6F]">{title}</div>
            <div className="text-[11px] text-slate-500">{subtitle}</div>
          </div>
          {url && !isBroken && (
            <button
              type="button"
              onClick={() => setLightboxMode(side)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 bg-white text-[11px] font-medium text-slate-700 hover:bg-slate-100 shrink-0"
            >
              <Maximize2 className="h-3 w-3" />
              {t.detailModal.zoomImage}
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => void handlePhotoUpload(e, side)}
          className="sr-only"
        />

        <div
          role={url && !isBroken ? undefined : 'button'}
          onClick={() => {
            if (!isUploading && (!url || isBroken)) {
              fileInputRef.current?.click();
            }
          }}
          className={`relative aspect-4/3 w-full flex items-center justify-center overflow-hidden transition-colors ${
            isDragOver
              ? 'bg-blue-50'
              : !url || isBroken
                ? 'bg-slate-100 hover:bg-slate-200/60 cursor-pointer'
                : 'bg-slate-100'
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2.5 px-4 text-center text-xs text-slate-700">
              <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
              <span className="font-medium">
                {isLiveDrive
                  ? t.detailModal.uploadingToDrive
                  : t.detailModal.uploadingImage}
              </span>
            </div>
          ) : url && !isBroken ? (
            <>
              <img
                src={url}
                alt={`${title} - ${form.id}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [side]: true }))
                }
                onClick={() => setLightboxMode(side)}
                className="h-full w-full object-cover cursor-zoom-in hover:scale-[1.01] transition-transform"
              />
              {isDragOver && (
                <div className="absolute inset-0 bg-blue-900/65 flex flex-col items-center justify-center gap-2 text-white text-xs font-semibold">
                  <Upload className="h-7 w-7" />
                  <span>{t.detailModal.dropHint}</span>
                </div>
              )}
            </>
          ) : (
            <div className="p-6 text-center space-y-2 select-none">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white border border-slate-200 shadow-xs">
                {isDragOver ? (
                  <Upload className="h-5 w-5 text-blue-600" />
                ) : isBroken ? (
                  <ImageOff className="h-5 w-5 text-slate-400" />
                ) : (
                  <Camera className="h-5 w-5 text-slate-500" />
                )}
              </div>
              <div className="text-xs font-semibold text-slate-700">
                {isDragOver
                  ? t.detailModal.dropHint
                  : isBroken
                    ? t.detailModal.brokenImage
                    : t.detailModal.noImage}
              </div>
              <div className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed">
                {t.detailModal.uploadOrPasteHint}
              </div>
            </div>
          )}
        </div>

        {isPasteReady && !isUploading && (
          <div className="px-3 py-1.5 bg-blue-50 border-t border-blue-100 text-[11px] font-medium text-blue-800 flex items-center gap-1.5">
            <ClipboardPaste className="h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span>{t.detailModal.pasteFocusHint}</span>
          </div>
        )}

        <div className="p-3 bg-white border-t border-slate-200 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors shrink-0 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{t.detailModal.uploadBtn}</span>
            </button>

            <button
              type="button"
              disabled={isUploading}
              onClick={() => void handleClipboardButtonClick(side)}
              title={t.detailModal.pasteShortcutHint}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors shrink-0 disabled:opacity-50"
            >
              <ClipboardPaste className="h-3.5 w-3.5 text-slate-500" />
              <span>{t.detailModal.pasteBtn}</span>
            </button>

            <input
              type="url"
              value={url}
              onChange={(e) => {
                const val = e.target.value;
                setBrokenImages((prev) => ({ ...prev, [side]: false }));
                setForm((prev) => ({
                  ...prev,
                  beforeImageUrl: side === 'before' ? val : prev.beforeImageUrl,
                  afterImageUrl: side === 'after' ? val : prev.afterImageUrl,
                }));
              }}
              placeholder={t.detailModal.urlPlaceholder}
              className="flex-1 min-w-[140px] h-8 rounded-lg border border-slate-200 px-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-record-title"
    >
      <div className="bg-white border border-blue-100 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl">
        <div className="h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#B91C1C] to-[#1B3B6F] shrink-0" />
        <div className="px-5 py-4 border-b border-blue-100 flex items-center justify-between gap-4 bg-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="modal-record-title"
                className="text-base font-bold font-mono-tabular text-[#1B3B6F]"
              >
                {form.id}
              </h2>
              <span className="text-slate-300">·</span>
              <span className="text-sm font-semibold text-slate-700">
                {form.area}
              </span>
              <StatusIndicator status={form.status} t={t} />
              <RiskIndicator level={form.riskLevel} t={t} />
              <EscalationBadge
                dueDate={form.dueDate}
                status={form.status}
                t={t}
                compact
              />
            </div>
            <div className="text-xs text-slate-500 mt-0.5 font-mono-tabular">
              {t.detailModal.inspectionDatePrefix}{' '}
              {formatDisplayDate(form.inspectionDate, lang)} ·{' '}
              {t.filter.weekOfMonthOption(form.weekOfMonth)} · {form.monthYear}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {form.beforeImageUrl && form.afterImageUrl && (
              <button
                type="button"
                onClick={() => setLightboxMode('compare')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                {t.detailModal.fullscreenCompare}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.detailModal.closeModal}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto p-5 space-y-6"
        >
          {uploadError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
              {uploadError}
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-[#1B3B6F]">
                {t.detailModal.photoSectionTitle}
              </h3>
              <span className="text-[11px] text-slate-500">
                {isLiveDrive
                  ? t.detailModal.driveAutoNote
                  : t.detailModal.zoomHint}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderPhotoCard(
                'before',
                t.detailModal.beforeTitle,
                t.detailModal.beforeSubtitle,
                form.beforeImageUrl
              )}
              {renderPhotoCard(
                'after',
                t.detailModal.afterTitle,
                t.detailModal.afterSubtitle,
                form.afterImageUrl
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldStatus}
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  handleStatusChange(e.target.value as ActionStatus)
                }
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {ACTION_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {t.statusLabels[s]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  {t.detailModal.fieldRiskLevel}
                </label>
                <button
                  type="button"
                  onClick={() => setShowSlaHelp((prev) => !prev)}
                  title={t.sla.helpTooltip}
                  aria-label={t.sla.helpTooltip}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#1B3B6F] hover:bg-blue-50 transition-colors"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>SLA</span>
                </button>
              </div>
              <select
                value={form.riskLevel}
                onChange={(e) =>
                  handleRiskLevelChange(
                    e.target.value as SafetyRecord['riskLevel']
                  )
                }
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {RISK_LEVELS.map((r) => (
                  <option key={r} value={r}>
                    {t.riskLabels[r]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldArea}
              </label>
              <select
                value={form.area}
                onChange={(e) =>
                  setForm({
                    ...form,
                    area: e.target.value as SafetyRecord['area'],
                  })
                }
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {SAFETY_AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldRiskCategory}
              </label>
              <select
                value={form.riskCategory}
                onChange={(e) =>
                  setForm({ ...form, riskCategory: e.target.value })
                }
                className="w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {RISK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {t.categoryLabels[c] || c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldAssignee}
              </label>
              <input
                type="text"
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldInspectionDate}
              </label>
              <input
                type="date"
                value={form.inspectionDate}
                onChange={(e) => handleDateChange(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldDueDate}
              </label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => {
                  setDueDateEditedManually(true);
                  setDueDateAutoCalculated(false);
                  setForm({ ...form, dueDate: e.target.value });
                }}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
              {(dueDateAutoCalculated || dueDateEditedManually) && (
                <p className="mt-1 text-[11px] text-slate-500">
                  {dueDateEditedManually
                    ? t.sla.manualDueHint
                    : t.sla.autoDueHint(SLA_DAYS_BY_RISK[form.riskLevel])}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldClosedDate}
              </label>
              <input
                type="date"
                value={form.closedDate}
                onChange={(e) =>
                  setForm({ ...form, closedDate: e.target.value })
                }
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {showSlaHelp && (
              <div className="md:col-span-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1B3B6F]">
                    {t.sla.helpPopoverTitle}
                  </span>
                  <div className="flex items-center gap-2">
                    {onOpenPolicy && (
                      <button
                        type="button"
                        onClick={onOpenPolicy}
                        className="text-[11px] font-semibold text-[#B91C1C] hover:underline"
                      >
                        {t.sla.viewFullPolicy}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowSlaHelp(false)}
                      className="text-slate-400 hover:text-slate-700"
                      aria-label={t.detailModal.closeModal}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 text-[11px]">
                  {t.policy.sec2Rows.map((row) => (
                    <div
                      key={row.level}
                      className={`rounded border px-2.5 py-1.5 space-y-0.5 ${
                        row.level === 'Critical'
                          ? 'border-red-200 bg-red-50 text-[#B91C1C]'
                          : 'border-blue-100 bg-white text-slate-700'
                      }`}
                    >
                      <div className="font-semibold">{row.levelLabel}</div>
                      <div className="font-mono-tabular font-bold">
                        {row.slaText}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {form.riskLevel === 'Critical' && form.status !== 'Completed' && (
              <div className="md:col-span-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-red-900">
                <ShieldAlert className="h-5 w-5 text-[#B91C1C] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-xs sm:text-sm font-bold text-[#B91C1C]">
                    {t.sla.criticalBannerTitle}
                  </div>
                  <p className="text-xs text-red-800 leading-relaxed">
                    {t.sla.criticalBannerDesc}
                  </p>
                </div>
              </div>
            )}

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldUnsafeDetail}
              </label>
              <textarea
                rows={2}
                value={form.unsafeConditionDetail}
                onChange={(e) =>
                  setForm({ ...form, unsafeConditionDetail: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.detailModal.fieldCorrectiveDetail}
              </label>
              <textarea
                rows={2}
                value={form.correctiveActionDetail}
                onChange={(e) =>
                  setForm({ ...form, correctiveActionDetail: e.target.value })
                }
                placeholder={t.detailModal.correctivePlaceholder}
                className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {form.status === 'Completed' && (
              <div
                className={`md:col-span-3 rounded-xl border p-4 space-y-2.5 ${
                  hasCloseEvidence && ehsConfirmed
                    ? 'border-emerald-200 bg-emerald-50/70'
                    : 'border-amber-300 bg-amber-50'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {hasCloseEvidence && ehsConfirmed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-slate-900">
                      {t.sla.closeGuardTitle}
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {t.sla.closeGuardMessage}
                    </p>
                  </div>
                </div>
                <div className="pl-7 space-y-2 text-xs">
                  <div
                    className={`flex items-center gap-1.5 font-medium ${
                      hasCloseEvidence ? 'text-emerald-800' : 'text-[#B91C1C]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.sla.closeGuardEvidenceCheck}</span>
                  </div>
                  <label className="flex items-start gap-2 cursor-pointer text-slate-900 font-semibold">
                    <input
                      type="checkbox"
                      checked={ehsConfirmed}
                      onChange={(e) => {
                        setEhsConfirmed(e.target.checked);
                        setUploadError(null);
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1B3B6F] focus:ring-[#1B3B6F]"
                    />
                    <span>{t.sla.closeGuardVerifyCheckbox}</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 text-xs font-medium text-[#B91C1C] hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t.detailModal.deleteBtn}
                </button>
              ) : (
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-medium text-[#B91C1C]">
                    {t.detailModal.confirmDeletePrompt(form.id)}
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      setSaving(true);
                      await onDelete(form.id);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#B91C1C] text-xs font-medium text-white hover:bg-[#991B1B]"
                  >
                    {t.detailModal.confirmDeleteBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-3 py-1.5 rounded-lg border border-blue-200 text-xs font-medium text-[#1B3B6F] hover:bg-blue-50"
                  >
                    {t.detailModal.cancelBtn}
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-blue-200 bg-white text-xs sm:text-sm font-medium text-[#1B3B6F] hover:bg-blue-50"
              >
                {t.detailModal.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={saving || uploadingSide !== null}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#1B3B6F] text-xs sm:text-sm font-medium text-white hover:bg-[#152E58] disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                <span>
                  {isLiveDrive
                    ? t.detailModal.saveAndSync
                    : t.detailModal.saveBtn}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {lightboxMode && (
        <div
          className="fixed inset-0 z-60 bg-slate-950/92 flex flex-col p-4 sm:p-6"
          onClick={() => setLightboxMode(null)}
        >
          <div
            className="flex items-center justify-between text-white pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular font-bold text-sm">
                {form.id}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-sm text-slate-200">{form.area}</span>
            </div>
            <div className="flex items-center gap-2">
              {form.beforeImageUrl && (
                <button
                  type="button"
                  onClick={() => setLightboxMode('before')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                    lightboxMode === 'before'
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Before
                </button>
              )}
              {form.afterImageUrl && (
                <button
                  type="button"
                  onClick={() => setLightboxMode('after')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                    lightboxMode === 'after'
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  After
                </button>
              )}
              {form.beforeImageUrl && form.afterImageUrl && (
                <button
                  type="button"
                  onClick={() => setLightboxMode('compare')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                    lightboxMode === 'compare'
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {t.detailModal.compareSideBySide}
                </button>
              )}
              <button
                type="button"
                onClick={() => setLightboxMode(null)}
                aria-label={t.detailModal.closeLightbox}
                className="ml-2 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxMode === 'compare' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-6xl max-h-full">
                <div className="flex flex-col items-center gap-2 min-h-0">
                  <span className="text-xs font-semibold text-amber-300">
                    {t.detailModal.beforeBadge}
                  </span>
                  <img
                    src={form.beforeImageUrl}
                    alt={`Before ${form.id}`}
                    referrerPolicy="no-referrer"
                    className="max-h-[72vh] w-full object-contain rounded-lg border border-white/10 bg-black/40"
                  />
                </div>
                <div className="flex flex-col items-center gap-2 min-h-0">
                  <span className="text-xs font-semibold text-emerald-300">
                    {t.detailModal.afterBadge}
                  </span>
                  <img
                    src={form.afterImageUrl}
                    alt={`After ${form.id}`}
                    referrerPolicy="no-referrer"
                    className="max-h-[72vh] w-full object-contain rounded-lg border border-white/10 bg-black/40"
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 max-w-5xl max-h-full">
                <span className="text-xs font-semibold text-slate-300">
                  {lightboxMode === 'before'
                    ? t.detailModal.beforeBadge
                    : t.detailModal.afterBadge}
                </span>
                <img
                  src={
                    lightboxMode === 'before'
                      ? form.beforeImageUrl
                      : form.afterImageUrl
                  }
                  alt={`${lightboxMode} ${form.id}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[76vh] max-w-full object-contain rounded-lg border border-white/10"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
