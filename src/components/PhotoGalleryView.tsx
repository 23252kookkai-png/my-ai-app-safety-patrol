import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import { Language, TranslationDict } from '../i18n/translations';
import { SafetyRecord } from '../types/safety';
import { formatDisplayDate } from '../utils/dateUtils';
import { RiskIndicator, StatusIndicator } from './StatusBadge';

interface PhotoGalleryViewProps {
  records: SafetyRecord[];
  onSelectRecord: (record: SafetyRecord) => void;
  lang: Language;
  t: TranslationDict;
}

export function PhotoGalleryView({
  records,
  onSelectRecord,
  lang,
  t,
}: PhotoGalleryViewProps) {
  const [filterMode, setFilterMode] = useState<'with_photos' | 'all'>(
    'with_photos'
  );

  const photosCount = records.filter(
    (r) => r.beforeImageUrl || r.afterImageUrl
  ).length;

  const visibleRecords =
    filterMode === 'with_photos'
      ? records.filter((r) => r.beforeImageUrl || r.afterImageUrl)
      : records;

  return (
    <section className="space-y-4">
      <div className="bg-white/95 border border-blue-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div>
          <h2 className="text-sm font-semibold text-[#1B3B6F]">
            {t.gallery.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.gallery.subtitle}</p>
        </div>
        <div className="inline-flex p-1 bg-blue-50/80 border border-blue-100 rounded-lg shrink-0 self-start">
          <button
            type="button"
            onClick={() => setFilterMode('with_photos')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'with_photos'
                ? 'bg-[#1B3B6F] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1B3B6F]'
            }`}
          >
            {t.gallery.withPhotosOnly(photosCount)}
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterMode === 'all'
                ? 'bg-[#1B3B6F] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#1B3B6F]'
            }`}
          >
            {t.gallery.allItems(records.length)}
          </button>
        </div>
      </div>

      {visibleRecords.length === 0 ? (
        <div className="bg-white/95 border border-blue-100 rounded-xl p-10 text-center text-sm text-slate-500 shadow-xs">
          {t.gallery.empty}
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {visibleRecords.map((r) => (
            <article
              key={r.id}
              onClick={() => onSelectRecord(r)}
              className="bg-white/95 border border-blue-100 rounded-xl overflow-hidden hover:border-blue-300 transition-colors cursor-pointer flex flex-col shadow-xs"
            >
              <div className="px-4 py-3 border-b border-blue-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs min-w-0">
                  <span className="font-mono-tabular font-bold text-[#1B3B6F]">
                    {r.id}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="font-semibold text-slate-700 truncate">
                    {r.area}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="font-mono-tabular text-slate-500">
                    {formatDisplayDate(r.inspectionDate, lang)}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <RiskIndicator level={r.riskLevel} t={t} />
                  <StatusIndicator status={r.status} t={t} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px bg-blue-100">
                <div className="bg-slate-100 relative aspect-4/3">
                  <span className="absolute top-2 left-2 z-10 rounded bg-[#B91C1C]/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    BEFORE
                  </span>
                  {r.beforeImageUrl ? (
                    <img
                      src={r.beforeImageUrl}
                      alt={`Before ${r.id}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center text-slate-400 text-xs gap-1">
                      <Camera className="h-5 w-5" />
                      <span>{t.gallery.noBefore}</span>
                    </div>
                  )}
                </div>

                <div className="bg-slate-100 relative aspect-4/3">
                  <span className="absolute top-2 left-2 z-10 rounded bg-[#1B3B6F]/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    AFTER
                  </span>
                  {r.afterImageUrl ? (
                    <img
                      src={r.afterImageUrl}
                      alt={`After ${r.id}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center text-slate-400 text-xs gap-1">
                      <Camera className="h-5 w-5" />
                      <span>{t.gallery.awaitingAfter}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-slate-900 line-clamp-2">
                    {r.unsafeConditionDetail}
                  </p>
                  {r.correctiveActionDetail && (
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {t.gallery.actionPrefix} {r.correctiveActionDetail}
                    </p>
                  )}
                </div>
                <div className="pt-2 border-t border-blue-100 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {t.gallery.assigneePrefix} {r.assignee || '—'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#1B3B6F]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    {t.gallery.zoomUpdate}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
