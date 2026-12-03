import { INITIAL_SAFETY_RECORDS } from '../data/seedData';
import {
  ActionStatus,
  RiskLevel,
  SafetyArea,
  SafetyRecord,
  SAFETY_AREAS,
  SheetConnectionConfig,
} from '../types/safety';
import {
  getIsoWeekString,
  getMonthYearString,
  getWeekOfMonth,
} from '../utils/dateUtils';

export const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbznmWyYsTa1PsrsjFSawgtiI8QHEB8fYoRXf2NsuzgG48--BnsWxQf7cylAo7IhrlAPqA/exec';

const RECORDS_STORAGE_KEY = 'safetrack_ehs_records_v1';
const CONFIG_STORAGE_KEY = 'safetrack_ehs_sheet_config_v2';

export function loadLocalRecords(): SafetyRecord[] {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(
        RECORDS_STORAGE_KEY,
        JSON.stringify(INITIAL_SAFETY_RECORDS)
      );
      return INITIAL_SAFETY_RECORDS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_SAFETY_RECORDS;
    return parsed.map((item) => ({
      ...item,
      weekOfMonth:
        typeof item.weekOfMonth === 'number' &&
        item.weekOfMonth >= 1 &&
        item.weekOfMonth <= 5
          ? item.weekOfMonth
          : getWeekOfMonth(item.inspectionDate),
    }));
  } catch {
    return INITIAL_SAFETY_RECORDS;
  }
}

export function saveLocalRecords(records: SafetyRecord[]): void {
  try {
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadConnectionConfig(): SheetConnectionConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SheetConnectionConfig>;
      return {
        mode: parsed.mode || 'apps_script',
        webAppUrl: parsed.webAppUrl || DEFAULT_APPS_SCRIPT_URL,
        sheetName: parsed.sheetName || 'UnsafeConditions',
        lastSyncedAt: parsed.lastSyncedAt || null,
      };
    }
  } catch {
    // fallback
  }
  return {
    mode: 'apps_script',
    webAppUrl: DEFAULT_APPS_SCRIPT_URL,
    sheetName: 'UnsafeConditions',
    lastSyncedAt: null,
  };
}

export function saveConnectionConfig(config: SheetConnectionConfig): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore
  }
}

function normalizeArea(val: string): SafetyArea {
  const s = String(val || '').trim();
  const found = SAFETY_AREAS.find(
    (a) => a.toLowerCase() === s.toLowerCase()
  );
  if (found) return found;
  if (s.toUpperCase().includes('WH')) return '1. WH A';
  if (s.toUpperCase().includes('ATE')) return '2. ATE';
  if (s.toUpperCase().includes('UV')) return '3. UV';
  if (s.toUpperCase().includes('PVC')) return '4. PVC';
  return '5. Other';
}

function normalizeRiskLevel(val: string): RiskLevel {
  const s = String(val || '').trim().toLowerCase();
  if (s === 'critical') return 'Critical';
  if (s === 'high') return 'High';
  if (s === 'low') return 'Low';
  return 'Medium';
}

function normalizeStatus(val: string): ActionStatus {
  const s = String(val || '').trim().toLowerCase();
  if (s === 'completed' || s === 'closed' || s === 'done') return 'Completed';
  if (s === 'in progress' || s === 'in-progress') return 'In Progress';
  if (s === 'overdue') return 'Overdue';
  return 'Open';
}

function normalizeDateField(val: unknown): string {
  if (!val) return '';
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
    return s.slice(0, 10);
  }
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    return d.toISOString().slice(0, 10);
  }
  return s;
}

function pickField(
  obj: Record<string, unknown>,
  keys: string[]
): string {
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== '') {
      return String(obj[k]);
    }
  }
  const lowerMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(obj)) {
    lowerMap.set(k.toLowerCase().trim(), v);
  }
  for (const k of keys) {
    const val = lowerMap.get(k.toLowerCase().trim());
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      return String(val);
    }
  }
  return '';
}

function mapRawRowToRecord(
  raw: Record<string, unknown>,
  index: number
): SafetyRecord {
  const inspectionDate =
    normalizeDateField(
      pickField(raw, ['inspectionDate', 'Inspection Date', 'date', 'Date'])
    ) || new Date().toISOString().slice(0, 10);

  const rawWom = Number(
    pickField(raw, ['weekOfMonth', 'Week of Month', 'week_of_month'])
  );
  const weekOfMonth =
    !isNaN(rawWom) && rawWom >= 1 && rawWom <= 5
      ? rawWom
      : getWeekOfMonth(inspectionDate);

  return {
    id:
      pickField(raw, ['id', 'ID', 'Id', 'recordId']) ||
      `UC-SHEET-${String(index + 1).padStart(3, '0')}`,
    inspectionDate,
    week:
      pickField(raw, ['week', 'Week']) || getIsoWeekString(inspectionDate),
    weekOfMonth,
    monthYear:
      pickField(raw, ['monthYear', 'Month-Year', 'month', 'Month']) ||
      getMonthYearString(inspectionDate),
    area: normalizeArea(pickField(raw, ['area', 'Area'])),
    riskCategory:
      pickField(raw, ['riskCategory', 'Risk Category', 'category']) || 'Other',
    unsafeConditionDetail: pickField(raw, [
      'unsafeConditionDetail',
      'Unsafe Condition Detail',
      'detail',
      'description',
    ]),
    riskLevel: normalizeRiskLevel(
      pickField(raw, ['riskLevel', 'Risk Level', 'risk'])
    ),
    assignee: pickField(raw, ['assignee', 'Assignee', 'owner']),
    dueDate: normalizeDateField(pickField(raw, ['dueDate', 'Due Date'])),
    closedDate: normalizeDateField(
      pickField(raw, ['closedDate', 'Closed Date'])
    ),
    status: normalizeStatus(pickField(raw, ['status', 'Status'])),
    correctiveActionDetail: pickField(raw, [
      'correctiveActionDetail',
      'Corrective Action Detail',
      'correctiveAction',
      'action',
    ]),
    beforeImageUrl: pickField(raw, [
      'beforeImageUrl',
      'Before Image URL',
      'beforeImage',
    ]),
    afterImageUrl: pickField(raw, [
      'afterImageUrl',
      'After Image URL',
      'afterImage',
    ]),
  };
}

