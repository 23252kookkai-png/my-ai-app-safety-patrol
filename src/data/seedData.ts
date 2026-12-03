import { SafetyRecord } from '../types/safety';

export const INITIAL_SAFETY_RECORDS: SafetyRecord[] = [
  {
    id: 'UC-2026-001',
    inspectionDate: '2026-11-04',
    week: '2026-W45',
    weekOfMonth: 1,
    monthYear: '2026-11',
    area: '1. WH A',
    riskCategory: 'Housekeeping & Walkway',
    unsafeConditionDetail:
      'สายไฟพ่วงสีส้มและกล่องกระดาษวางกีดขวางทางเดินปลอดภัย (Pedestrian Walkway) โซน Rack 4-12 เสี่ยงต่อการสะดุดล้ม',
    riskLevel: 'High',
    assignee: 'สมชาย วัฒนากูล (WH Lead)',
    dueDate: '2026-11-08',
    closedDate: '2026-11-07',
    status: 'Completed',
    correctiveActionDetail:
      'เคลียร์กล่องสินค้าออกจากทางเดินทั้งหมด และเดินสายไฟขึ้นราง Wireway เหนือศีรษะ พร้อมทาสีตีเส้นทางเดินเหลืองใหม่',
    beforeImageUrl: '/src/assets/images/before_cable_aisle_1796178738234.jpg',
    afterImageUrl: '/src/assets/images/after_cable_aisle_1796178738507.jpg',
  },
  {
    id: 'UC-2026-002',
    inspectionDate: '2026-11-06',
    week: '2026-W45',
    weekOfMonth: 1,
    monthYear: '2026-11',
    area: '3. UV',
    riskCategory: 'Chemical & Hazardous Material',
    unsafeConditionDetail:
      'ถังสารเคมี Acrylate UV Resin วางบนพื้นคอนกรีตโดยไม่มีถาดรองรับการรั่วไหล (Spill Pallet) และฉลาก GHS ชำรุด',
    riskLevel: 'Critical',
    assignee: 'นฤมล ศรีสุวรรณ (UV Sup)',
    dueDate: '2026-11-10',
    closedDate: '2026-11-09',
    status: 'Completed',
    correctiveActionDetail:
      'จัดหา Spill Containment Pallet รองรับถังสารเคมี ติดฉลาก GHS ใหม่ครบถ้วน และติดตั้งจุดล้างตาฉุกเฉินใกล้พื้นที่จัดเก็บ',
    beforeImageUrl: '/src/assets/images/before_chemical_uv_1796178739827.jpg',
    afterImageUrl: '/src/assets/images/after_chemical_uv_1796178740110.jpg',
  },
  {
    id: 'UC-2026-003',
    inspectionDate: '2026-11-11',
    week: '2026-W46',
    weekOfMonth: 2,
    monthYear: '2026-11',
    area: '2. ATE',
    riskCategory: 'Machine Guarding',
    unsafeConditionDetail:
      'ฝาครอบป้องกันเครื่องทดสอบอัตโนมัติ Unit 4 เปิดค้างและมีชุดสายไฟโผล่นอกตู้ใกล้จุดปฏิบัติงาน เสี่ยงต่อการหนีบและไฟฟ้าช็อต',
    riskLevel: 'Critical',
    assignee: 'กิตติพงษ์ แซ่ตั้ง (ATE Eng)',
    dueDate: '2026-11-14',
    closedDate: '2026-11-13',
    status: 'Completed',
    correctiveActionDetail:
      'ติดตั้งโครงอะลูมิเนียมพร้อมแผ่นโพลีคาร์บอเนตใสและสวิตช์ Safety Interlock เก็บสายไฟในราง Cable Duct และติดป้ายเตือนอันตราย',
    beforeImageUrl: '/src/assets/images/before_machine_guard_1796178740280.jpg',
    afterImageUrl: '/src/assets/images/after_machine_guard_1796178740634.jpg',
  },
  {
    id: 'UC-2026-004',
    inspectionDate: '2026-11-13',
    week: '2026-W46',
    weekOfMonth: 2,
    monthYear: '2026-11',
    area: '4. PVC',
    riskCategory: 'Fire & Emergency',
    unsafeConditionDetail:
      'พาเลทวัตถุดิบ PVC วางบังหน้าตู้ดับเพลิงและถังดับเพลิงเคมีแห้งโซน Line 2 ทำให้เข้าถึงอุปกรณ์ฉุกเฉินไม่ได้',
    riskLevel: 'High',
    assignee: 'วิชัย รุ่งเรือง (PVC Shift A)',
    dueDate: '2026-11-16',
    closedDate: '2026-11-15',
    status: 'Completed',
    correctiveActionDetail:
      'ย้ายพาเลทไปพื้นที่ Staging และตีเส้นกรอบห้ามวางของ (Keep Clear) สีแดง-ขาว หน้าตู้ดับเพลิงระยะ 1.5 เมตร',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-005',
    inspectionDate: '2026-11-18',
    week: '2026-W47',
    weekOfMonth: 3,
    monthYear: '2026-11',
    area: '1. WH A',
    riskCategory: 'Housekeeping & Walkway',
    unsafeConditionDetail:
      'กระจกโค้งมุมอับทางแยก Forklift บริเวณประตู Loading Bay 3 แตกร้าว ทำให้มองไม่เห็นรถสวนทาง',
    riskLevel: 'High',
    assignee: 'สมชาย วัฒนากูล (WH Lead)',
    dueDate: '2026-11-24',
    closedDate: '',
    status: 'Overdue',
    correctiveActionDetail:
      'สั่งซื้อกระจกโค้งโพลีคาร์บอเนตขนาด 80 ซม. อยู่ระหว่างรอฝ่ายจัดซื้อส่งมอบเพื่อติดตั้งทดแทน',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-006',
    inspectionDate: '2026-11-19',
    week: '2026-W47',
    weekOfMonth: 3,
    monthYear: '2026-11',
    area: '2. ATE',
    riskCategory: 'Electrical Safety',
    unsafeConditionDetail:
      'ตู้ควบคุมไฟ Main Distribution Board โซน ATE ไม่มีแผ่นป้ายระบุพิกัดแรงดันและขาดฝาครอบกันสัมผัสภายใน',
    riskLevel: 'High',
    assignee: 'ธนากร มั่นคง (Facility Eng)',
    dueDate: '2026-11-26',
    closedDate: '',
    status: 'Overdue',
    correctiveActionDetail:
      'ประสานช่างไฟฟ้าผลิตแผ่น Acrylic กันสัมผัสภายในตู้และจัดทำ Single Line Diagram ติดหน้าตู้',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-007',
    inspectionDate: '2026-11-21',
    week: '2026-W47',
    weekOfMonth: 3,
    monthYear: '2026-11',
    area: '3. UV',
    riskCategory: 'Ergonomics & PPE',
    unsafeConditionDetail:
      'ท่อดูดควันไอระเหย (Local Exhaust Hood) ประจำเครื่องพ่น UV-02 มีรอยรั่วที่ข้อต่อ ทำให้มีกลิ่นสารเคมีฟุ้งกระจาย',
    riskLevel: 'Medium',
    assignee: 'นฤมล ศรีสุวรรณ (UV Sup)',
    dueDate: '2026-11-28',
    closedDate: '2026-11-27',
    status: 'Completed',
    correctiveActionDetail:
      'เปลี่ยนท่อเฟล็กซ์และซิลิโคนซีลข้อต่อใหม่ พร้อมตรวจวัดความเร็วลมหน้าฮูดผ่านเกณฑ์มาตรฐาน 0.65 m/s',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-008',
    inspectionDate: '2026-11-25',
    week: '2026-W48',
    weekOfMonth: 4,
    monthYear: '2026-11',
    area: '4. PVC',
    riskCategory: 'Machine Guarding',
    unsafeConditionDetail:
      'ปุ่ม Emergency Stop ของเครื่องตัดม้วนฟิล์ม PVC-03 ตอบสนองช้าและฝาครอบป้องกันการกดผิดหลุดหาย',
    riskLevel: 'Critical',
    assignee: 'วิชัย รุ่งเรือง (PVC Shift A)',
    dueDate: '2026-12-03',
    closedDate: '',
    status: 'In Progress',
    correctiveActionDetail:
      'อยู่ระหว่างเปลี่ยนชุดหัวกด E-Stop ใหม่พร้อมทดสอบวงจร Safety Relay ร่วมกับแผนกซ่อมบำรุง',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-009',
    inspectionDate: '2026-11-26',
    week: '2026-W48',
    weekOfMonth: 4,
    monthYear: '2026-11',
    area: '5. Other',
    riskCategory: 'Fire & Emergency',
    unsafeConditionDetail:
      'ไฟส่องสว่างฉุกเฉิน (Emergency Light) บริเวณโถงบันไดหนีไฟอาคารสำนักงานชั้น 2 แบตเตอรี่เสื่อม ไม่ติดเมื่อทดสอบตัดไฟ',
    riskLevel: 'Medium',
    assignee: 'ธนากร มั่นคง (Facility Eng)',
    dueDate: '2026-12-02',
    closedDate: '2026-11-29',
    status: 'Completed',
    correctiveActionDetail:
      'เปลี่ยนชุดแบตเตอรี่ 12V 7Ah และทดสอบระยะเวลาสำรองไฟได้นาน 2.5 ชั่วโมงตามมาตรฐาน',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-010',
    inspectionDate: '2026-11-30',
    week: '2026-W49',
    weekOfMonth: 5,
    monthYear: '2026-11',
    area: '1. WH A',
    riskCategory: 'Ergonomics & PPE',
    unsafeConditionDetail:
      'ป้ายจำกัดน้ำหนักชั้นวางสินค้า (Rack Load Capacity) แถว C-04 ซีดจางอ่านตัวเลขไม่ชัดเจน',
    riskLevel: 'Low',
    assignee: 'สมชาย วัฒนากูล (WH Lead)',
    dueDate: '2026-12-06',
    closedDate: '',
    status: 'Open',
    correctiveActionDetail:
      'เตรียมจัดพิมพ์สติกเกอร์อะลูมิเนียมระบุ Max Load 1,500 kg/Level ติดตั้งใหม่ทุกแถว',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-011',
    inspectionDate: '2026-12-01',
    week: '2026-W49',
    weekOfMonth: 1,
    monthYear: '2026-12',
    area: '2. ATE',
    riskCategory: 'Electrical Safety',
    unsafeConditionDetail:
      'ปลั๊กพ่วงแบบ 3 ขาของโต๊ะ QC 2 ขาดสายดินและมีรอยไหม้เล็กน้อยที่ขั้วเสียบ ต้องเปลี่ยนก่อนใช้งานต่อ',
    riskLevel: 'High',
    assignee: 'กิตติพงษ์ แซ่ตั้ง (ATE Eng)',
    dueDate: '2026-12-04',
    closedDate: '',
    status: 'In Progress',
    correctiveActionDetail:
      'ถอดปลั๊กพ่วงชำรุดออกจากการใช้งานแล้ว อยู่ระหว่างเดินปลั๊กติดผนังมาตรฐานอุตสาหกรรมพร้อมเบรกเกอร์กันดูด RCBO',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
  {
    id: 'UC-2026-012',
    inspectionDate: '2026-12-01',
    week: '2026-W49',
    weekOfMonth: 1,
    monthYear: '2026-12',
    area: '5. Other',
    riskCategory: 'Housekeeping & Walkway',
    unsafeConditionDetail:
      'พื้นทางลาดจุดรับ-ส่งขยะอุตสาหกรรมมีตะไคร่น้ำและความชื้นสะสม ทำให้ลื่นเมื่อฝนตก',
    riskLevel: 'Medium',
    assignee: 'ปิยะพร จันทร์ดี (GA & 5S)',
    dueDate: '2026-12-05',
    closedDate: '',
    status: 'Open',
    correctiveActionDetail:
      'นัดหมายทีมทำความสะอาดฉีดล้างแรงดันสูงและติดตั้งแผ่นกันลื่น Anti-Slip Tape ตลอดแนวทางลาด',
    beforeImageUrl: '',
    afterImageUrl: '',
  },
];

export const APPS_SCRIPT_CODE = `/**
 * Google Apps Script Backend สำหรับ SafeTrack EHS Dashboard
 * รองรับ:
 * 1) GET: อ่านข้อมูลทั้งหมดจาก Sheet "UnsafeConditions"
 * 2) POST (action: "upsert"): เพิ่มรายการใหม่ หรืออัปเดตรายการเดิมตาม ID
 * 3) POST (action: "delete"): ลบรายการตาม ID
 * 4) POST (action: "uploadImage"): อัปโหลดรูปภาพ Before/After เก็บใน Google Drive และคืน URL
 */

const SHEET_NAME = 'UnsafeConditions';
const DRIVE_FOLDER_NAME = 'SafeTrack_Inspection_Photos';

const HEADERS = [
  'ID',
  'Inspection Date',
  'Week',
  'Week of Month',
  'Month-Year',
  'Area',
  'Risk Category',
  'Unsafe Condition Detail',
  'Risk Level',
  'Assignee',
  'Due Date',
  'Closed Date',
  'Status',
  'Corrective Action Detail',
  'Before Image URL',
  'After Image URL'
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0F172A')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function computeWeekOfMonth_(dateStr) {
  if (!dateStr) return 1;
  const parts = String(dateStr).split('-');
  if (parts.length !== 3) return 1;
  const day = parseInt(parts[2], 10);
  if (isNaN(day)) return 1;
  return Math.min(5, Math.max(1, Math.ceil(day / 7)));
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || '';

    // Optional: verify Team PIN against separate "Users" sheet (Columns: PIN | Name | Role | AvatarURL)
    if (action === 'verifyUser') {
      const pin = String((e.parameter && e.parameter.pin) || '').trim();
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const usersSheet = ss.getSheetByName('Users');
      if (usersSheet && usersSheet.getLastRow() > 1) {
        const userRows = usersSheet.getDataRange().getValues();
        for (let i = 1; i < userRows.length; i++) {
          if (String(userRows[i][0] || '').trim() === pin) {
            return jsonResponse_({
              status: 'ok',
              authenticated: true,
              user: {
                id: 'sheet-' + (i + 1),
                name: String(userRows[i][1] || 'EHS Inspector'),
                role: String(userRows[i][2] || 'EHS Team'),
                avatarUrl: String(userRows[i][3] || '')
              }
            });
          }
        }
        return jsonResponse_({ status: 'ok', authenticated: false });
      }
      // If no Users sheet exists yet, verify against default team PIN 1234
      if (pin === '1234') {
        return jsonResponse_({
          status: 'ok',
          authenticated: true,
          user: { id: 'team-1234', name: 'EHS Team Member', role: 'Team Access', avatarUrl: '' }
        });
      }
      return jsonResponse_({ status: 'ok', authenticated: false });
    }

    const sheet = getOrCreateSheet_();
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return jsonResponse_({ status: 'ok', rows: [] });
    }
    const rows = values.slice(1)
      .filter(r => r[0] && String(r[0]).trim() !== '')
      .map(row => {
        const inspDate = formatCellDate_(row[1]);
        const wom = parseInt(row[3], 10);
        return {
          id: String(row[0] || ''),
          inspectionDate: inspDate,
          week: String(row[2] || ''),
          weekOfMonth: (!isNaN(wom) && wom >= 1 && wom <= 5) ? wom : computeWeekOfMonth_(inspDate),
          monthYear: String(row[4] || ''),
          area: String(row[5] || '5. Other'),
          riskCategory: String(row[6] || ''),
          unsafeConditionDetail: String(row[7] || ''),
          riskLevel: String(row[8] || 'Medium'),
          assignee: String(row[9] || ''),
          dueDate: formatCellDate_(row[10]),
          closedDate: formatCellDate_(row[11]),
          status: String(row[12] || 'Open'),
          correctiveActionDetail: String(row[13] || ''),
          beforeImageUrl: String(row[14] || ''),
          afterImageUrl: String(row[15] || '')
        };
      });
    return jsonResponse_({ status: 'ok', rows: rows, sheetName: sheet.getName() });
  } catch (err) {
    return jsonResponse_({ status: 'error', message: err.toString() });
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action || 'upsert';

    if (action === 'uploadImage') {
      const url = saveBase64ToDrive_(payload.fileName, payload.mimeType, payload.base64Data);
      return jsonResponse_({ status: 'ok', url: url });
    }

    const sheet = getOrCreateSheet_();
    const data = sheet.getDataRange().getValues();

    if (action === 'delete') {
      const targetId = String(payload.id || '');
      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === targetId) {
          sheet.deleteRow(i + 1);
          return jsonResponse_({ status: 'ok', deleted: targetId });
        }
      }
      return jsonResponse_({ status: 'error', message: 'ID not found' });
    }

    if (action === 'upsert') {
      const r = payload.record || payload;
      const wom = r.weekOfMonth || computeWeekOfMonth_(r.inspectionDate);
      const rowValues = [
        r.id,
        r.inspectionDate,
        r.week,
        wom,
        r.monthYear,
        r.area,
        r.riskCategory,
        r.unsafeConditionDetail,
        r.riskLevel,
        r.assignee,
        r.dueDate,
        r.closedDate,
        r.status,
        r.correctiveActionDetail,
        r.beforeImageUrl,
        r.afterImageUrl
      ];

      for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(r.id)) {
          sheet.getRange(i + 1, 1, 1, HEADERS.length).setValues([rowValues]);
          return jsonResponse_({ status: 'ok', updated: r.id });
        }
      }
      sheet.appendRow(rowValues);
      return jsonResponse_({ status: 'ok', inserted: r.id });
    }

    return jsonResponse_({ status: 'error', message: 'Unknown action' });
  } catch (err) {
    return jsonResponse_({ status: 'error', message: err.toString() });
  }
}

function saveBase64ToDrive_(fileName, mimeType, base64Data) {
  const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(DRIVE_FOLDER_NAME);
  const cleanBase64 = base64Data.replace(/^data:[^;]+;base64,/, '');
  const blob = Utilities.newBlob(Utilities.base64Decode(cleanBase64), mimeType || 'image/jpeg', fileName);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w1600';
}

function formatCellDate_(val) {
  if (!val) return '';
  if (Object.prototype.toString.call(val) === '[object Date]' && !isNaN(val)) {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return String(val);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
`;
