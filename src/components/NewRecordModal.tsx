import {
  ChangeEvent,
  ClipboardEvent,
  DragEvent,
  useRef,
  useState,
} from 'react';
import {
  Camera,
  ClipboardPaste,
  Loader2,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import { TranslationDict } from '../i18n/translations';
import {
  ACTION_STATUSES,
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
  generateNextId,
  getIsoWeekString,
  getMonthYearString,
  getWeekOfMonth,
} from '../utils/dateUtils';

interface NewRecordModalProps {
  existingRecords: SafetyRecord[];
  connectionConfig: SheetConnectionConfig;
  onClose: () => void;
  onCreate: (record: SafetyRecord) => Promise<void>;
  t: TranslationDict;
}

export function NewRecordModal({
  existingRecords,
  connectionConfig,
  onClose,
  onCreate,
  t,
}: NewRecordModalProps) {
  const today = new Date().toISOString().slice(0, 10);
  const nextWeekDate = new Date(Date.now() + 5 * 86400000)
    .toISOString()
    .slice(0, 10);

  const [form, setForm] = useState<SafetyRecord>({
    id: generateNextId(existingRecords),
    inspectionDate: today,
    week: getIsoWeekString(today),
    weekOfMonth: getWeekOfMonth(today),
    monthYear: getMonthYearString(today),
    area: '1. WH A',
    riskCategory: RISK_CATEGORIES[0],
    unsafeConditionDetail: '',
    riskLevel: 'Medium',
    assignee: '',
    dueDate: nextWeekDate,
    closedDate: '',
    status: 'Open',
    correctiveActionDetail: '',
    beforeImageUrl: '',
    afterImageUrl: '',
  });

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [pasteReady, setPasteReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dropZoneRef = useRef<HTMLDivElement | null>(null);

  const isLiveDrive =
    connectionConfig.mode === 'apps_script' &&
    Boolean(connectionConfig.webAppUrl.trim());

  const handleInspectionDate = (dateVal: string) => {
    setForm((prev) => ({
      ...prev,
      inspectionDate: dateVal,
      week: getIsoWeekString(dateVal) || prev.week,
      weekOfMonth: getWeekOfMonth(dateVal),
      monthYear: getMonthYearString(dateVal) || prev.monthYear,
    }));
  };

  const processBeforeImage = async (file: File | Blob) => {
    if (file.type && !file.type.startsWith('image/')) {
      setError(t.detailModal.invalidImageError);
      return;
    }
    setUploading(true);
    setPasteReady(false);
    setError(null);
    try {
      const compressed = await compressImageFile(file, 1000, 0.75);
      let url = compressed.dataUrl;
      if (isLiveDrive) {
        url = await uploadImageToAppsScript(
          connectionConfig.webAppUrl,
          `${form.id}_before_${compressed.fileName}`,
          compressed.mimeType,
          compressed.dataUrl
        );
      }
      setForm((prev) => ({ ...prev, beforeImageUrl: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleUploadBefore = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await processBeforeImage(file);
  };

  const handlePaste = async (e: ClipboardEvent<HTMLDivElement>) => {
    const imageFile = extractImageFileFromClipboard(e.clipboardData);
    if (!imageFile) return;
    e.preventDefault();
    e.stopPropagation();
    await processBeforeImage(imageFile);
  };

  const handleClipboardButton = async () => {
    setError(null);
    dropZoneRef.current?.focus();
    setPasteReady(true);
    if (navigator.clipboard && 'read' in navigator.clipboard) {
      try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((type) =>
            type.startsWith('image/')
          );
          if (imgType) {
            const blob = await item.getType(imgType);
            await processBeforeImage(blob);
            return;
          }
        }
      } catch {
        // Fallback to Ctrl+V when clipboard.read() is blocked
      }
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOver(false);
    }
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    await processBeforeImage(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onCreate(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-record-title"
    >
      <div className="bg-white border border-blue-100 rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl">
        <div className="h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#B91C1C] to-[#1B3B6F] shrink-0" />
        <div className="px-5 py-4 border-b border-blue-100 flex items-center justify-between">
          <div>
            <h2
              id="new-record-title"
              className="text-base font-bold text-[#1B3B6F]"
            >
              {t.newModal.title}
            </h2>
            <p className="text-xs text-slate-500 font-mono-tabular mt-0.5">
              {t.newModal.autoIdPrefix} {form.id} ·{' '}
              {t.filter.weekOfMonthOption(form.weekOfMonth)} · {form.monthYear}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detailModal.closeModal}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto p-5 space-y-4"
        >
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.newModal.fieldDate}
              </label>
              <input
                type="date"
                value={form.inspectionDate}
                onChange={(e) => handleInspectionDate(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.newModal.fieldArea}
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
                {t.newModal.fieldCategory}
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
                {t.newModal.fieldRisk}
              </label>
              <select
                value={form.riskLevel}
                onChange={(e) =>
                  setForm({
                    ...form,
                    riskLevel: e.target.value as SafetyRecord['riskLevel'],
                  })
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
                {t.newModal.fieldAssignee}
              </label>
              <input
                type="text"
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                placeholder={t.newModal.assigneePlaceholder}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.newModal.fieldDueDate}
              </label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm font-mono-tabular text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t.newModal.fieldUnsafeDetail}
            </label>
            <textarea
              rows={3}
              value={form.unsafeConditionDetail}
              onChange={(e) =>
                setForm({ ...form, unsafeConditionDetail: e.target.value })
              }
              placeholder={t.newModal.unsafePlaceholder}
              className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.newModal.fieldInitialStatus}
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as SafetyRecord['status'],
                  })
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
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.newModal.fieldInitialAction}
              </label>
              <input
                type="text"
                value={form.correctiveActionDetail}
                onChange={(e) =>
                  setForm({ ...form, correctiveActionDetail: e.target.value })
                }
                placeholder={t.newModal.actionPlaceholder}
                className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div
            ref={dropZoneRef}
            tabIndex={0}
            onPaste={(e) => void handlePaste(e)}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={(e) => void handleDrop(e)}
            onFocus={() => setPasteReady(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setPasteReady(false);
              }
            }}
            className={`border rounded-xl p-3.5 space-y-2.5 outline-none transition-all ${
              dragOver
                ? 'border-[#1B3B6F] ring-2 ring-[#1B3B6F]/30 bg-blue-50/50'
                : pasteReady
                  ? 'border-[#1B3B6F] ring-2 ring-[#1B3B6F]/20 bg-blue-50/30'
                  : 'border-blue-100 bg-blue-50/20'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                {t.newModal.beforePhotoLabel}
              </span>
              {uploading && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  {isLiveDrive
                    ? t.detailModal.uploadingToDrive
                    : t.newModal.uploading}
                </span>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleUploadBefore(e)}
              className="sr-only"
            />

            {!form.beforeImageUrl && (
              <div
                role="button"
                onClick={() => !uploading && fileInputRef.current?.click()}
                className="rounded-lg border border-dashed border-slate-300 bg-white hover:bg-slate-50 p-4 text-center cursor-pointer transition-colors"
              >
                {uploading ? (
                  <div className="flex flex-col items-center gap-2 py-2 text-xs text-slate-600">
                    <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                    <span>
                      {isLiveDrive
                        ? t.detailModal.uploadingToDrive
                        : t.detailModal.uploadingImage}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <Camera className="h-6 w-6 text-slate-400 mx-auto" />
                    <div className="text-xs font-medium text-slate-700">
                      {dragOver
                        ? t.detailModal.dropHint
                        : t.detailModal.noImage}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t.detailModal.uploadOrPasteHint}
                    </div>
                  </div>
                )}
              </div>
            )}

            {pasteReady && !uploading && (
              <div className="text-[11px] font-medium text-blue-800 flex items-center gap-1.5">
                <ClipboardPaste className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                <span>{t.detailModal.pasteFocusHint}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 shrink-0 disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{t.newModal.chooseFile}</span>
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={() => void handleClipboardButton()}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 shrink-0 disabled:opacity-50"
              >
                <ClipboardPaste className="h-3.5 w-3.5 text-slate-500" />
                <span>{t.detailModal.pasteBtn}</span>
              </button>
              <input
                type="url"
                value={form.beforeImageUrl}
                onChange={(e) =>
                  setForm({ ...form, beforeImageUrl: e.target.value })
                }
                placeholder={t.newModal.urlPlaceholder}
                className="flex-1 min-w-[160px] h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {form.beforeImageUrl && (
              <div className="mt-2 aspect-video max-h-44 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 relative">
                {uploading ? (
                  <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-xs text-slate-700 bg-slate-100">
                    <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                    <span>{t.detailModal.uploadingToDrive}</span>
                  </div>
                ) : (
                  <img
                    src={form.beforeImageUrl}
                    alt="Before preview"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-blue-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-blue-200 bg-white text-xs sm:text-sm font-medium text-[#1B3B6F] hover:bg-blue-50"
            >
              {t.newModal.cancel}
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#B91C1C] text-xs sm:text-sm font-medium text-white hover:bg-[#991B1B] disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              <span>{t.newModal.submit}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
