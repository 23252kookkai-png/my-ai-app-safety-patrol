import { INITIAL_SAFETY_RECORDS } from '../data/seedData';
import {
  ActionStatus,
  RiskLevel,
  SafetyArea,
  SafetyRecord,
  SAFETY_AREAS,
  SheetConnectionConfig,
} from '../types/safety';
import { getIsoWeekString, getMonthYearString } from '../utils/dateUtils';

const RECORDS_STORAGE_KEY = 'safetrack_ehs_records_v1';
const CONFIG_STORAGE_KEY = 'safetrack_ehs_sheet_config_v1';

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
    return Array.isArray(parsed) ? parsed : INITIAL_SAFETY_RECORDS;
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
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }
  return {
    mode: 'local',
    webAppUrl: '',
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
  const found = SAFETY_AREAS.find(
    (a) => a.toLowerCase() === String(val).trim().toLowerCase()
  );
  if (found) return found;
  if (val.includes('WH')) return '1. WH A';
  if (val.includes('ATE')) return '2. ATE';
  if (val.includes('UV')) return '3. UV';
  if (val.includes('PVC')) return '4. PVC';
  return '5. Other';
}

function normalizeRiskLevel(val: string): RiskLevel {
  const s = String(val).trim().toLowerCase();
  if (s === 'critical') return 'Critical';
  if (s === 'high') return 'High';
  if (s === 'low') return 'Low';
  return 'Medium';
}

function normalizeStatus(val: string): ActionStatus {
  const s = String(val).trim().toLowerCase();
  if (s === 'completed' || s === 'closed' || s === 'done') return 'Completed';
  if (s === 'in progress' || s === 'in-progress') return 'In Progress';
  if (s === 'overdue') return 'Overdue';
  return 'Open';
}

export async function fetchRecordsFromAppsScript(
  webAppUrl: string
): Promise<{ rows: SafetyRecord[]; sheetName?: string }> {
  const res = await fetch(webAppUrl.trim(), {
    method: 'GET',
    redirect: 'follow',
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ไม่สามารถเชื่อมต่อ Google Apps Script ได้`);
  }
  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.rows)) {
    throw new Error(data.message || 'รูปแบบข้อมูลจาก Google Sheets ไม่ถูกต้อง');
  }

  const normalized: SafetyRecord[] = data.rows.map((r: Partial<SafetyRecord>) => {
    const inspectionDate = r.inspectionDate || '2026-12-01';
    return {
      id: r.id || 'UC-UNKNOWN',
      inspectionDate,
      week: r.week || getIsoWeekString(inspectionDate),
      monthYear: r.monthYear || getMonthYearString(inspectionDate),
      area: normalizeArea(r.area || '5. Other'),
      riskCategory: r.riskCategory || 'Other',
      unsafeConditionDetail: r.unsafeConditionDetail || '',
      riskLevel: normalizeRiskLevel(r.riskLevel || 'Medium'),
      assignee: r.assignee || '',
      dueDate: r.dueDate || '',
      closedDate: r.closedDate || '',
      status: normalizeStatus(r.status || 'Open'),
      correctiveActionDetail: r.correctiveActionDetail || '',
      beforeImageUrl: r.beforeImageUrl || '',
      afterImageUrl: r.afterImageUrl || '',
    };
  });

  return { rows: normalized, sheetName: data.sheetName };
}

export async function upsertRecordToAppsScript(
  webAppUrl: string,
  record: SafetyRecord
): Promise<void> {
  const res = await fetch(webAppUrl.trim(), {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'upsert',
      record,
    }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: บันทึกข้อมูลไปยัง Google Sheets ไม่สำเร็จ`);
  }
  const data = await res.json();
  if (data.status !== 'ok') {
    throw new Error(data.message || 'บันทึกข้อมูลไม่สำเร็จ');
  }
}

export async function deleteRecordFromAppsScript(
  webAppUrl: string,
  id: string
): Promise<void> {
  const res = await fetch(webAppUrl.trim(), {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'delete',
      id,
    }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ลบข้อมูลไม่สำเร็จ`);
  }
  const data = await res.json();
  if (data.status !== 'ok') {
    throw new Error(data.message || 'ลบข้อมูลไม่สำเร็จ');
  }
}

export async function uploadImageToAppsScript(
  webAppUrl: string,
  fileName: string,
  mimeType: string,
  base64Data: string
): Promise<string> {
  const res = await fetch(webAppUrl.trim(), {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'uploadImage',
      fileName,
      mimeType,
      base64Data,
    }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: อัปโหลดรูปภาพไปยัง Drive ไม่สำเร็จ`);
  }
  const data = await res.json();
  if (data.status !== 'ok' || !data.url) {
    throw new Error(data.message || 'ไม่สามารถสร้างลิงก์รูปภาพได้');
  }
  return data.url;
}

/**
 * Compresses an uploaded image file on the client so it stays lightweight for
 * both LocalStorage previews and Apps Script Drive uploads.
 */
export function compressImageFile(
  file: File,
  maxWidth = 1000,
  quality = 0.78
): Promise<{ dataUrl: string; mimeType: string; fileName: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ไฟล์รูปภาพไม่ถูกต้อง'));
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
          reject(new Error('ไม่สามารถประมวลผลรูปภาพได้'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const mimeType = 'image/jpeg';
        const dataUrl = canvas.toDataURL(mimeType, quality);
        resolve({
          dataUrl,
          mimeType,
          fileName: file.name.replace(/\.[^.]+$/, '') + '.jpg',
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