export async function fetchRecordsFromAppsScript(
  webAppUrl: string
): Promise<{ rows: SafetyRecord[]; sheetName?: string }> {
  const targetUrl = webAppUrl.trim();
  const separator = targetUrl.includes('?') ? '&' : '?';
  const res = await fetch(`${targetUrl}${separator}_t=${Date.now()}`, {
    method: 'GET',
    redirect: 'follow',
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: Unable to connect to Google Apps Script`);
  }

  const data = await res.json();

  let rawList: Record<string, unknown>[] = [];
  let sheetName: string | undefined;

  if (Array.isArray(data)) {
    rawList = data;
  } else if (data && typeof data === 'object') {
    if (data.status === 'error') {
      throw new Error(data.message || 'Google Sheets returned an error');
    }
    sheetName = data.sheetName;
    if (Array.isArray(data.rows)) {
      rawList = data.rows;
    } else if (Array.isArray(data.data)) {
      rawList = data.data;
    } else if (Array.isArray(data.items)) {
      rawList = data.items;
    } else if (Array.isArray(data.values) && data.values.length > 1) {
      const headers = data.values[0].map((h: unknown) => String(h || ''));
      rawList = data.values.slice(1).map((row: unknown[]) => {
        const obj: Record<string, unknown> = {};
        headers.forEach((h: string, i: number) => {
          obj[h] = row[i];
        });
        return obj;
      });
    } else if (data.status !== 'ok') {
      throw new Error(data.message || 'Invalid response format from Google Sheets');
    }
  }

  const normalized: SafetyRecord[] = rawList
    .filter((item) => item && typeof item === 'object')
    .map((item, idx) => mapRawRowToRecord(item, idx));

  return { rows: normalized, sheetName };
}

/**
 * Sends JSON payload via POST to Google Apps Script Web App.
 * Uses text/plain to avoid CORS preflight, and falls back to mode: 'no-cors'
 * if the Apps Script deployment blocks reading the redirected response.
 */
async function postToAppsScript(
  webAppUrl: string,
  payload: Record<string, unknown>
): Promise<{ opaque: boolean; json?: Record<string, unknown> }> {
  const targetUrl = webAppUrl.trim();
  const body = JSON.stringify(payload);

  try {
    const res = await fetch(targetUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const text = await res.text();
    let json: Record<string, unknown> | undefined;
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      return { opaque: false };
    }
    if (json?.status === 'error') {
      throw new Error(String(json.message || 'Google Sheets error'));
    }
    return { opaque: false, json };
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('HTTP ')) {
      throw err;
    }
    // Fallback to no-cors POST so Google Apps Script doPost(e) still receives the JSON payload
    await fetch(targetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body,
    });
    return { opaque: true };
  }
}

export async function upsertRecordToAppsScript(
  webAppUrl: string,
  record: SafetyRecord
): Promise<void> {
  await postToAppsScript(webAppUrl, {
    action: 'upsert',
    record,
    ...record,
  });
}

export async function deleteRecordFromAppsScript(
  webAppUrl: string,
  id: string
): Promise<void> {
  await postToAppsScript(webAppUrl, {
    action: 'delete',
    id,
  });
}

export async function uploadImageToAppsScript(
  webAppUrl: string,
  fileName: string,
  mimeType: string,
  base64Data: string
): Promise<string> {
  const result = await postToAppsScript(webAppUrl, {
    action: 'uploadImage',
    fileName,
    mimeType,
    base64Data,
  });
  if (!result.opaque && result.json?.url) {
    return String(result.json.url);
  }
  // If no-cors opaque response occurred, return compressed Data URL as resilient fallback
  return base64Data;
}

/**
 * Extracts an image File from a ClipboardEvent's DataTransfer (supports Excel, Word, LINE, screenshots).
 */
export function extractImageFileFromClipboard(
  clipboardData: DataTransfer | null
): File | null {
  if (!clipboardData) return null;

  if (clipboardData.files && clipboardData.files.length > 0) {
    for (let i = 0; i < clipboardData.files.length; i++) {
      const f = clipboardData.files[i];
      if (f.type.startsWith('image/')) {
        return f;
      }
    }
  }

  if (clipboardData.items && clipboardData.items.length > 0) {
    for (let i = 0; i < clipboardData.items.length; i++) {
      const item = clipboardData.items[i];
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) return file;
      }
    }
  }

  return null;
}

/**
 * Compresses and resizes an uploaded or pasted image (File/Blob) via HTML5 Canvas
 * to maxWidth 1000px and JPEG quality 0.75 so it uploads reliably to Google Apps Script / Drive.
 */
export function compressImageFile(
  file: File | Blob,
  maxWidth = 1000,
  quality = 0.75
): Promise<{ dataUrl: string; mimeType: string; fileName: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Unable to process image'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const mimeType = 'image/jpeg';
        const dataUrl = canvas.toDataURL(mimeType, quality);
        const rawName =
          'name' in file && typeof file.name === 'string' && file.name
            ? file.name.replace(/\.[^.]+$/, '')
            : `pasted_${Date.now()}`;
        resolve({
          dataUrl,
          mimeType,
          fileName: `${rawName}.jpg`,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
