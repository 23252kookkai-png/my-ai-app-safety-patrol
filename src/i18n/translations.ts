import { ActionStatus, RiskLevel } from '../types/safety';

export type Language = 'th' | 'ch' | 'mm';

export const LANGUAGE_OPTIONS: { id: Language; code: string; label: string }[] = [
  { id: 'th', code: 'TH', label: 'ไทย' },
  { id: 'ch', code: 'CH', label: '中文' },
  { id: 'mm', code: 'MM', label: 'မြန်မာ' },
];

export function loadSavedLanguage(): Language {
  try {
    const val = localStorage.getItem('safetrack_ehs_lang_v1');
    if (val === 'th' || val === 'ch' || val === 'mm') return val;
  } catch {
    // ignore
  }
  return 'th';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem('safetrack_ehs_lang_v1', lang);
  } catch {
    // ignore
  }
}

export interface TranslationDict {
  nav: {
    overview: string;
    records: string;
    gallery: string;
    setup: string;
    closeMenu: string;
    openMenu: string;
    overdueAlertTitle: string;
    overdueAlertCount: (n: number) => string;
    dataSourceLabel: string;
    localWorkspace: string;
    googleSheetsWebApp: string;
    configure: string;
  };
  header: {
    breadcrumbPrefix: string;
    titles: {
      overview: string;
      records: string;
      gallery: string;
      setup: string;
    };
    syncSheet: string;
    connectSheets: string;
    exportCsv: string;
    printReport: string;
    newFinding: string;
    logout: string;
  };
  kpi: {
    totalLabel: string;
    totalSub: string;
    completedLabel: string;
    completedSub: string;
    inProgressLabel: string;
    inProgressSub: string;
    overdueLabel: string;
    overdueSub: string;
    closureRateLabel: string;
    closureRateSub: string;
    unitItems: string;
  };
  filter: {
    allTime: string;
    weekly: string;
    monthly: string;
    allWeeks: string;
    weekOfMonthOption: (n: number) => string;
    weekPrefix: string;
    allMonths: string;
    allAreas: string;
    searchPlaceholder: string;
    allStatuses: string;
    allRisks: string;
    resetFilters: string;
    showingCount: (n: number) => string;
  };
  charts: {
    areaTitle: string;
    areaSubtitle: string;
    itemsCount: (n: number) => string;
    closedCount: (n: number) => string;
    overdueCount: (n: number) => string;
    noDataInPeriod: string;
    distributionTitle: string;
    distributionSubtitle: string;
    trendTitle: (mode: 'weekly' | 'monthly') => string;
    trendSubtitle: string;
    tabDistribution: string;
    tabTrend: string;
    totalUnit: string;
    riskBreakdownTitle: string;
    noTrendData: string;
    trendClosedLegend: string;
    trendRemainingLegend: string;
  };
  table: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    resetAll: string;
    createNew: string;
    colId: string;
    colDate: string;
    colArea: string;
    colDetail: string;
    colRisk: string;
    colAssignee: string;
    colDueDate: string;
    colStatus: string;
    colAction: string;
    actionLabel: string;
    closedPrefix: string;
    btnBeforeAfter: string;
    btnPhotoUpdate: string;
    btnManage: string;
    mobileInspect: string;
    mobileDue: string;
    mobileAssignee: string;
    mobileCompare: string;
  };
  detailModal: {
    inspectionDatePrefix: string;
    fullscreenCompare: string;
    closeModal: string;
    photoSectionTitle: string;
    driveAutoNote: string;
    zoomHint: string;
    beforeTitle: string;
    beforeSubtitle: string;
    afterTitle: string;
    afterSubtitle: string;
    zoomImage: string;
    uploadingImage: string;
    uploadingToDrive: string;
    brokenImage: string;
    noImage: string;
    uploadOrPasteHint: string;
    dropHint: string;
    pasteShortcutHint: string;
    pasteBtn: string;
    pasteFocusHint: string;
    invalidImageError: string;
    uploadBtn: string;
    urlPlaceholder: string;
    fieldStatus: string;
    fieldRiskLevel: string;
    fieldArea: string;
    fieldRiskCategory: string;
    fieldAssignee: string;
    fieldInspectionDate: string;
    fieldDueDate: string;
    fieldClosedDate: string;
    fieldUnsafeDetail: string;
    fieldCorrectiveDetail: string;
    correctivePlaceholder: string;
    deleteBtn: string;
    confirmDeletePrompt: (id: string) => string;
    confirmDeleteBtn: string;
    cancelBtn: string;
    saveAndSync: string;
    saveBtn: string;
    closeLightbox: string;
    compareSideBySide: string;
    beforeBadge: string;
    afterBadge: string;
  };
  newModal: {
    title: string;
    autoIdPrefix: string;
    fieldDate: string;
    fieldArea: string;
    fieldCategory: string;
    fieldRisk: string;
    fieldAssignee: string;
    assigneePlaceholder: string;
    fieldDueDate: string;
    fieldUnsafeDetail: string;
    unsafePlaceholder: string;
    fieldInitialStatus: string;
    fieldInitialAction: string;
    actionPlaceholder: string;
    beforePhotoLabel: string;
    uploading: string;
    chooseFile: string;
    urlPlaceholder: string;
    cancel: string;
    submit: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    withPhotosOnly: (n: number) => string;
    allItems: (n: number) => string;
    empty: string;
    noBefore: string;
    awaitingAfter: string;
    actionPrefix: string;
    assigneePrefix: string;
    zoomUpdate: string;
  };
  setup: {
    title: string;
    subtitle: string;
    modeLocal: string;
    modeSheets: string;
    urlLabel: string;
    connectSyncBtn: string;
    pullLatestBtn: string;
    errorPrefix: string;
    currentStatusLabel: string;
    statusSheetsLive: string;
    statusLocal: string;
    recordCountPrefix: (n: number) => string;
    lastSyncedPrefix: string;
    exportCsvBtn: string;
    resetDemoBtn: string;
    confirmResetBtn: string;
    cancelBtn: string;
    guideTitle: string;
    guideSubtitle: string;
    createSheetBtn: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    scriptTitle: string;
    copiedCode: string;
    copyCode: string;
    schemaTitle: string;
    schemaSubtitle: string;
    copiedHeaders: string;
    copyHeaders: string;
    colLetter: string;
    colHeader: string;
    colDesc: string;
    colExample: string;
    schemaRows: { col: string; desc: string; example: string }[];
  };
  statusLabels: Record<ActionStatus, string>;
  riskLabels: Record<RiskLevel, string>;
  categoryLabels: Record<string, string>;
  toasts: {
    syncSuccess: (n: number) => string;
    savedRecord: (id: string) => string;
    createdRecord: (id: string) => string;
    deletedRecord: (id: string) => string;
    switchedLocal: string;
    exportedCsv: string;
    resetDemo: string;
    syncErrorBanner: (err: string) => string;
    checkSettings: string;
    oauthSaved: string;
    loggedOut: string;
  };
  printModal: {
    title: string;
    subtitle: string;
    timeModeLabel: string;
    timeAll: string;
    timeWeekly: string;
    timeMonthly: string;
    selectMonthLabel: string;
    selectWeekLabel: string;
    statusScopeLabel: string;
    statusAll: string;
    statusUnresolved: string;
    statusCompleted: string;
    areaLabel: string;
    areaAll: string;
    previewCount: (n: number) => string;
    noMatchWarning: string;
    cancelBtn: string;
    confirmPrintBtn: string;
  };
  printReport: {
    reportTitle: string;
    reportSubtitle: string;
    generatedAtLabel: string;
    printedByLabel: string;
    criteriaPeriodLabel: string;
    criteriaStatusLabel: string;
    criteriaAreaLabel: string;
    summaryTotal: string;
    summaryCompleted: string;
    summaryPending: string;
    summaryClosureRate: string;
    colIdDate: string;
    colAreaRisk: string;
    colConditionAction: string;
    colOwnerStatus: string;
    colBeforeAfter: string;
    beforeTag: string;
    afterTag: string;
    noPhoto: string;
    sigInspector: string;
    sigAreaOwner: string;
    sigApprover: string;
    sigDateLabel: string;
    emptyRows: string;
  };
  auth: {
    brandTitle: string;
    brandSubtitle: string;
    loginTitle: string;
    loginSubtitle: string;
    pinSectionTitle: string;
    displayNameLabel: string;
    displayNamePlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    pinHint: string;
    loginWithPinBtn: string;
    verifyingBtn: string;
    orDivider: string;
    socialSectionTitle: string;
    lineBtn: string;
    wechatBtn: string;
    qqBtn: string;
    invalidPinError: string;
    missingOAuthTitle: (provider: string) => string;
    missingOAuthDesc: (provider: string) => string;
    configureOAuthToggle: string;
    closeOAuthConfig: string;
    saveOAuthBtn: string;
    oauthSavedHint: string;
    footerNote: string;
    providerPasscode: string;
    providerLine: string;
    providerWechat: string;
    providerQq: string;
  };
  oauthSettings: {
    sectionTitle: string;
    sectionSubtitle: string;
    lineClientIdLabel: string;
    wechatAppIdLabel: string;
    qqAppIdLabel: string;
    redirectUriLabel: string;
    copyRedirectBtn: string;
    copiedRedirectBtn: string;
    fallbackPinLabel: string;
    fallbackPinHint: string;
    saveBtn: string;
    savedMsg: string;
    usersSheetHint: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  th: {
    nav: {
      overview: 'แดชบอร์ดภาพรวม',
      records: 'รายการตรวจและแก้ไข',
      gallery: 'เทียบภาพ Before / After',
      setup: 'ตั้งค่า Google Sheets',
      closeMenu: 'ปิดเมนู',
      openMenu: 'เปิดเมนูนำทาง',
      overdueAlertTitle: 'รายการเกินกำหนดแก้ไข',
      overdueAlertCount: (n) => `${n} รายการต้องติดตามเร่งด่วน`,
      dataSourceLabel: 'แหล่งจัดเก็บข้อมูล',
      localWorkspace: 'Local Workspace',
      googleSheetsWebApp: 'Google Sheets (Web App)',
      configure: 'ตั้งค่า',
    },
    header: {
      breadcrumbPrefix: 'EHS Inspection',
      titles: {
        overview: 'แดชบอร์ดติดตามสภาพความไม่ปลอดภัยและการแก้ไข',
        records: 'ตารางรายการตรวจสอบและติดตามการแก้ไข',
        gallery: 'เปรียบเทียบภาพก่อนและหลังแก้ไข (Before / After)',
        setup: 'ตั้งค่าฐานข้อมูล Google Sheets',
      },
      syncSheet: 'ซิงค์ Sheet',
      connectSheets: 'เชื่อมต่อ Google Sheets',
      exportCsv: 'Export CSV',
      printReport: 'พิมพ์รายงาน (Print)',
      newFinding: 'แจ้งสภาพไม่ปลอดภัย',
      logout: 'ออกจากระบบ',
    },
    kpi: {
      totalLabel: 'รายการตรวจสอบทั้งหมด',
      totalSub: 'Total Unsafe Conditions',
      completedLabel: 'แก้ไขเสร็จแล้ว',
      completedSub: 'Completed Actions',
      inProgressLabel: 'อยู่ระหว่างดำเนินการ',
      inProgressSub: 'Open & In Progress',
      overdueLabel: 'เกินกำหนด (Overdue)',
      overdueSub: 'Past Due Date',
      closureRateLabel: 'อัตราการปิดงาน',
      closureRateSub: 'Closure Rate',
      unitItems: 'รายการ',
    },
    filter: {
      allTime: 'ทั้งหมด',
      weekly: 'รายสัปดาห์ (Weekly)',
      monthly: 'รายเดือน (Monthly)',
      allWeeks: 'ทุกสัปดาห์',
      weekOfMonthOption: (n) => `สัปดาห์ที่ ${n}`,
      weekPrefix: 'สัปดาห์',
      allMonths: 'ทุกเดือน',
      allAreas: 'ทุกพื้นที่',
      searchPlaceholder:
        'ค้นหา ID, รายละเอียดสภาพความไม่ปลอดภัย, ผู้รับผิดชอบ หรือแนวทางแก้ไข...',
      allStatuses: 'ทุกสถานะ (Status)',
      allRisks: 'ทุกระดับความเสี่ยง (Risk)',
      resetFilters: 'ล้างตัวกรอง',
      showingCount: (n) => `แสดง ${n} รายการ`,
    },
    charts: {
      areaTitle: 'เปรียบเทียบจำนวนรายการแยกตามพื้นที่ตรวจสอบ',
      areaSubtitle:
        'คลิกที่แท่งพื้นที่เพื่อกรองรายการเฉพาะโซน (WH A, ATE, UV, PVC, Other)',
      itemsCount: (n) => `${n} รายการ`,
      closedCount: (n) => `ปิดแล้ว ${n}`,
      overdueCount: (n) => `เกินกำหนด ${n}`,
      noDataInPeriod: 'ไม่มีรายการในช่วงที่เลือก',
      distributionTitle: 'สัดส่วนสถานะและระดับความเสี่ยง',
      distributionSubtitle: 'Status & Risk Level Breakdown',
      trendTitle: (mode) =>
        `แนวโน้มรายการ (${mode === 'monthly' ? 'รายเดือน' : 'รายสัปดาห์'})`,
      trendSubtitle: 'จำนวนรายการที่พบเทียบกับที่ปิดงานแล้ว',
      tabDistribution: 'สัดส่วน',
      tabTrend: 'แนวโน้ม',
      totalUnit: 'รายการ',
      riskBreakdownTitle: 'จำแนกตามระดับความเสี่ยง (Risk Level)',
      noTrendData: 'ไม่มีข้อมูลสำหรับแสดงแนวโน้มในช่วงเวลาที่เลือก',
      trendClosedLegend: 'ปิดงานแล้ว (Completed)',
      trendRemainingLegend: 'คงค้าง (Open / In Progress / Overdue)',
    },
    table: {
      title: 'รายการตรวจสอบสภาพความไม่ปลอดภัยและการแก้ไข',
      subtitle:
        'คลิกที่รายการเพื่อดูภาพ Before / After เปรียบเทียบ อัปโหลดรูปภาพ และอัปเดตสถานะการแก้ไข',
      emptyTitle: 'ไม่พบรายการตรวจสอบที่ตรงกับเงื่อนไข',
      emptyDesc:
        'ลองปรับตัวกรองช่วงเวลา พื้นที่ หรือคำค้นหาใหม่ หรือบันทึกรายการตรวจสอบสภาพความไม่ปลอดภัยรายการใหม่เข้าสู่ระบบ',
      resetAll: 'ล้างตัวกรองทั้งหมด',
      createNew: 'บันทึกรายการใหม่',
      colId: 'ID',
      colDate: 'วันที่ตรวจ / ช่วงเวลา',
      colArea: 'พื้นที่',
      colDetail: 'รายละเอียดสภาพความไม่ปลอดภัย & แนวทางแก้ไข',
      colRisk: 'ความเสี่ยง',
      colAssignee: 'ผู้รับผิดชอบ',
      colDueDate: 'กำหนดเสร็จ',
      colStatus: 'สถานะ',
      colAction: 'รูปภาพ / จัดการ',
      actionLabel: 'แก้ไข:',
      closedPrefix: 'ปิด:',
      btnBeforeAfter: 'Before/After',
      btnPhotoUpdate: 'ดูภาพ/อัปเดต',
      btnManage: 'จัดการ',
      mobileInspect: 'ตรวจ:',
      mobileDue: 'กำหนด:',
      mobileAssignee: 'ผู้รับผิดชอบ:',
      mobileCompare: 'เทียบภาพ / อัปเดต',
    },
    detailModal: {
      inspectionDatePrefix: 'วันที่ตรวจ:',
      fullscreenCompare: 'เทียบ Before / After เต็มจอ',
      closeModal: 'ปิดหน้าต่าง',
      photoSectionTitle:
        'เปรียบเทียบภาพก่อนและหลังการแก้ไข (Before / After Comparison)',
      driveAutoNote: 'อัปโหลดรูปจะบันทึกเข้า Google Drive อัตโนมัติ',
      zoomHint: 'คลิกที่รูปเพื่อขยายดูภาพขนาดใหญ่',
      beforeTitle: 'รูปภาพก่อนแก้ไข (Before)',
      beforeSubtitle: 'สภาพความไม่ปลอดภัยที่ตรวจพบ',
      afterTitle: 'รูปภาพหลังแก้ไข (After)',
      afterSubtitle: 'ผลการดำเนินการแก้ไขเรียบร้อย',
      zoomImage: 'ขยายดูรูป',
      uploadingImage: 'กำลังย่อขนาดและอัปโหลดรูปภาพ...',
      uploadingToDrive: 'กำลังย่อขนาดและอัปโหลดเข้า Google Drive...',
      brokenImage: 'ไม่สามารถโหลดรูปภาพจาก URL นี้ได้',
      noImage: 'คลิกเพื่อเลือกไฟล์ หรือลากรูปภาพมาวาง',
      uploadOrPasteHint: 'รองรับ Drag & Drop, คลิกเลือกไฟล์ หรือกด Ctrl + V วางภาพจาก Excel / Word / Line',
      dropHint: 'ปล่อยไฟล์รูปภาพเพื่ออัปโหลด',
      pasteShortcutHint: 'คลิกที่กล่องนี้แล้วกด Ctrl + V (หรือ Cmd + V) เพื่อวางรูปภาพได้ทันที',
      pasteBtn: 'วางภาพ (Ctrl+V)',
      pasteFocusHint: 'พร้อมรับภาพแล้ว: กด Ctrl + V (หรือ Cmd + V) เพื่อวางรูปภาพจาก Clipboard',
      invalidImageError: 'กรุณาเลือกหรือวางเฉพาะไฟล์รูปภาพ (JPG, PNG, WebP)',
      uploadBtn: 'อัปโหลดรูป',
      urlPlaceholder: 'หรือวาง URL รูปภาพ (Google Drive / HTTPS)',
      fieldStatus: 'สถานะการแก้ไข (Status)',
      fieldRiskLevel: 'ระดับความเสี่ยง (Risk Level)',
      fieldArea: 'พื้นที่ตรวจสอบ (Area)',
      fieldRiskCategory: 'ประเภทความเสี่ยง (Risk Category)',
      fieldAssignee: 'ผู้รับผิดชอบการแก้ไข (Assignee)',
      fieldInspectionDate: 'วันที่ตรวจพบ (Inspection Date)',
      fieldDueDate: 'กำหนดเสร็จ (Due Date)',
      fieldClosedDate: 'วันที่แก้ไขเสร็จจริง (Closed Date)',
      fieldUnsafeDetail: 'รายละเอียดสภาพความไม่ปลอดภัย (Unsafe Condition Detail)',
      fieldCorrectiveDetail: 'รายละเอียดการแก้ไข (Corrective Action Detail)',
      correctivePlaceholder:
        'ระบุวิธีการแก้ไข มาตรการป้องกัน และผลการตรวจสอบหลังแก้ไข...',
      deleteBtn: 'ลบรายการนี้',
      confirmDeletePrompt: (id) => `ยืนยันการลบ ${id}?`,
      confirmDeleteBtn: 'ยืนยันลบ',
      cancelBtn: 'ยกเลิก',
      saveAndSync: 'บันทึกและซิงค์ Google Sheets',
      saveBtn: 'บันทึกการแก้ไข',
      closeLightbox: 'ปิดภาพขยาย',
      compareSideBySide: 'เทียบคู่กัน',
      beforeBadge: 'BEFORE (ก่อนแก้ไข)',
      afterBadge: 'AFTER (หลังแก้ไข)',
    },
    newModal: {
      title: 'แจ้งพบสภาพความไม่ปลอดภัย (New Unsafe Condition)',
      autoIdPrefix: 'รหัสรายการอัตโนมัติ:',
      fieldDate: 'วันที่ตรวจพบ (Inspection Date)',
      fieldArea: 'พื้นที่ตรวจสอบ (Area)',
      fieldCategory: 'ประเภทความเสี่ยง (Risk Category)',
      fieldRisk: 'ระดับความเสี่ยง (Risk Level)',
      fieldAssignee: 'ผู้รับผิดชอบการแก้ไข (Assignee)',
      assigneePlaceholder: 'เช่น สมชาย (WH Lead)',
      fieldDueDate: 'กำหนดเสร็จ (Due Date)',
      fieldUnsafeDetail: 'รายละเอียดสภาพความไม่ปลอดภัย (Unsafe Condition Detail)',
      unsafePlaceholder:
        'อธิบายจุดที่พบสภาพไม่ปลอดภัย ตำแหน่งเครื่องจักร/โซน และลักษณะความเสี่ยง...',
      fieldInitialStatus: 'สถานะเริ่มต้น (Status)',
      fieldInitialAction: 'แผนการแก้ไขเบื้องต้น (ถ้ามี)',
      actionPlaceholder: 'แนวทางแก้ไขที่วางแผนไว้',
      beforePhotoLabel: 'แนบรูปภาพก่อนแก้ไข (Before Image)',
      uploading: 'กำลังอัปโหลด...',
      chooseFile: 'เลือกไฟล์รูปภาพ',
      urlPlaceholder: 'หรือวาง URL รูปภาพก่อนแก้ไข',
      cancel: 'ยกเลิก',
      submit: 'บันทึกรายการ',
    },
    gallery: {
      title:
        'แกลเลอรีเปรียบเทียบภาพก่อน-หลังการแก้ไข (Before / After Walkthrough)',
      subtitle:
        'คลิกที่การ์ดเพื่อดูภาพขยายเต็มจอ หรืออัปโหลดภาพหลังแก้ไขเพิ่มเติม',
      withPhotosOnly: (n) => `เฉพาะรายการที่มีภาพ (${n})`,
      allItems: (n) => `ทุกรายการ (${n})`,
      empty: 'ยังไม่มีรายการที่มีรูปภาพในช่วงตัวกรองที่เลือก',
      noBefore: 'ไม่มีภาพ Before',
      awaitingAfter: 'รออัปโหลดภาพ After',
      actionPrefix: 'การแก้ไข:',
      assigneePrefix: 'ผู้รับผิดชอบ:',
      zoomUpdate: 'ขยาย / อัปเดต',
    },
    setup: {
      title: 'เชื่อมต่อฐานข้อมูล Google Sheets (Apps Script Web App)',
      subtitle:
        'อ่านและบันทึกข้อมูลรายการตรวจสอบ รวมถึงอัปโหลดรูปภาพ Before/After เข้า Google Drive ของคุณโดยตรง',
      modeLocal: 'Local Workspace',
      modeSheets: 'Google Sheets (Live)',
      urlLabel: 'Google Apps Script Web App URL',
      connectSyncBtn: 'เชื่อมต่อและซิงค์ข้อมูล',
      pullLatestBtn: 'ดึงข้อมูลล่าสุด',
      errorPrefix: 'ข้อผิดพลาดการเชื่อมต่อ:',
      currentStatusLabel: 'สถานะปัจจุบัน:',
      statusSheetsLive: 'เชื่อมต่อ Google Sheets แบบ Real-time',
      statusLocal: 'ทำงานบน Local Workspace (บันทึกอัตโนมัติในเบราว์เซอร์)',
      recordCountPrefix: (n) => `จำนวนข้อมูลในระบบ: ${n} รายการ`,
      lastSyncedPrefix: 'ซิงค์ล่าสุด:',
      exportCsvBtn: 'ส่งออก CSV (นำเข้า Google Sheets)',
      resetDemoBtn: 'รีเซ็ตข้อมูลตัวอย่าง',
      confirmResetBtn: 'ยืนยันรีเซ็ต',
      cancelBtn: 'ยกเลิก',
      guideTitle: 'ขั้นตอนการตั้งค่า Google Sheets + Apps Script (ใช้เวลา 2 นาที)',
      guideSubtitle:
        'ไม่ต้องตั้งค่า Google Cloud Project หรือ API Key ใดๆ เพียง Deploy สคริปต์จากไฟล์ Google Sheet ของคุณเอง',
      createSheetBtn: 'สร้าง Google Sheet ใหม่',
      step1Title: '1. เปิด Google Sheets และเข้าหน้า Apps Script',
      step1Desc:
        'สร้างหรือเปิดไฟล์ Google Sheets ที่ต้องการเก็บข้อมูล จากนั้นไปที่เมนูด้านบน Extensions (ส่วนขยาย) → Apps Script',
      step2Title: '2. วางโค้ด Backend (Code.gs) และบันทึก',
      step2Desc:
        'ลบโค้ดเดิมในไฟล์ Code.gs ออกทั้งหมด แล้วคัดลอกโค้ดด้านล่างไปวาง กดบันทึก (Ctrl+S) สคริปต์จะสร้างแท็บ UnsafeConditions และหัวคอลัมน์ให้อัตโนมัติ',
      step3Title: '3. Deploy เป็น Web App',
      step3Desc:
        'กดปุ่ม Deploy → New deployment เลือกประเภท Web app ตั้งค่า Execute as: Me และ Who has access: Anyone แล้วกด Deploy และอนุญาตสิทธิ์เข้าถึง Sheet/Drive',
      step4Title: '4. นำ Web App URL มาเชื่อมต่อ',
      step4Desc:
        'คัดลอก Web App URL (ลงท้ายด้วย /exec) มาวางในช่องด้านบนแล้วกด เชื่อมต่อและซิงค์ข้อมูล หากต้องการนำเข้าข้อมูลตัวอย่าง กดส่งออก CSV แล้ว Import เข้า Sheet ได้ทันที',
      scriptTitle: 'โค้ด Google Apps Script (Code.gs)',
      copiedCode: 'คัดลอกโค้ดแล้ว',
      copyCode: 'คัดลอกโค้ด Apps Script',
      schemaTitle: 'โครงสร้างคอลัมน์มาตรฐานใน Google Sheets (16 คอลัมน์)',
      schemaSubtitle:
        'เรียงลำดับคอลัมน์ A ถึง P เพื่อให้ระบบอ่าน-เขียนข้อมูลได้ถูกต้อง',
      copiedHeaders: 'คัดลอกหัวตารางแล้ว',
      copyHeaders: 'คัดลอกหัวตาราง (วางที่เซลล์ A1)',
      colLetter: 'คอลัมน์',
      colHeader: 'ชื่อคอลัมน์ (Header)',
      colDesc: 'คำอธิบาย',
      colExample: 'ตัวอย่างค่า',
      schemaRows: [
        { col: 'ID', desc: 'รหัสรายการเฉพาะ (Primary Key)', example: 'UC-2026-001' },
        { col: 'Inspection Date', desc: 'วันที่ตรวจพบ (YYYY-MM-DD)', example: '2026-12-01' },
        { col: 'Week', desc: 'สัปดาห์ที่ตรวจ (ISO Week)', example: '2026-W49' },
        { col: 'Week of Month', desc: 'สัปดาห์ของเดือน (1–5)', example: '1' },
        { col: 'Month-Year', desc: 'เดือน-ปี สำหรับสรุปรายเดือน', example: '2026-12' },
        {
          col: 'Area',
          desc: 'พื้นที่: 1. WH A / 2. ATE / 3. UV / 4. PVC / 5. Other',
          example: '1. WH A',
        },
        { col: 'Risk Category', desc: 'ประเภทความเสี่ยง', example: 'Machine Guarding' },
        {
          col: 'Unsafe Condition Detail',
          desc: 'รายละเอียดสภาพความไม่ปลอดภัย',
          example: 'สายไฟวางกีดขวางทางเดิน...',
        },
        { col: 'Risk Level', desc: 'Low / Medium / High / Critical', example: 'High' },
        { col: 'Assignee', desc: 'ผู้รับผิดชอบการแก้ไข', example: 'สมชาย วัฒนากูล' },
        { col: 'Due Date', desc: 'กำหนดแล้วเสร็จ (YYYY-MM-DD)', example: '2026-12-05' },
        { col: 'Closed Date', desc: 'วันที่แก้ไขเสร็จจริง', example: '2026-12-04' },
        {
          col: 'Status',
          desc: 'Open / In Progress / Completed / Overdue',
          example: 'Completed',
        },
        {
          col: 'Corrective Action Detail',
          desc: 'รายละเอียดการดำเนินการแก้ไข',
          example: 'เดินสายไฟขึ้นราง Wireway...',
        },
        {
          col: 'Before Image URL',
          desc: 'ลิงก์รูปภาพก่อนแก้ไข (Drive / HTTPS)',
          example: 'https://drive.google.com/...',
        },
        {
          col: 'After Image URL',
          desc: 'ลิงก์รูปภาพหลังแก้ไข (Drive / HTTPS)',
          example: 'https://drive.google.com/...',
        },
      ],
    },
    statusLabels: {
      Open: 'รอดำเนินการ (Open)',
      'In Progress': 'กำลังแก้ไข',
      Completed: 'เสร็จสิ้น',
      Overdue: 'เกินกำหนด',
    },
    riskLabels: {
      Low: 'ต่ำ (Low)',
      Medium: 'ปานกลาง (Medium)',
      High: 'สูง (High)',
      Critical: 'วิกฤต (Critical)',
    },
    categoryLabels: {
      'Housekeeping & Walkway': 'ความเป็นระเบียบและทางเดิน',
      'Machine Guarding': 'การ์ดป้องกันเครื่องจักร',
      'Chemical & Hazardous Material': 'สารเคมีและวัตถุอันตราย',
      'Electrical Safety': 'ความปลอดภัยทางไฟฟ้า',
      'Fire & Emergency': 'อัคคีภัยและเหตุฉุกเฉิน',
      'Ergonomics & PPE': 'การยศาสตร์และอุปกรณ์ PPE',
      Other: 'อื่นๆ',
    },
    toasts: {
      syncSuccess: (n) => `ซิงค์ข้อมูลสำเร็จ (${n} รายการ)`,
      savedRecord: (id) => `บันทึกรายการ ${id} เรียบร้อยแล้ว`,
      createdRecord: (id) => `เพิ่มรายการ ${id} สำเร็จ`,
      deletedRecord: (id) => `ลบรายการ ${id} แล้ว`,
      switchedLocal: 'สลับมาใช้งาน Local Workspace แล้ว',
      exportedCsv: 'ดาวน์โหลดไฟล์ CSV แล้ว',
      resetDemo: 'รีเซ็ตข้อมูลตัวอย่างเรียบร้อยแล้ว',
      syncErrorBanner: (err) => `ไม่สามารถซิงค์ Google Sheets ได้: ${err}`,
      checkSettings: 'ตรวจสอบการตั้งค่า',
      oauthSaved: 'บันทึกการตั้งค่า OAuth และรหัสผ่านทีมเรียบร้อยแล้ว',
      loggedOut: 'ออกจากระบบเรียบร้อยแล้ว',
    },
    printModal: {
      title: 'ตั้งค่าพิมพ์รายงานตรวจสอบความปลอดภัย (A4 แนวนอน)',
      subtitle: 'เลือกช่วงเวลา สถานะ และพื้นที่ที่ต้องการพิมพ์รายงานหรือบันทึกเป็น PDF',
      timeModeLabel: '1. ช่วงเวลา (Time Period)',
      timeAll: 'ทั้งหมด',
      timeWeekly: 'รายสัปดาห์ (สัปดาห์ที่ 1–5)',
      timeMonthly: 'รายเดือน',
      selectMonthLabel: 'เลือกเดือน/ปี',
      selectWeekLabel: 'เลือกสัปดาห์ที่',
      statusScopeLabel: '2. สถานะการดำเนินการ (Status)',
      statusAll: 'ทั้งหมด',
      statusUnresolved: 'เฉพาะรายการที่ยังไม่ได้ดำเนินการแก้ไข (Open / กำลังแก้ไข / เกินกำหนด)',
      statusCompleted: 'เฉพาะที่เสร็จสิ้นแล้ว (Completed)',
      areaLabel: '3. พื้นที่ตรวจสอบ (Area)',
      areaAll: 'ทุกพื้นที่ (WH A, ATE, UV, PVC, Other)',
      previewCount: (n) => `พบข้อมูลที่จะพิมพ์ทั้งหมด ${n} รายการ`,
      noMatchWarning: 'ไม่พบรายการที่ตรงกับเงื่อนไขที่เลือก',
      cancelBtn: 'ยกเลิก',
      confirmPrintBtn: 'พิมพ์รายงาน / Export PDF',
    },
    printReport: {
      reportTitle: 'รายงานสรุปผลการตรวจสอบสภาพความไม่ปลอดภัยและการแก้ไข (EHS Inspection Report)',
      reportSubtitle: 'SafeTrack EHS — Unsafe Condition & Corrective Action Tracking',
      generatedAtLabel: 'วันที่พิมพ์รายงาน:',
      printedByLabel: 'ผู้จัดทำรายงาน:',
      criteriaPeriodLabel: 'ช่วงเวลา:',
      criteriaStatusLabel: 'สถานะ:',
      criteriaAreaLabel: 'พื้นที่:',
      summaryTotal: 'รายการทั้งหมด',
      summaryCompleted: 'แก้ไขเสร็จสิ้น',
      summaryPending: 'คงค้าง / เกินกำหนด',
      summaryClosureRate: 'อัตราการปิดงาน',
      colIdDate: 'รหัส / วันที่ตรวจ',
      colAreaRisk: 'พื้นที่ / ความเสี่ยง',
      colConditionAction: 'สภาพความไม่ปลอดภัย และแนวทางการแก้ไข',
      colOwnerStatus: 'ผู้รับผิดชอบ / กำหนด / สถานะ',
      colBeforeAfter: 'ภาพเปรียบเทียบ (Before / After)',
      beforeTag: 'Before',
      afterTag: 'After',
      noPhoto: 'ไม่มีภาพ',
      sigInspector: 'ผู้ตรวจสอบ (Inspector)',
      sigAreaOwner: 'ผู้รับผิดชอบพื้นที่ (Area Owner)',
      sigApprover: 'ผู้อนุมัติ (EHS Manager)',
      sigDateLabel: 'วันที่ ......./......./.............',
      emptyRows: 'ไม่มีรายการตรวจสอบตามเงื่อนไขที่เลือก',
    },
    auth: {
      brandTitle: 'SafeTrack EHS',
      brandSubtitle: 'ระบบติดตามสภาพความไม่ปลอดภัยและการดำเนินการแก้ไข',
      loginTitle: 'เข้าสู่ระบบเพื่อใช้งานแดชบอร์ด',
      loginSubtitle: 'รองรับการเข้าสู่ระบบด้วยรหัสผ่านทีม (Passcode) หรือบัญชี Social OAuth 2.0',
      pinSectionTitle: 'เข้าสู่ระบบด้วยรหัสผ่านทีม (Passcode)',
      displayNameLabel: 'ชื่อผู้ใช้งาน (สำหรับแสดงในรายงานและประวัติ)',
      displayNamePlaceholder: 'เช่น สมชาย (EHS Officer)',
      pinLabel: 'รหัสผ่านทีม (PIN / Passcode)',
      pinPlaceholder: 'กรอกรหัสผ่านทีม (ค่าเริ่มต้น 1234)',
      pinHint: 'ค่าเริ่มต้นสำหรับการเข้าใช้งานทันที: 1234 (หรือรหัสที่ตั้งไว้ในชีท Users)',
      loginWithPinBtn: 'เข้าสู่ระบบ',
      verifyingBtn: 'กำลังตรวจสอบ...',
      orDivider: 'หรือเข้าสู่ระบบด้วย Social OAuth 2.0',
      socialSectionTitle: 'Social Login (OAuth 2.0)',
      lineBtn: 'เข้าสู่ระบบด้วย LINE',
      wechatBtn: 'เข้าสู่ระบบด้วย WeChat',
      qqBtn: 'เข้าสู่ระบบด้วย QQ',
      invalidPinError: 'รหัสผ่านทีมไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง (ค่าเริ่มต้น: 1234)',
      missingOAuthTitle: (provider) => `ยังไม่ได้ตั้งค่า Client ID / App ID สำหรับ ${provider}`,
      missingOAuthDesc: (provider) =>
        `กรุณากำหนดค่า ${provider} App ID ด้านล่าง หรือใช้รหัสผ่านทีม (1234) เพื่อเข้าใช้งานชั่วคราวระหว่างรออนุมัติ App ID`,
      configureOAuthToggle: 'ตั้งค่า OAuth Client ID / App ID',
      closeOAuthConfig: 'ซ่อนการตั้งค่า OAuth',
      saveOAuthBtn: 'บันทึกการตั้งค่า OAuth',
      oauthSavedHint: 'บันทึก Client ID แล้ว สามารถกดเข้าสู่ระบบได้เลย',
      footerNote: 'ข้อมูลเซสชันจะถูกจดจำไว้ในเบราว์เซอร์ของคุณอย่างปลอดภัย',
      providerPasscode: 'Passcode',
      providerLine: 'LINE',
      providerWechat: 'WeChat',
      providerQq: 'QQ',
    },
    oauthSettings: {
      sectionTitle: 'การตั้งค่าการยืนยันตัวตน & Social Login (OAuth 2.0)',
      sectionSubtitle:
        'กำหนด Client ID / App ID สำหรับ LINE, WeChat, QQ และรหัสผ่านทีมสำรอง (ไม่กระทบโครงสร้าง Google Sheets เดิม)',
      lineClientIdLabel: 'LINE Login Channel ID (Client ID)',
      wechatAppIdLabel: 'WeChat Open Platform App ID',
      qqAppIdLabel: 'QQ Connect App ID',
      redirectUriLabel: 'OAuth 2.0 Redirect / Callback URL (นำไปใส่ในพอร์ทัลผู้พัฒนา)',
      copyRedirectBtn: 'คัดลอก URL',
      copiedRedirectBtn: 'คัดลอกแล้ว',
      fallbackPinLabel: 'รหัสผ่านทีมสำรอง (Fallback Passcode)',
      fallbackPinHint: 'ค่าเริ่มต้นคือ 1234 หรือสร้างแท็บชื่อ "Users" ใน Google Sheets (คอลัมน์ A: PIN, B: Name, C: Role)',
      saveBtn: 'บันทึกการตั้งค่า Login / OAuth',
      savedMsg: 'บันทึกการตั้งค่าเรียบร้อย',
      usersSheetHint: 'ระบบจะตรวจสอบจากแท็บ Users ใน Google Sheets ก่อน และใช้รหัสผ่านสำรองนี้หากยังไม่พบแท็บ Users',
    },
  },

  ch: {
    nav: {
      overview: '安全总览仪表板',
      records: '隐患与整改台账',
      gallery: '整改前后对比图库',
      setup: 'Google Sheets 设置',
      closeMenu: '关闭菜单',
      openMenu: '打开导航菜单',
      overdueAlertTitle: '逾期未整改项目',
      overdueAlertCount: (n) => `${n} 项需立即跟进处理`,
      dataSourceLabel: '数据存储源',
      localWorkspace: '本地工作区 (Local)',
      googleSheetsWebApp: 'Google Sheets (Web App)',
      configure: '设置',
    },
    header: {
      breadcrumbPrefix: 'EHS 安全巡检',
      titles: {
        overview: '不安全状态与整改措施追踪仪表板',
        records: '安全隐患检查与整改台账',
        gallery: '整改前后照片对比 (Before / After)',
        setup: 'Google Sheets 数据库连接设置',
      },
      syncSheet: '同步表格',
      connectSheets: '连接 Google Sheets',
      exportCsv: '导出 CSV',
      printReport: '打印报告 (Print)',
      newFinding: '上报安全隐患',
      logout: '退出登录',
    },
    kpi: {
      totalLabel: '检查隐患总数',
      totalSub: 'Total Unsafe Conditions',
      completedLabel: '已完成整改',
      completedSub: 'Completed Actions',
      inProgressLabel: '整改进行中 / 待处理',
      inProgressSub: 'Open & In Progress',
      overdueLabel: '已逾期 (Overdue)',
      overdueSub: 'Past Due Date',
      closureRateLabel: '隐患关闭率',
      closureRateSub: 'Closure Rate',
      unitItems: '项',
    },
    filter: {
      allTime: '全部时间',
      weekly: '按周查看 (Weekly)',
      monthly: '按月查看 (Monthly)',
      allWeeks: '全部周次',
      weekOfMonthOption: (n) => `第 ${n} 周`,
      weekPrefix: '第',
      allMonths: '全部月份',
      allAreas: '全部区域',
      searchPlaceholder: '搜索编号、不安全状态描述、负责人或整改措施...',
      allStatuses: '全部状态 (Status)',
      allRisks: '全部风险等级 (Risk)',
      resetFilters: '重置筛选',
      showingCount: (n) => `共显示 ${n} 项`,
    },
    charts: {
      areaTitle: '各检查区域隐患数量对比',
      areaSubtitle: '点击区域柱状图可快速筛选对应区域 (WH A, ATE, UV, PVC, Other)',
      itemsCount: (n) => `${n} 项`,
      closedCount: (n) => `已关闭 ${n}`,
      overdueCount: (n) => `已逾期 ${n}`,
      noDataInPeriod: '所选时段内暂无记录',
      distributionTitle: '整改状态与风险等级分布',
      distributionSubtitle: 'Status & Risk Level Breakdown',
      trendTitle: (mode) =>
        `隐患趋势 (${mode === 'monthly' ? '按月' : '按周'})`,
      trendSubtitle: '发现隐患总数与已关闭数量对比',
      tabDistribution: '占比分布',
      tabTrend: '趋势图',
      totalUnit: '项',
      riskBreakdownTitle: '按风险等级划分 (Risk Level)',
      noTrendData: '所选时间范围内暂无趋势数据',
      trendClosedLegend: '已关闭 (Completed)',
      trendRemainingLegend: '未关闭 (Open / In Progress / Overdue)',
    },
    table: {
      title: '安全隐患检查与整改措施明细表',
      subtitle: '点击任意记录即可查看 Before / After 对比照片、上传图片并更新整改状态',
      emptyTitle: '未找到符合筛选条件的记录',
      emptyDesc: '请尝试调整时间范围、区域或搜索关键词，或点击新增安全隐患记录。',
      resetAll: '清除全部筛选',
      createNew: '新增隐患记录',
      colId: '编号 ID',
      colDate: '检查日期 / 周期',
      colArea: '区域',
      colDetail: '不安全状态描述与整改措施',
      colRisk: '风险等级',
      colAssignee: '负责人',
      colDueDate: '截止日期',
      colStatus: '状态',
      colAction: '照片 / 操作',
      actionLabel: '整改:',
      closedPrefix: '关闭:',
      btnBeforeAfter: '前后对比',
      btnPhotoUpdate: '查看/更新',
      btnManage: '管理',
      mobileInspect: '检查:',
      mobileDue: '截止:',
      mobileAssignee: '负责人:',
      mobileCompare: '对比照片 / 更新',
    },
    detailModal: {
      inspectionDatePrefix: '检查日期:',
      fullscreenCompare: '全屏对比 Before / After',
      closeModal: '关闭窗口',
      photoSectionTitle: '整改前后照片对比 (Before / After Comparison)',
      driveAutoNote: '上传照片将自动保存至 Google Drive',
      zoomHint: '点击图片可放大查看高清大图',
      beforeTitle: '整改前照片 (Before)',
      beforeSubtitle: '现场发现的不安全状态',
      afterTitle: '整改后照片 (After)',
      afterSubtitle: '整改措施落实后的现场情况',
      zoomImage: '放大查看',
      uploadingImage: '正在压缩并上传图片...',
      uploadingToDrive: '正在压缩并上传至 Google Drive...',
      brokenImage: '无法从该链接加载图片',
      noImage: '点击选择图片，或直接拖拽图片到此处',
      uploadOrPasteHint: '支持拖拽上传、点击选择文件，或按 Ctrl + V 粘贴 Excel / Word / 截图',
      dropHint: '松开鼠标即可上传图片',
      pasteShortcutHint: '点击此区域后按 Ctrl + V（或 Cmd + V）即可直接粘贴图片',
      pasteBtn: '粘贴图片 (Ctrl+V)',
      pasteFocusHint: '已就绪：请按 Ctrl + V（或 Cmd + V）粘贴剪贴板中的图片',
      invalidImageError: '请选择或粘贴有效的图片文件 (JPG, PNG, WebP)',
      uploadBtn: '上传图片',
      urlPlaceholder: '或粘贴图片链接 (Google Drive / HTTPS)',
      fieldStatus: '整改状态 (Status)',
      fieldRiskLevel: '风险等级 (Risk Level)',
      fieldArea: '检查区域 (Area)',
      fieldRiskCategory: '风险类别 (Risk Category)',
      fieldAssignee: '整改负责人 (Assignee)',
      fieldInspectionDate: '检查日期 (Inspection Date)',
      fieldDueDate: '计划完成日期 (Due Date)',
      fieldClosedDate: '实际完成日期 (Closed Date)',
      fieldUnsafeDetail: '不安全状态详情 (Unsafe Condition Detail)',
      fieldCorrectiveDetail: '整改措施详情 (Corrective Action Detail)',
      correctivePlaceholder: '填写具体整改方法、预防措施及验收结果...',
      deleteBtn: '删除此记录',
      confirmDeletePrompt: (id) => `确认删除 ${id} 吗？`,
      confirmDeleteBtn: '确认删除',
      cancelBtn: '取消',
      saveAndSync: '保存并同步到 Google Sheets',
      saveBtn: '保存修改',
      closeLightbox: '关闭放大视图',
      compareSideBySide: '并排对比',
      beforeBadge: 'BEFORE (整改前)',
      afterBadge: 'AFTER (整改后)',
    },
    newModal: {
      title: '上报安全隐患 (New Unsafe Condition)',
      autoIdPrefix: '自动生成编号:',
      fieldDate: '检查日期 (Inspection Date)',
      fieldArea: '检查区域 (Area)',
      fieldCategory: '风险类别 (Risk Category)',
      fieldRisk: '风险等级 (Risk Level)',
      fieldAssignee: '整改负责人 (Assignee)',
      assigneePlaceholder: '例如: 张伟 (仓库主管)',
      fieldDueDate: '计划完成日期 (Due Date)',
      fieldUnsafeDetail: '不安全状态详情 (Unsafe Condition Detail)',
      unsafePlaceholder: '请描述发现的不安全位置、设备编号及具体安全隐患...',
      fieldInitialStatus: '初始状态 (Status)',
      fieldInitialAction: '初步整改计划（选填）',
      actionPlaceholder: '填写拟采取的整改措施',
      beforePhotoLabel: '上传整改前照片 (Before Image)',
      uploading: '上传中...',
      chooseFile: '选择图片文件',
      urlPlaceholder: '或粘贴整改前图片链接',
      cancel: '取消',
      submit: '提交保存',
    },
    gallery: {
      title: '整改前后照片巡检图库 (Before / After Walkthrough)',
      subtitle: '点击卡片可全屏放大对比，或补充上传整改后照片',
      withPhotosOnly: (n) => `仅含照片 (${n})`,
      allItems: (n) => `全部记录 (${n})`,
      empty: '当前筛选条件下暂无包含照片的记录',
      noBefore: '暂无 Before 照片',
      awaitingAfter: '待上传 After 照片',
      actionPrefix: '整改措施:',
      assigneePrefix: '负责人:',
      zoomUpdate: '放大 / 更新',
    },
    setup: {
      title: '连接 Google Sheets 数据库 (Apps Script Web App)',
      subtitle: '直接读写巡检与整改记录，并将上传的整改前后照片保存至您的 Google Drive',
      modeLocal: '本地工作区',
      modeSheets: 'Google Sheets (实时)',
      urlLabel: 'Google Apps Script Web App URL',
      connectSyncBtn: '连接并同步数据',
      pullLatestBtn: '拉取最新数据',
      errorPrefix: '连接错误:',
      currentStatusLabel: '当前状态:',
      statusSheetsLive: '已实时连接 Google Sheets',
      statusLocal: '当前运行于本地工作区（数据自动保存在浏览器中）',
      recordCountPrefix: (n) => `当前系统记录数: ${n} 条`,
      lastSyncedPrefix: '上次同步:',
      exportCsvBtn: '导出 CSV (可导入 Google Sheets)',
      resetDemoBtn: '重置示例数据',
      confirmResetBtn: '确认重置',
      cancelBtn: '取消',
      guideTitle: 'Google Sheets + Apps Script 配置指南（约 2 分钟）',
      guideSubtitle: '无需配置 Google Cloud 或 API Key，只需在您的 Google 表格中部署脚本即可使用',
      createSheetBtn: '新建 Google Sheet',
      step1Title: '1. 打开 Google Sheets 并进入 Apps Script',
      step1Desc:
        '新建或打开用于存储数据的 Google 表格，点击顶部菜单 Extensions（扩展程序）→ Apps Script',
      step2Title: '2. 粘贴后端代码 (Code.gs) 并保存',
      step2Desc:
        '清空 Code.gs 原有内容并粘贴下方代码，按 Ctrl+S 保存。脚本会自动创建 UnsafeConditions 工作表及表头。',
      step3Title: '3. 部署为 Web 应用 (Web App)',
      step3Desc:
        '点击 Deploy → New deployment，类型选择 Web app，设置 Execute as: Me 与 Who has access: Anyone，确认部署并授权表格及云盘权限。',
      step4Title: '4. 填入 Web App URL 完成连接',
      step4Desc:
        '复制以 /exec 结尾的 Web App URL 粘贴到上方输入框并点击“连接并同步数据”。如需导入示例数据，可先导出 CSV 再导入表格。',
      scriptTitle: 'Google Apps Script 后端代码 (Code.gs)',
      copiedCode: '已复制代码',
      copyCode: '复制 Apps Script 代码',
      schemaTitle: 'Google Sheets 标准列结构说明（共 16 列）',
      schemaSubtitle: '请按 A 至 P 列顺序排列，以确保系统正常读写数据',
      copiedHeaders: '已复制表头',
      copyHeaders: '复制表头（粘贴至 A1 单元格）',
      colLetter: '列号',
      colHeader: '列名 (Header)',
      colDesc: '字段说明',
      colExample: '示例值',
      schemaRows: [
        { col: 'ID', desc: '唯一记录编号（主键）', example: 'UC-2026-001' },
        { col: 'Inspection Date', desc: '检查发现日期 (YYYY-MM-DD)', example: '2026-12-01' },
        { col: 'Week', desc: '检查周次 (ISO Week)', example: '2026-W49' },
        { col: 'Week of Month', desc: '当月第几周 (1–5)', example: '1' },
        { col: 'Month-Year', desc: '年月汇总字段', example: '2026-12' },
        {
          col: 'Area',
          desc: '区域: 1. WH A / 2. ATE / 3. UV / 4. PVC / 5. Other',
          example: '1. WH A',
        },
        { col: 'Risk Category', desc: '风险类别', example: 'Machine Guarding' },
        { col: 'Unsafe Condition Detail', desc: '不安全状态详细描述', example: '电源线横穿人行通道...' },
        { col: 'Risk Level', desc: 'Low / Medium / High / Critical', example: 'High' },
        { col: 'Assignee', desc: '整改负责人', example: 'สมชาย วัฒนากูล' },
        { col: 'Due Date', desc: '计划完成日期 (YYYY-MM-DD)', example: '2026-12-05' },
        { col: 'Closed Date', desc: '实际完成日期', example: '2026-12-04' },
        { col: 'Status', desc: 'Open / In Progress / Completed / Overdue', example: 'Completed' },
        { col: 'Corrective Action Detail', desc: '整改措施说明', example: '将线缆架空走线槽...' },
        { col: 'Before Image URL', desc: '整改前图片链接 (Drive / HTTPS)', example: 'https://drive.google.com/...' },
        { col: 'After Image URL', desc: '整改后图片链接 (Drive / HTTPS)', example: 'https://drive.google.com/...' },
      ],
    },
    statusLabels: {
      Open: '待处理 (Open)',
      'In Progress': '整改中',
      Completed: '已完成',
      Overdue: '已逾期',
    },
    riskLabels: {
      Low: '低风险 (Low)',
      Medium: '中风险 (Medium)',
      High: '高风险 (High)',
      Critical: '极高风险 (Critical)',
    },
    categoryLabels: {
      'Housekeeping & Walkway': '现场整理与通道安全',
      'Machine Guarding': '机械防护装置',
      'Chemical & Hazardous Material': '化学品与危化品管理',
      'Electrical Safety': '用电安全',
      'Fire & Emergency': '消防与应急设施',
      'Ergonomics & PPE': '人机工效与劳保用品',
      Other: '其他',
    },
    toasts: {
      syncSuccess: (n) => `同步成功（共 ${n} 条记录）`,
      savedRecord: (id) => `已保存记录 ${id}`,
      createdRecord: (id) => `已新增记录 ${id}`,
      deletedRecord: (id) => `已删除记录 ${id}`,
      switchedLocal: '已切换至本地工作区模式',
      exportedCsv: '已导出 CSV 文件',
      resetDemo: '已重置示例数据',
      syncErrorBanner: (err) => `无法同步 Google Sheets: ${err}`,
      checkSettings: '检查设置',
      oauthSaved: '已保存 OAuth 与团队口令设置',
      loggedOut: '已安全退出登录',
    },
    printModal: {
      title: '打印安全检查与整改报告设置（A4 横向）',
      subtitle: '选择需要打印或导出为 PDF 的时间范围、整改状态与检查区域',
      timeModeLabel: '1. 时间范围 (Time Period)',
      timeAll: '全部时间',
      timeWeekly: '按周（第 1–5 周）',
      timeMonthly: '按月查看',
      selectMonthLabel: '选择月份',
      selectWeekLabel: '选择周次',
      statusScopeLabel: '2. 整改状态 (Status)',
      statusAll: '全部状态',
      statusUnresolved: '仅未完成整改项（待处理 / 整改中 / 已逾期）',
      statusCompleted: '仅已完成整改项 (Completed)',
      areaLabel: '3. 检查区域 (Area)',
      areaAll: '全部区域 (WH A, ATE, UV, PVC, Other)',
      previewCount: (n) => `共匹配 ${n} 条待打印记录`,
      noMatchWarning: '当前筛选条件下没有可打印的记录',
      cancelBtn: '取消',
      confirmPrintBtn: '打印报告 / 导出 PDF',
    },
    printReport: {
      reportTitle: '不安全状态检查与整改追踪报告 (EHS Inspection Report)',
      reportSubtitle: 'SafeTrack EHS — Unsafe Condition & Corrective Action Tracking',
      generatedAtLabel: '打印时间:',
      printedByLabel: '制表人:',
      criteriaPeriodLabel: '时间范围:',
      criteriaStatusLabel: '状态筛选:',
      criteriaAreaLabel: '检查区域:',
      summaryTotal: '检查总数',
      summaryCompleted: '已完成整改',
      summaryPending: '未关闭 / 逾期',
      summaryClosureRate: '隐患关闭率',
      colIdDate: '编号 / 检查日期',
      colAreaRisk: '区域 / 风险等级',
      colConditionAction: '不安全状态详情与整改措施',
      colOwnerStatus: '负责人 / 期限 / 状态',
      colBeforeAfter: '前后对比图 (Before / After)',
      beforeTag: 'Before',
      afterTag: 'After',
      noPhoto: '无照片',
      sigInspector: '检查员 (Inspector)',
      sigAreaOwner: '区域负责人 (Area Owner)',
      sigApprover: '审批人 (EHS Manager)',
      sigDateLabel: '日期 ......./......./.............',
      emptyRows: '所选条件下暂无巡检记录',
    },
    auth: {
      brandTitle: 'SafeTrack EHS',
      brandSubtitle: '不安全状态与整改措施追踪管理系统',
      loginTitle: '登录进入安全管理仪表板',
      loginSubtitle: '支持团队口令 (Passcode) 快速登录或 LINE / 微信 / QQ OAuth 2.0 登录',
      pinSectionTitle: '团队口令登录 (Passcode)',
      displayNameLabel: '您的姓名（用于显示与打印报告署名）',
      displayNamePlaceholder: '例如：张伟 (EHS 主管)',
      pinLabel: '团队口令 (PIN / Passcode)',
      pinPlaceholder: '输入团队口令（默认 1234）',
      pinHint: '默认临时团队口令：1234（或使用 Google Sheets "Users" 表中的口令）',
      loginWithPinBtn: '立即登录',
      verifyingBtn: '正在验证...',
      orDivider: '或使用第三方账号 OAuth 2.0 登录',
      socialSectionTitle: '社交账号登录 (OAuth 2.0)',
      lineBtn: 'LINE 登录',
      wechatBtn: '微信 (WeChat) 登录',
      qqBtn: 'QQ 登录',
      invalidPinError: '团队口令不正确，请重试（默认口令：1234）',
      missingOAuthTitle: (provider) => `尚未配置 ${provider} 的 Client ID / App ID`,
      missingOAuthDesc: (provider) =>
        `请在下方填写 ${provider} 的 App ID 后重试，或在等待平台审核期间使用团队口令 (1234) 登录。`,
      configureOAuthToggle: '配置 OAuth Client ID / App ID',
      closeOAuthConfig: '收起 OAuth 配置',
      saveOAuthBtn: '保存 OAuth 配置',
      oauthSavedHint: '已保存配置，现在可以点击对应按钮进行 OAuth 登录',
      footerNote: '登录状态将自动保存在当前浏览器中，退出前无需重复登录',
      providerPasscode: 'Passcode',
      providerLine: 'LINE',
      providerWechat: 'WeChat',
      providerQq: 'QQ',
    },
    oauthSettings: {
      sectionTitle: '登录认证与 OAuth 2.0 设置',
      sectionSubtitle:
        '配置 LINE、WeChat、QQ 的 Client ID / App ID 及团队备用口令（完全保留现有 Google Sheets 数据表结构）',
      lineClientIdLabel: 'LINE Login Channel ID (Client ID)',
      wechatAppIdLabel: '微信开放平台 App ID (WeChat)',
      qqAppIdLabel: 'QQ 互联 App ID (QQ Connect)',
      redirectUriLabel: 'OAuth 2.0 回调地址 (Redirect / Callback URL)',
      copyRedirectBtn: '复制链接',
      copiedRedirectBtn: '已复制',
      fallbackPinLabel: '团队备用口令 (Fallback Passcode)',
      fallbackPinHint: '默认为 1234，也可在 Google Sheets 中新建名为 "Users" 的工作表（A列: PIN, B列: Name, C列: Role）',
      saveBtn: '保存登录与 OAuth 设置',
      savedMsg: '设置已保存',
      usersSheetHint: '登录时将优先核验 Google Sheets 中的 Users 工作表，若未配置则使用此备用口令。',
    },
  },

  mm: {
    nav: {
      overview: 'ခြုံငုံသုံးသပ်ချက်',
      records: 'စစ်ဆေးမှုနှင့် ပြုပြင်မှုစာရင်း',
      gallery: 'Before / After ဓာတ်ပုံနှိုင်းယှဉ်ချက်',
      setup: 'Google Sheets ဆက်တင်',
      closeMenu: 'မီနူးပိတ်ရန်',
      openMenu: 'မီနူးဖွင့်ရန်',
      overdueAlertTitle: 'သတ်မှတ်ရက်ကျော်လွန်နေသော အချက်များ',
      overdueAlertCount: (n) => `အရေးပေါ်စစ်ဆေးရန် ${n} ခု ရှိသည်`,
      dataSourceLabel: 'ဒေတာသိမ်းဆည်းမှုစနစ်',
      localWorkspace: 'Local Workspace',
      googleSheetsWebApp: 'Google Sheets (Web App)',
      configure: 'ဆက်တင်',
    },
    header: {
      breadcrumbPrefix: 'EHS စစ်ဆေးရေး',
      titles: {
        overview: 'ဘေးကင်းလုံခြုံမှု မရှိသောအခြေအနေနှင့် ပြုပြင်မှု ဒက်ရှ်ဘုတ်',
        records: 'စစ်ဆေးတွေ့ရှိချက်နှင့် ပြုပြင်ဆောင်ရွက်မှု ဇယား',
        gallery: 'ပြုပြင်မီနှင့် ပြုပြင်ပြီး ဓာတ်ပုံနှိုင်းယှဉ်ချက်',
        setup: 'Google Sheets ဒေတာဘေ့စ် ချိတ်ဆက်မှုဆက်တင်',
      },
      syncSheet: 'Sheet ချိတ်ဆက်ရန်',
      connectSheets: 'Google Sheets ချိတ်ဆက်ရန်',
      exportCsv: 'CSV ထုတ်ယူရန်',
      printReport: 'အစီရင်ခံစာ ပုံနှိပ်ရန် (Print)',
      newFinding: 'အန္တရာယ်အခြေအနေ အသစ်တင်ရန်',
      logout: 'ထွက်ရန်',
    },
    kpi: {
      totalLabel: 'စစ်ဆေးတွေ့ရှိချက် စုစုပေါင်း',
      totalSub: 'Total Unsafe Conditions',
      completedLabel: 'ပြုပြင်ပြီးစီးမှု',
      completedSub: 'Completed Actions',
      inProgressLabel: 'ဆောင်ရွက်နေဆဲ',
      inProgressSub: 'Open & In Progress',
      overdueLabel: 'ရက်ကျော်လွန် (Overdue)',
      overdueSub: 'Past Due Date',
      closureRateLabel: 'ပြီးစီးမှုရာခိုင်နှုန်း',
      closureRateSub: 'Closure Rate',
      unitItems: 'ခု',
    },
    filter: {
      allTime: 'အားလုံး',
      weekly: 'အပတ်စဉ် (Weekly)',
      monthly: 'လစဉ် (Monthly)',
      allWeeks: 'အပတ်အားလုံး',
      weekOfMonthOption: (n) => `အပတ် ${n}`,
      weekPrefix: 'အပတ်',
      allMonths: 'လအားလုံး',
      allAreas: 'နေရာအားလုံး',
      searchPlaceholder:
        'ID၊ ဘေးအန္တရာယ်အသေးစိတ်၊ တာဝန်ခံ သို့မဟုတ် ပြုပြင်ချက် ရှာဖွေရန်...',
      allStatuses: 'အခြေအနေအားလုံး (Status)',
      allRisks: 'အန္တရာယ်အဆင့်အားလုံး (Risk)',
      resetFilters: 'စစ်ထုတ်မှု ရှင်းလင်းရန်',
      showingCount: (n) => `${n} ခု ပြသထားသည်`,
    },
    charts: {
      areaTitle: 'စစ်ဆေးသည့်နေရာအလိုက် တွေ့ရှိချက် နှိုင်းယှဉ်ချက်',
      areaSubtitle:
        'သက်ဆိုင်ရာဇုန်အလိုက် စစ်ထုတ်ကြည့်ရန် ဘားတန်းကို နှိပ်ပါ (WH A, ATE, UV, PVC, Other)',
      itemsCount: (n) => `${n} ခု`,
      closedCount: (n) => `ပြီးစီး ${n}`,
      overdueCount: (n) => `ရက်ကျော် ${n}`,
      noDataInPeriod: 'ရွေးချယ်ထားသောကာလအတွင်း စာရင်းမရှိပါ',
      distributionTitle: 'အခြေအနေနှင့် အန္တရာယ်အဆင့် အချိုးအစား',
      distributionSubtitle: 'Status & Risk Level Breakdown',
      trendTitle: (mode) =>
        `တွေ့ရှိချက် လမ်းကြောင်း (${mode === 'monthly' ? 'လစဉ်' : 'အပတ်စဉ်'})`,
      trendSubtitle: 'တွေ့ရှိချက်စုစုပေါင်းနှင့် ပြုပြင်ပြီးစီးမှု နှိုင်းယှဉ်ချက်',
      tabDistribution: 'အချိုးအစား',
      tabTrend: 'လမ်းကြောင်း',
      totalUnit: 'ခု',
      riskBreakdownTitle: 'အန္တရာယ်အဆင့်အလိုက် ခွဲခြားမှု (Risk Level)',
      noTrendData: 'ရွေးချယ်ထားသောကာလအတွက် လမ်းကြောင်းဒေတာ မရှိပါ',
      trendClosedLegend: 'ပြုပြင်ပြီး (Completed)',
      trendRemainingLegend: 'ကျန်ရှိနေဆဲ (Open / In Progress / Overdue)',
    },
    table: {
      title: 'ဘေးကင်းလုံခြုံမှု မရှိသောအခြေအနေနှင့် ပြုပြင်မှုစာရင်း',
      subtitle:
        'Before / After ဓာတ်ပုံနှိုင်းယှဉ်ကြည့်ရန်၊ ဓာတ်ပုံတင်ရန်နှင့် အခြေအနေပြောင်းရန် စာကြောင်းကိုနှိပ်ပါ',
      emptyTitle: 'သတ်မှတ်ချက်နှင့် ကိုက်ညီသော စာရင်းမတွေ့ပါ',
      emptyDesc:
        'အချိန်ကာလ၊ နေရာ သို့မဟုတ် ရှာဖွေမှုစကားလုံးကို ပြောင်းလဲကြည့်ပါ သို့မဟုတ် စာရင်းအသစ်ထည့်ပါ။',
      resetAll: 'စစ်ထုတ်မှုအားလုံး ရှင်းလင်းရန်',
      createNew: 'စာရင်းအသစ်ထည့်ရန်',
      colId: 'ID',
      colDate: 'စစ်ဆေးရက် / ကာလ',
      colArea: 'နေရာ',
      colDetail: 'အန္တရာယ်အခြေအနေနှင့် ပြုပြင်ဆောင်ရွက်ချက်',
      colRisk: 'အန္တရာယ်အဆင့်',
      colAssignee: 'တာဝန်ခံ',
      colDueDate: 'ပြီးစီးရမည့်ရက်',
      colStatus: 'အခြေအနေ',
      colAction: 'ဓာတ်ပုံ / စီမံရန်',
      actionLabel: 'ပြုပြင်မှု:',
      closedPrefix: 'ပြီးစီး:',
      btnBeforeAfter: 'Before/After',
      btnPhotoUpdate: 'ကြည့်ရန်/ပြင်ရန်',
      btnManage: 'စီမံရန်',
      mobileInspect: 'စစ်ဆေး:',
      mobileDue: 'သတ်မှတ်ရက်:',
      mobileAssignee: 'တာဝန်ခံ:',
      mobileCompare: 'ဓာတ်ပုံ / ပြင်ဆင်ရန်',
    },
    detailModal: {
      inspectionDatePrefix: 'စစ်ဆေးရက်:',
      fullscreenCompare: 'Before / After မျက်နှာပြင်အပြည့်ကြည့်ရန်',
      closeModal: 'ပိတ်ရန်',
      photoSectionTitle:
        'ပြုပြင်မီနှင့် ပြုပြင်ပြီး ဓာတ်ပုံနှိုင်းယှဉ်ချက် (Before / After)',
      driveAutoNote: 'တင်လိုက်သောပုံများကို Google Drive သို့ အလိုအလျောက်သိမ်းဆည်းမည်',
      zoomHint: 'ပုံကြီးချဲ့ကြည့်ရန် ဓာတ်ပုံပေါ်သို့နှိပ်ပါ',
      beforeTitle: 'ပြုပြင်မီပုံ (Before)',
      beforeSubtitle: 'စစ်ဆေးတွေ့ရှိခဲ့သော အန္တရာယ်အခြေအနေ',
      afterTitle: 'ပြုပြင်ပြီးပုံ (After)',
      afterSubtitle: 'ပြုပြင်ဆောင်ရွက်ပြီးစီးမှု ရလဒ်',
      zoomImage: 'ပုံချဲ့ကြည့်ရန်',
      uploadingImage: 'ဓာတ်ပုံကို ချုံ့၍ တင်နေသည်...',
      uploadingToDrive: 'ဓာတ်ပုံကို ချုံ့၍ Google Drive သို့ တင်နေသည်...',
      brokenImage: 'ဤ URL မှ ပုံကိုဖွင့်၍မရပါ',
      noImage: 'ဖိုင်ရွေးရန် နှိပ်ပါ သို့မဟုတ် ဓာတ်ပုံဆွဲထည့်ပါ',
      uploadOrPasteHint: 'Drag & Drop၊ ဖိုင်ရွေးခြင်း သို့မဟုတ် Excel / Word / Line မှ Ctrl + V ဖြင့် Paste လုပ်နိုင်သည်',
      dropHint: 'ဓာတ်ပုံတင်ရန် လွှတ်ချပါ',
      pasteShortcutHint: 'ဤအကွက်ကိုနှိပ်ပြီး Ctrl + V (သို့မဟုတ် Cmd + V) ဖြင့် ပုံထည့်နိုင်သည်',
      pasteBtn: 'Paste (Ctrl+V)',
      pasteFocusHint: 'အသင့်ဖြစ်ပါပြီ - Clipboard မှပုံထည့်ရန် Ctrl + V နှိပ်ပါ',
      invalidImageError: 'ကျေးဇူးပြု၍ ဓာတ်ပုံဖိုင် (JPG, PNG, WebP) ကိုသာ ရွေးချယ်ပါ',
      uploadBtn: 'ဓာတ်ပုံတင်ရန်',
      urlPlaceholder: 'သို့မဟုတ် ပုံ URL ထည့်ပါ (Google Drive / HTTPS)',
      fieldStatus: 'ပြုပြင်မှုအခြေအနေ (Status)',
      fieldRiskLevel: 'အန္တရာယ်အဆင့် (Risk Level)',
      fieldArea: 'စစ်ဆေးသည့်နေရာ (Area)',
      fieldRiskCategory: 'အန္တရာယ်အမျိုးအစား (Risk Category)',
      fieldAssignee: 'တာဝန်ခံ (Assignee)',
      fieldInspectionDate: 'စစ်ဆေးพบရက် (Inspection Date)',
      fieldDueDate: 'ပြီးစီးရမည့်ရက် (Due Date)',
      fieldClosedDate: 'အမှန်တကယ်ပြီးစီးရက် (Closed Date)',
      fieldUnsafeDetail: 'ဘေးကင်းမှုမရှိသော အခြေအနေအသေးစိတ်',
      fieldCorrectiveDetail: 'ပြုပြင်ဆောင်ရွက်ချက် အသေးစိတ်',
      correctivePlaceholder:
        'ပြုပြင်သည့်နည်းလမ်း၊ ကာကွယ်မှုအစီအမံနှင့် စစ်ဆေးမှုရလဒ်ကို ဖော်ပြပါ...',
      deleteBtn: 'ဤစာရင်းကိုဖျက်ရန်',
      confirmDeletePrompt: (id) => `${id} ကို ဖျက်ရန် သေချာပါသလား?`,
      confirmDeleteBtn: 'ဖျက်မည်',
      cancelBtn: 'မလုပ်တော့ပါ',
      saveAndSync: 'သိမ်းဆည်းပြီး Google Sheets သို့ ပို့ရန်',
      saveBtn: 'ပြင်ဆင်ချက်သိမ်းရန်',
      closeLightbox: 'ပုံကြီးပိတ်ရန်',
      compareSideBySide: 'ယှဉ်တွဲကြည့်ရန်',
      beforeBadge: 'BEFORE (ပြုပြင်မီ)',
      afterBadge: 'AFTER (ပြုပြင်ပြီး)',
    },
    newModal: {
      title: 'ဘေးအန္တရာယ်အခြေအနေ အသစ်တင်ရန် (New Unsafe Condition)',
      autoIdPrefix: 'အလိုအလျောက် ID:',
      fieldDate: 'စစ်ဆေးတွေ့ရှိရက် (Inspection Date)',
      fieldArea: 'စစ်ဆေးသည့်နေရာ (Area)',
      fieldCategory: 'အန္တရာယ်အမျိုးအစား (Risk Category)',
      fieldRisk: 'အန္တရာယ်အဆင့် (Risk Level)',
      fieldAssignee: 'တာဝန်ခံ (Assignee)',
      assigneePlaceholder: 'ဥပမာ - ကျော်မင်း (WH Lead)',
      fieldDueDate: 'ပြီးစီးရမည့်ရက် (Due Date)',
      fieldUnsafeDetail: 'ဘေးကင်းမှုမရှိသော အခြေအနေအသေးစိတ်',
      unsafePlaceholder:
        'တွေ့ရှိသည့်နေရာ၊ စက်ပစ္စည်းနှင့် ဘေးအန္တရာယ်အခြေအနေကို ရှင်းလင်းစွာရေးသားပါ...',
      fieldInitialStatus: 'ကနဦးအခြေအနေ (Status)',
      fieldInitialAction: 'ကနဦးပြုပြင်မည့်အစီအစဉ် (ရှိလျှင်)',
      actionPlaceholder: 'လုပ်ဆောင်ရန် စီစဉ်ထားသည့်နည်းလမ်း',
      beforePhotoLabel: 'ပြုပြင်မီ ဓာတ်ပုံထည့်ရန် (Before Image)',
      uploading: 'တင်နေသည်...',
      chooseFile: 'ဓာတ်ပုံဖိုင်ရွေးရန်',
      urlPlaceholder: 'သို့မဟုတ် ပြုပြင်မီပုံ URL ထည့်ပါ',
      cancel: 'မလုပ်တော့ပါ',
      submit: 'စာရင်းသိမ်းရန်',
    },
    gallery: {
      title: 'ပြုပြင်မီ-ပြုပြင်ပြီး ဓာတ်ပုံပြခန်း (Before / After Walkthrough)',
      subtitle:
        'ပုံကြီးချဲ့ကြည့်ရန် သို့မဟုတ် ပြုပြင်ပြီးပုံ ထပ်မံတင်ရန် ကတ်ကိုနှိပ်ပါ',
      withPhotosOnly: (n) => `ဓာတ်ပုံပါရှိသော စာရင်း (${n})`,
      allItems: (n) => `စာရင်းအားလုံး (${n})`,
      empty: 'ရွေးချယ်ထားသော စစ်ထုတ်မှုအတွင်း ဓာတ်ပုံပါသော စာရင်းမရှိသေးပါ',
      noBefore: 'Before ပုံ မရှိပါ',
      awaitingAfter: 'After ပုံ တင်ရန်စောင့်ဆိုင်းနေသည်',
      actionPrefix: 'ပြုပြင်ချက်:',
      assigneePrefix: 'တာဝန်ခံ:',
      zoomUpdate: 'ချဲ့ကြည့် / ပြင်ဆင်ရန်',
    },
    setup: {
      title: 'Google Sheets ဒေတာဘေ့စ် ချိတ်ဆက်ရန် (Apps Script Web App)',
      subtitle:
        'စစ်ဆေးမှုစာရင်းများကို တိုက်ရိုက်ဖတ်ရှုသိမ်းဆည်းပြီး Before/After ဓာတ်ပုံများကို သင်၏ Google Drive ထဲသို့ သိမ်းဆည်းနိုင်သည်',
      modeLocal: 'Local Workspace',
      modeSheets: 'Google Sheets (Live)',
      urlLabel: 'Google Apps Script Web App URL',
      connectSyncBtn: 'ချိတ်ဆက်ပြီး ဒေတာယူရန်',
      pullLatestBtn: 'နောက်ဆုံးဒေတာယူရန်',
      errorPrefix: 'ချိတ်ဆက်မှုအမှား:',
      currentStatusLabel: 'လက်ရှိအခြေအနေ:',
      statusSheetsLive: 'Google Sheets နှင့် တိုက်ရိုက်ချိတ်ဆက်ထားသည်',
      statusLocal: 'Local Workspace တွင် အလုပ်လုပ်နေသည် (Browser တွင် သိမ်းဆည်းထားသည်)',
      recordCountPrefix: (n) => `စနစ်ရှိ စာရင်းအရေအတွက်: ${n} ခု`,
      lastSyncedPrefix: 'နောက်ဆုံးချိတ်ဆက်ချိန်:',
      exportCsvBtn: 'CSV ထုတ်ယူရန် (Google Sheets သို့ ထည့်ရန်)',
      resetDemoBtn: 'နမူနာဒေတာ ပြန်လည်သတ်မှတ်ရန်',
      confirmResetBtn: 'အတည်ပြုမည်',
      cancelBtn: 'မလုပ်တော့ပါ',
      guideTitle: 'Google Sheets + Apps Script ပြင်ဆင်နည်း အဆင့်ဆင့် (၂ မိနစ်)',
      guideSubtitle:
        'Google Cloud သို့မဟုတ် API Key မလိုဘဲ သင်၏ Google Sheet မှ Script ကို Deploy လုပ်ရုံဖြင့် အသုံးပြုနိုင်သည်',
      createSheetBtn: 'Google Sheet အသစ်ဖွင့်ရန်',
      step1Title: '၁။ Google Sheets ဖွင့်ပြီး Apps Script သို့သွားပါ',
      step1Desc:
        'ဒေတာသိမ်းမည့် Google Sheet အသစ်ဖန်တီးပါ သို့မဟုတ် ဖွင့်ပါ။ ထို့နောက် အပေါ်မီနူးမှ Extensions → Apps Script ကိုနှိပ်ပါ။',
      step2Title: '၂။ Backend ကုဒ် (Code.gs) ကိုထည့်ပြီး သိမ်းပါ',
      step2Desc:
        'Code.gs ထဲရှိ မူလစာသားများကို ဖျက်ပြီး အောက်ပါကုဒ်ကို ကူးထည့်၍ Save (Ctrl+S) နှိပ်ပါ။ UnsafeConditions Tab ကို အလိုအလျောက်ဖန်တီးပေးမည်။',
      step3Title: '၃။ Web App အဖြစ် Deploy လုပ်ပါ',
      step3Desc:
        'Deploy → New deployment ကိုနှိပ်၍ Web app ကိုရွေးပါ။ Execute as: Me နှင့် Who has access: Anyone ဟုသတ်မှတ်ပြီး Deploy နှိပ်၍ ခွင့်ပြုချက်ပေးပါ။',
      step4Title: '၄။ Web App URL ကို ထည့်သွင်းချိတ်ဆက်ပါ',
      step4Desc:
        '/exec ဖြင့်ဆုံးသော Web App URL ကိုကူးယူပြီး အပေါ်အကွက်တွင်ထည့်၍ "ချိတ်ဆက်ပြီး ဒေတာယူရန်" ကိုနှိပ်ပါ။',
      scriptTitle: 'Google Apps Script ကုဒ် (Code.gs)',
      copiedCode: 'ကုဒ်ကူးယူပြီးပါပြီ',
      copyCode: 'Apps Script ကုဒ် ကူးယူရန်',
      schemaTitle: 'Google Sheets စံသတ်မှတ် ကော်လံ ၁၆ ခု ဖွဲ့စည်းပုံ',
      schemaSubtitle:
        'စနစ်မှ မှန်ကန်စွာ ဖတ်ရှုရေးသားနိုင်ရန် ကော်လံ A မှ P အထိ အစဉ်လိုက်ထားရှိပါ',
      copiedHeaders: 'ခေါင်းစဉ်များ ကူးယူပြီးပါပြီ',
      copyHeaders: 'ကော်လံခေါင်းစဉ် ကူးယူရန် (A1 တွင် Paste လုပ်ပါ)',
      colLetter: 'ကော်လံ',
      colHeader: 'ခေါင်းစဉ်အမည် (Header)',
      colDesc: 'ရှင်းလင်းချက်',
      colExample: 'နမူနာတန်ဖိုး',
      schemaRows: [
        { col: 'ID', desc: 'စာရင်းအမှတ် (Primary Key)', example: 'UC-2026-001' },
        { col: 'Inspection Date', desc: 'စစ်ဆေးတွေ့ရှိရက် (YYYY-MM-DD)', example: '2026-12-01' },
        { col: 'Week', desc: 'စစ်ဆေးသည့်အပတ် (ISO Week)', example: '2026-W49' },
        { col: 'Week of Month', desc: 'လအတွင်း အပတ်စဉ် (1–5)', example: '1' },
        { col: 'Month-Year', desc: 'လ-နှစ် စာရင်းချုပ်', example: '2026-12' },
        {
          col: 'Area',
          desc: 'နေရာ: 1. WH A / 2. ATE / 3. UV / 4. PVC / 5. Other',
          example: '1. WH A',
        },
        { col: 'Risk Category', desc: 'အန္တရာယ်အမျိုးအစား', example: 'Machine Guarding' },
        { col: 'Unsafe Condition Detail', desc: 'ဘေးအန္တရာယ်အခြေအနေ အသေးစိတ်', example: 'လျှပ်စစ်ကြိုးများ လူသွားလမ်းပိတ်နေသည်...' },
        { col: 'Risk Level', desc: 'Low / Medium / High / Critical', example: 'High' },
        { col: 'Assignee', desc: 'ပြုပြင်ရန် တာဝန်ခံ', example: 'สมชาย วัฒนากูล' },
        { col: 'Due Date', desc: 'ပြီးစီးရမည့်ရက် (YYYY-MM-DD)', example: '2026-12-05' },
        { col: 'Closed Date', desc: 'အမှန်တကယ်ပြီးစီးရက်', example: '2026-12-04' },
        { col: 'Status', desc: 'Open / In Progress / Completed / Overdue', example: 'Completed' },
        { col: 'Corrective Action Detail', desc: 'ပြုပြင်ဆောင်ရွက်ချက် အသေးစိတ်', example: 'ကြိုးများကို အပေါ်တန်းတွင် စနစ်တကျတပ်ဆင်ပြီး...' },
        { col: 'Before Image URL', desc: 'ပြုပြင်မီပုံ URL (Drive / HTTPS)', example: 'https://drive.google.com/...' },
        { col: 'After Image URL', desc: 'ပြုပြင်ပြီးပုံ URL (Drive / HTTPS)', example: 'https://drive.google.com/...' },
      ],
    },
    statusLabels: {
      Open: 'စောင့်ဆိုင်းဆဲ (Open)',
      'In Progress': 'ဆောင်ရွက်နေဆဲ',
      Completed: 'ပြီးစီးပြီး',
      Overdue: 'ရက်ကျော်လွန်',
    },
    riskLabels: {
      Low: 'အနည်း (Low)',
      Medium: 'အလယ်အလတ် (Medium)',
      High: 'မြင့် (High)',
      Critical: 'အရေးကြီးဆုံး (Critical)',
    },
    categoryLabels: {
      'Housekeeping & Walkway': 'သန့်ရှင်းသပ်ရပ်မှုနှင့် လူသွားလမ်း',
      'Machine Guarding': 'စက်ပစ္စည်း အကာအကွယ်',
      'Chemical & Hazardous Material': 'ဓာတုပစ္စည်းနှင့် အန္တရာယ်ရှိပစ္စည်း',
      'Electrical Safety': 'လျှပ်စစ်အန္တရာယ် ကင်းရှင်းရေး',
      'Fire & Emergency': 'မီးဘေးနှင့် အရေးပေါ်အခြေအနေ',
      'Ergonomics & PPE': 'ကိုယ်နေဟန်ထားနှင့် PPE',
      Other: 'အခြား',
    },
    toasts: {
      syncSuccess: (n) => `ဒေတာချိတ်ဆက်မှု အောင်မြင်သည် (${n} ခု)`,
      savedRecord: (id) => `${id} ကို သိမ်းဆည်းပြီးပါပြီ`,
      createdRecord: (id) => `စာရင်းအသစ် ${id} ကို ထည့်သွင်းပြီးပါပြီ`,
      deletedRecord: (id) => `${id} ကို ဖျက်ပြီးပါပြီ`,
      switchedLocal: 'Local Workspace သို့ ပြောင်းလဲပြီးပါပြီ',
      exportedCsv: 'CSV ဖိုင် ဒေါင်းလုဒ်လုပ်ပြီးပါပြီ',
      resetDemo: 'နမူနာဒေတာ ပြန်လည်သတ်မှတ်ပြီးပါပြီ',
      syncErrorBanner: (err) => `Google Sheets ချိတ်ဆက်၍မရပါ: ${err}`,
      checkSettings: 'ဆက်တင်စစ်ဆေးရန်',
      oauthSaved: 'OAuth နှင့် အဖွဲ့ဝင်ကုဒ် ဆက်တင်များကို သိမ်းဆည်းပြီးပါပြီ',
      loggedOut: 'စနစ်မှ အောင်မြင်စွာ ထွက်ပြီးပါပြီ',
    },
    printModal: {
      title: 'ဘေးကင်းရေး အစီရင်ခံစာ ပုံနှိပ်ရန် ရွေးချယ်မှု (A4 အလျားလိုက်)',
      subtitle: 'ပုံနှိပ်ရန် သို့မဟုတ် PDF အဖြစ်သိမ်းရန် အချိန်ကာလ၊ အခြေအနေနှင့် နေရာကို ရွေးချယ်ပါ',
      timeModeLabel: '၁။ အချိန်ကာလ (Time Period)',
      timeAll: 'အားလုံး',
      timeWeekly: 'အပတ်စဉ် (အပတ် ၁–၅)',
      timeMonthly: 'လစဉ်',
      selectMonthLabel: 'လ/နှစ် ရွေးချယ်ရန်',
      selectWeekLabel: 'အပတ် ရွေးချယ်ရန်',
      statusScopeLabel: '၂။ ပြုပြင်မှုအခြေအနေ (Status)',
      statusAll: 'အားလုံး',
      statusUnresolved: 'မပြုပြင်ရသေးသော စာရင်းများသာ (Open / ဆောင်ရွက်ဆဲ / ရက်ကျော်)',
      statusCompleted: 'ပြီးစီးပြီးသော စာရင်းများသာ (Completed)',
      areaLabel: '၃။ စစ်ဆေးသည့်နေရာ (Area)',
      areaAll: 'နေရာအားလုံး (WH A, ATE, UV, PVC, Other)',
      previewCount: (n) => `ပုံနှိပ်ရန် ကိုက်ညီသောစာရင်း ${n} ခု တွေ့ရှိသည်`,
      noMatchWarning: 'ရွေးချယ်ထားသော အခြေအနေနှင့် ကိုက်ညီသောစာရင်း မရှိပါ',
      cancelBtn: 'မလုပ်တော့ပါ',
      confirmPrintBtn: 'ပုံနှိပ်ရန် / Export PDF',
    },
    printReport: {
      reportTitle: 'ဘေးကင်းမှုမရှိသော အခြေအနေနှင့် ပြုပြင်မှု အစီရင်ခံစာ (EHS Inspection Report)',
      reportSubtitle: 'SafeTrack EHS — Unsafe Condition & Corrective Action Tracking',
      generatedAtLabel: 'ပုံနှိပ်သည့်ရက်စွဲ:',
      printedByLabel: 'ပြုစုသူ:',
      criteriaPeriodLabel: 'ကာလ:',
      criteriaStatusLabel: 'အခြေအနေ:',
      criteriaAreaLabel: 'နေရာ:',
      summaryTotal: 'စုစုပေါင်းစာရင်း',
      summaryCompleted: 'ပြုပြင်ပြီးစီး',
      summaryPending: 'ကျန်ရှိ / ရက်ကျော်',
      summaryClosureRate: 'ပြီးစီးမှုနှုန်း',
      colIdDate: 'ID / စစ်ဆေးရက်',
      colAreaRisk: 'နေရာ / အန္တရာယ်အဆင့်',
      colConditionAction: 'အန္တရာယ်အခြေအနေနှင့် ပြုပြင်ဆောင်ရွက်ချက်',
      colOwnerStatus: 'တာဝန်ခံ / သတ်မှတ်ရက် / အခြေအနေ',
      colBeforeAfter: 'Before / After ဓာတ်ပုံများ',
      beforeTag: 'Before',
      afterTag: 'After',
      noPhoto: 'ဓာတ်ပုံမရှိ',
      sigInspector: 'စစ်ဆေးသူ (Inspector)',
      sigAreaOwner: 'နေရာတာဝန်ခံ (Area Owner)',
      sigApprover: 'အတည်ပြုသူ (EHS Manager)',
      sigDateLabel: 'ရက်စွဲ ......./......./.............',
      emptyRows: 'ရွေးချယ်ထားသော အခြေအနေအတွင်း စာရင်းမရှိပါ',
    },
    auth: {
      brandTitle: 'SafeTrack EHS',
      brandSubtitle: 'ဘေးကင်းလုံခြုံမှု မရှိသောအခြေအနေနှင့် ပြုပြင်မှု ခြေရာခံစနစ်',
      loginTitle: 'ဒက်ရှ်ဘုတ်သို့ ဝင်ရောက်ရန်',
      loginSubtitle: 'အဖွဲ့ဝင်လျှို့ဝှက်ကုဒ် (Passcode) သို့မဟုတ် Social OAuth 2.0 ဖြင့် ဝင်ရောက်နိုင်သည်',
      pinSectionTitle: 'အဖွဲ့ဝင်လျှို့ဝှက်ကုဒ်ဖြင့် ဝင်ရောက်ရန် (Passcode)',
      displayNameLabel: 'အသုံးပြုသူအမည် (အစီရင်ခံစာတွင် ဖော်ပြရန်)',
      displayNamePlaceholder: 'ဥပမာ - ကျော်မင်း (EHS Officer)',
      pinLabel: 'အဖွဲ့ဝင်ကုဒ် (PIN / Passcode)',
      pinPlaceholder: 'ကုဒ်ထည့်ပါ (မူလကုဒ် 1234)',
      pinHint: 'ချက်ချင်းအသုံးပြုရန် မူလကုဒ်: 1234 (သို့မဟုတ် Users sheet မှကုဒ်)',
      loginWithPinBtn: 'ဝင်ရောက်မည်',
      verifyingBtn: 'စစ်ဆေးနေသည်...',
      orDivider: 'သို့မဟုတ် Social OAuth 2.0 ဖြင့် ဝင်ရောက်ရန်',
      socialSectionTitle: 'Social Login (OAuth 2.0)',
      lineBtn: 'LINE ဖြင့် ဝင်ရောက်ရန်',
      wechatBtn: 'WeChat ဖြင့် ဝင်ရောက်ရန်',
      qqBtn: 'QQ ဖြင့် ဝင်ရောက်ရန်',
      invalidPinError: 'အဖွဲ့ဝင်ကုဒ် မှားယွင်းနေပါသည် (မူလကုဒ်: 1234)',
      missingOAuthTitle: (provider) => `${provider} အတွက် Client ID / App ID မသတ်မှတ်ရသေးပါ`,
      missingOAuthDesc: (provider) =>
        `အောက်တွင် ${provider} App ID ကို ဖြည့်သွင်းပါ သို့မဟုတ် App ID စောင့်ဆိုင်းနေစဉ် အဖွဲ့ဝင်ကုဒ် (1234) ဖြင့် ဝင်ရောက်ပါ။`,
      configureOAuthToggle: 'OAuth Client ID / App ID ပြင်ဆင်ရန်',
      closeOAuthConfig: 'OAuth ဆက်တင်ပိတ်ရန်',
      saveOAuthBtn: 'OAuth ဆက်တင်သိမ်းရန်',
      oauthSavedHint: 'သိမ်းဆည်းပြီးပါပြီ။ ယခု ဝင်ရောက်နိုင်ပါပြီ',
      footerNote: 'သင်၏ဝင်ရောက်မှုကို ဤ Browser တွင် လုံခြုံစွာမှတ်သားထားပါမည်',
      providerPasscode: 'Passcode',
      providerLine: 'LINE',
      providerWechat: 'WeChat',
      providerQq: 'QQ',
    },
    oauthSettings: {
      sectionTitle: 'ဝင်ရောက်မှုနှင့် Social Login (OAuth 2.0) ဆက်တင်',
      sectionSubtitle:
        'LINE, WeChat, QQ အတွက် Client ID / App ID နှင့် အဖွဲ့ဝင်အရန်ကုဒ်ကို သတ်မှတ်ပါ',
      lineClientIdLabel: 'LINE Login Channel ID (Client ID)',
      wechatAppIdLabel: 'WeChat Open Platform App ID',
      qqAppIdLabel: 'QQ Connect App ID',
      redirectUriLabel: 'OAuth 2.0 Redirect / Callback URL',
      copyRedirectBtn: 'URL ကူးယူရန်',
      copiedRedirectBtn: 'ကူးယူပြီး',
      fallbackPinLabel: 'အဖွဲ့ဝင် အရန်ကုဒ် (Fallback Passcode)',
      fallbackPinHint: 'မူလကုဒ်မှာ 1234 ဖြစ်ပြီး Google Sheets တွင် "Users" Tab ဖန်တီး၍လည်း စစ်ဆေးနိုင်သည်',
      saveBtn: 'Login / OAuth ဆက်တင်သိမ်းရန်',
      savedMsg: 'သိမ်းဆည်းပြီးပါပြီ',
      usersSheetHint: 'Google Sheets ရှိ Users Tab ကို ဦးစွာစစ်ဆေးပြီး မရှိပါက ဤအရန်ကုဒ်ကို အသုံးပြုပါမည်။',
    },
  },
};
