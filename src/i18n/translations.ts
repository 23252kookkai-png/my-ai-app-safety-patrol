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
    weekly: string;
    records: string;
    gallery: string;
    pending: string;
    policy: string;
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
      weekly: string;
      records: string;
      gallery: string;
      pending: string;
      policy: string;
      setup: string;
    };
    syncSheet: string;
    connectSheets: string;
    exportCsv: string;
    printReport: string;
    newFinding: string;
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
  areaRanking: {
    title: string;
    subtitle: string;
    colRank: string;
    colArea: string;
    colTotal: string;
    colCompletedPending: string;
    colProgress: string;
    colGrade: string;
    completedShort: string;
    pendingShort: string;
    overdueShort: (n: number) => string;
    noFindings: string;
    legendTitle: string;
    grades: {
      A: string;
      B: string;
      C: string;
      D: string;
      'N/A': string;
    };
    gradeCriteria: {
      A: string;
      B: string;
      C: string;
      D: string;
    };
  };
  pendingByArea: {
    title: string;
    subtitle: string;
    allAreasBtn: (n: number) => string;
    printBtn: string;
    totalPendingLabel: (n: number) => string;
    overdueCountLabel: (n: number) => string;
    overdueBadge: string;
    noBeforePhoto: string;
    clickToZoom: string;
    labelInspectDate: string;
    labelDueDate: string;
    labelAssignee: string;
    labelCategory: string;
    labelActionPlan: string;
    quickUpdateBtn: string;
    emptyTitle: string;
    emptyDesc: string;
    printReportTitle: string;
    printAreaHeader: (area: string) => string;
    printSignOffLine: string;
    printGeneratedAt: string;
  };
  sla: {
    helpTooltip: string;
    helpPopoverTitle: string;
    viewFullPolicy: string;
    autoDueHint: (days: number) => string;
    manualDueHint: string;
    criticalBannerTitle: string;
    criticalBannerDesc: string;
    escalationTier1: (days: number) => string;
    escalationTier2: (days: number) => string;
    escalationOverdueGeneric: string;
    closeGuardTitle: string;
    closeGuardMessage: string;
    closeGuardEvidenceCheck: string;
    closeGuardVerifyCheckbox: string;
  };
  policy: {
    docBadge: string;
    title: string;
    subtitle: string;
    printPolicyBtn: string;
    sec1Title: string;
    sec1Items: string[];
    sec2Title: string;
    sec2ColRisk: string;
    sec2ColSla: string;
    sec2ColAction: string;
    sec2Rows: {
      level: 'Critical' | 'High' | 'Medium' | 'Low';
      levelLabel: string;
      slaText: string;
      actionText: string;
    }[];
    sec2Note: string;
    sec3Title: string;
    sec3Steps: {
      step: string;
      title: string;
      desc: string;
    }[];
    sec3ClosureRule: string;
    sec4Title: string;
    sec4Desc: string;
    footerSignLabel: string;
  };
  weeklyView: {
    title: string;
    subtitle: string;
    monthLabel: string;
    weekLabel: string;
    comparingLabel: string;
    previousWeekBadge: string;
    currentWeekBadge: string;
    printBtn: string;
    kpiNewTitle: string;
    kpiNewSub: string;
    kpiCompletedTitle: string;
    kpiCompletedSub: string;
    kpiUnresolvedTitle: string;
    kpiUnresolvedSub: string;
    kpiOverdueTitle: string;
    kpiOverdueSub: string;
    vsPrevWeek: (prev: number) => string;
    chartTitle: string;
    chartSubtitle: string;
    legendPrevWeek: string;
    legendCurrentWeek: string;
    secATitle: (n: number) => string;
    secASubtitle: string;
    secAEmpty: string;
    secBTitle: (n: number) => string;
    secBSubtitle: string;
    secBEmpty: string;
    colPhoto: string;
    noPhoto: string;
    printReportTitle: string;
    printGeneratedAt: string;
    printMeetingSignOff: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  th: {
    nav: {
      overview: 'แดชบอร์ดภาพรวม',
      weekly: 'สรุปประจำสัปดาห์',
      records: 'รายการตรวจและแก้ไข',
      gallery: 'เทียบภาพ Before / After',
      pending: 'สรุปจุดค้างแก้ไขแยกแผนก',
      policy: 'ข้อปฏิบัติ & กำหนดแก้ไข',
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
        weekly: 'สรุปประจำสัปดาห์ (Weekly Comparison)',
        records: 'ตารางรายการตรวจสอบและติดตามการแก้ไข',
        gallery: 'เปรียบเทียบภาพก่อนและหลังแก้ไข (Before / After)',
        pending: 'สรุปจุดค้างแก้ไขแยกแผนก (Pending by Area)',
        policy: 'ข้อปฏิบัติและกำหนดระยะเวลาแก้ไข (Safety Policy)',
        setup: 'ตั้งค่าฐานข้อมูล Google Sheets',
      },
      syncSheet: 'ซิงค์ Sheet',
      connectSheets: 'เชื่อมต่อ Google Sheets',
      exportCsv: 'Export CSV',
      printReport: 'พิมพ์รายงาน (Print)',
      newFinding: 'แจ้งสภาพไม่ปลอดภัย',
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
    areaRanking: {
      title: 'ตารางจัดอันดับและประเมินเกรดผลการดำเนินงานแยกตามแผนก/พื้นที่ (Area Ranking & Grading)',
      subtitle:
        'เรียงจากแผนกที่พบปัญหามากที่สุดไปน้อยที่สุด (หากเท่ากันเรียงตาม % ปิดงานน้อยไปมาก) — คลิกแถวเพื่อกรองพื้นที่',
      colRank: 'อันดับ',
      colArea: 'แผนก / พื้นที่',
      colTotal: 'พบทั้งหมด',
      colCompletedPending: 'แก้ไขเสร็จ / ค้างดำเนินการ',
      colProgress: 'สัดส่วนการแก้ไข & อัตราปิดงาน',
      colGrade: 'เกรดประเมิน',
      completedShort: 'เสร็จแล้ว',
      pendingShort: 'ค้างแก้ไข',
      overdueShort: (n) => `เกินกำหนด ${n}`,
      noFindings: 'ไม่มีรายการพบปัญหา',
      legendTitle: 'เกณฑ์การตัดเกรด:',
      grades: {
        A: 'เกรด A · ดีเยี่ยม',
        B: 'เกรด B · ดี',
        C: 'เกรด C · ปานกลาง / ควรติดตาม',
        D: 'เกรด D · ต้องเร่งแก้ไขด่วน',
        'N/A': '-',
      },
      gradeCriteria: {
        A: 'A: 90–100%',
        B: 'B: 75–89%',
        C: 'C: 50–74%',
        D: 'D: <50%',
      },
    },
    pendingByArea: {
      title: 'สรุปจุดค้างแก้ไขแยกตามแผนก / พื้นที่ (Pending by Area)',
      subtitle:
        'แสดงเฉพาะรายการที่ยังไม่เสร็จสิ้น (Open / กำลังแก้ไข / เกินกำหนด) เรียงแผนกที่ค้างมากที่สุดไว้ด้านบนสุด',
      allAreasBtn: (n) => `ทุกแผนก (${n})`,
      printBtn: 'พิมพ์ใบติดตามงาน (Print)',
      totalPendingLabel: (n) => `ค้างแก้ไข ${n} รายการ`,
      overdueCountLabel: (n) => `เกินกำหนด ${n} รายการ`,
      overdueBadge: 'เกินกำหนด (Overdue)',
      noBeforePhoto: 'ไม่มีรูปภาพประกอบ',
      clickToZoom: 'คลิกเพื่อขยายดูรูปเต็มจอ',
      labelInspectDate: 'ตรวจพบ:',
      labelDueDate: 'กำหนดเสร็จ:',
      labelAssignee: 'ผู้รับผิดชอบ:',
      labelCategory: 'หมวดหมู่:',
      labelActionPlan: 'แนวทางแก้ไข:',
      quickUpdateBtn: 'อัปเดตการแก้ไข / อัปโหลดรูป After',
      emptyTitle: 'ไม่มีรายการค้างแก้ไขในช่วงตัวกรองที่เลือก',
      emptyDesc:
        'รายการทั้งหมดในแผนกและช่วงเวลาที่เลือกได้รับการแก้ไขเสร็จสิ้นเรียบร้อยแล้ว',
      printReportTitle: 'ใบติดตามงานจุดค้างแก้ไขแยกตามแผนก (Pending Action Follow-up Sheet)',
      printAreaHeader: (area) => `แผนก / พื้นที่: ${area}`,
      printSignOffLine: 'ผลการแก้ไข: [ ] เสร็จสิ้น  วันที่แก้: ....../....../......  ลงชื่อ: ..............................',
      printGeneratedAt: 'พิมพ์เมื่อ:',
    },
    sla: {
      helpTooltip: 'ดูเกณฑ์ระยะเวลาแก้ไข (SLA)',
      helpPopoverTitle: 'เกณฑ์ระดับความเสี่ยงและกำหนดเวลาแก้ไข (SLA)',
      viewFullPolicy: 'เปิดหน้าข้อปฏิบัติฉบับเต็ม',
      autoDueHint: (days) =>
        days === 0
          ? 'คำนวณตาม SLA: วันเดียวกัน (+0 วัน)'
          : `คำนวณตาม SLA: +${days} วันปฏิทิน (แก้ได้กรณีขอขยายเวลา)`,
      manualDueHint: 'กำหนดวันเอง (แก้ไขจากค่า SLA มาตรฐาน)',
      criticalBannerTitle: 'ต้องควบคุมอันตราย/หยุดงานทันที',
      criticalBannerDesc:
        'กรณีระดับวิกฤต (Critical): ต้องหยุดกิจกรรมหรือควบคุมอันตรายทันที และจัดมาตรการควบคุมชั่วคราวก่อนกลับมาปฏิบัติงาน',
      escalationTier1: (days) =>
        `เกินกำหนด ${days} วัน (เข้าเกณฑ์แจ้งเตือนครั้งที่ 1)`,
      escalationTier2: (days) =>
        `เกินกำหนด ${days} วัน (เข้าเกณฑ์แจ้งเตือนครั้งที่ 2 - รายงานผู้บริหาร)`,
      escalationOverdueGeneric: 'เกินกำหนด SLA (กรุณาติดตามเร่งด่วน)',
      closeGuardTitle: 'ตรวจสอบหลักฐานก่อนปิดรายการ',
      closeGuardMessage:
        'กรุณาแนบหลักฐานการแก้ไข (รูป After / เลขที่ใบสั่งซ่อม) และให้ จป. ยืนยันก่อนปิดรายการ',
      closeGuardEvidenceCheck: 'แนบรูปภาพ After หรือระบุเลขที่ใบสั่งซ่อม/รายละเอียดการแก้ไขแล้ว',
      closeGuardVerifyCheckbox: 'ยืนยันว่า จป. ได้ตรวจสอบหลักฐานและอนุมัติปิดรายการแล้ว',
    },
    policy: {
      docBadge: 'ประกาศระเบียบความปลอดภัยในการทำงาน (EHS Safety Policy & SLA)',
      title: 'ข้อปฏิบัติและกำหนดระยะเวลาการแก้ไขข้อบกพร่องด้านความปลอดภัย',
      subtitle:
        'แนวทางมาตรฐานสำหรับการตรวจสอบสภาพความไม่ปลอดภัย การกำหนดระยะเวลาแก้ไข (SLA) มาตรการติดตามผล และการส่งมอบหลักฐานปิดงาน',
      printPolicyBtn: 'พิมพ์เอกสารประกาศ (Print)',
      sec1Title: '1. หน้าที่และความร่วมมือ',
      sec1Items: [
        'หัวหน้าแผนกและผู้รับผิดชอบพื้นที่ต้องเตรียมความพร้อมด้านความปลอดภัยของพื้นที่ เครื่องจักร และอุปกรณ์ก่อนการตรวจประเมิน',
        'ให้ความร่วมมือและอำนวยความสะดวกแก่เจ้าหน้าที่ความปลอดภัยในการทำงาน (จป.) ระหว่างการลงพื้นที่ตรวจสอบและติดตามผล',
        'ดำเนินการแก้ไขข้อบกพร่องตามกำหนดเวลา พร้อมส่งมอบหลักฐานการแก้ไขเพื่อยืนยันการปิดงานอย่างครบถ้วน',
      ],
      sec2Title: '2. ตารางระยะเวลาการแก้ไขข้อบกพร่อง (SLA)',
      sec2ColRisk: 'ระดับความเสี่ยง (Risk Level)',
      sec2ColSla: 'กำหนดระยะเวลาแก้ไข (SLA)',
      sec2ColAction: 'แนวทางปฏิบัติและการควบคุมอันตราย',
      sec2Rows: [
        {
          level: 'Critical',
          levelLabel: 'ระดับวิกฤต (Critical)',
          slaText: 'ทันที / วันเดียวกัน (+0 วัน)',
          actionText:
            'ต้องควบคุมอันตราย/หยุดกิจกรรมหรือเครื่องจักรทันที และจัดมาตรการควบคุมชั่วคราวที่ปลอดภัยก่อนกลับมาทำงาน',
        },
        {
          level: 'High',
          levelLabel: 'ระดับสูง (High)',
          slaText: 'ภายใน 3 วันปฏิทิน',
          actionText:
            'ควบคุมความเสี่ยงหน้างานทันที และดำเนินการแก้ไขเชิงวิศวกรรมหรือมาตรการป้องกันให้แล้วเสร็จภายใน 3 วันปฏิทิน',
        },
        {
          level: 'Medium',
          levelLabel: 'ระดับปานกลาง (Medium)',
          slaText: 'ภายใน 7 วันปฏิทิน',
          actionText:
            'วางแผนและดำเนินการปรับปรุงแก้ไขให้แล้วเสร็จภายใน 7 วันปฏิทิน พร้อมรายงานความคืบหน้าให้ จป. ทราบ',
        },
        {
          level: 'Low',
          levelLabel: 'ระดับต่ำ (Low)',
          slaText: 'ภายใน 15 วันปฏิทิน',
          actionText:
            'ดำเนินการแก้ไขปรับปรุงให้แล้วเสร็จตามมาตรฐานความปลอดภัยภายใน 15 วันปฏิทิน',
        },
      ],
      sec2Note:
        'หมายเหตุ: จป. และหัวหน้าแผนกร่วมกันพิจารณาระดับความเสี่ยง หากไม่สามารถแก้ไขทันกำหนดต้องยื่นขอขยายเวลาก่อนครบกำหนด (ห้ามใช้การขอขยายเวลากับอันตรายร้ายแรงที่ยังไม่มีมาตรการควบคุม)',
      sec3Title: '3. มาตรการติดตามผลและบทลงโทษ',
      sec3Steps: [
        {
          step: 'ขั้นตอนที่ 1',
          title: 'แจ้งเตือนครั้งที่ 1 (เกินกำหนด 1–3 วัน)',
          desc: 'ออกหนังสือแจ้งเตือนเป็นลายลักษณ์อักษร และรายงานตรงต่อหัวหน้าแผนกเพื่อเร่งรัดการแก้ไข',
        },
        {
          step: 'ขั้นตอนที่ 2',
          title: 'แจ้งเตือนครั้งที่ 2 (เกินกำหนดตั้งแต่ 4 วันขึ้นไป)',
          desc: 'ยกระดับการติดตามและรายงานต่อผู้จัดการโรงงาน / คณะผู้บริหารเพื่อพิจารณาสั่งการแก้ไขเร่งด่วน',
        },
        {
          step: 'กรณีละเลยซ้ำ',
          title: 'การดำเนินการทางวินัย',
          desc: 'หากเพิกเฉยหรือละเลยซ้ำซาก บริษัทจะพิจารณาดำเนินการทางวินัยตามระเบียบข้อบังคับของบริษัทและกฎหมายแรงงาน',
        },
        {
          step: 'กรณีเสี่ยงร้ายแรง',
          title: 'สั่งหยุดงาน / หยุดเครื่องจักรทันที',
          desc: 'บริษัทมีอำนาจสั่งหยุดการปฏิบัติงานหรือหยุดเดินเครื่องจักรทันทีจนกว่าจะมีการควบคุมอันตรายอย่างปลอดภัย',
        },
      ],
      sec3ClosureRule:
        'เงื่อนไขการปิดรายการ: ผู้รับผิดชอบต้องส่งภาพถ่ายเปรียบเทียบ Before / After หรือเลขที่ใบสั่งซ่อมให้ จป. ตรวจสอบและยืนยันก่อน จึงจะถือว่าปิดรายการเสร็จสิ้นสมบูรณ์',
      sec4Title: '4. การรายงานผล',
      sec4Desc:
        'หัวหน้าแผนกต้องติดตามความคืบหน้าและรายงานสถานะการดำเนินการแก้ไขต่อ จป. อย่างต่อเนื่องจนกว่าจะปิดรายการครบถ้วนทุกรายการ',
      footerSignLabel: 'ฝ่ายความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงาน (EHS) · Banfert New Material (Thailand) Co.,Ltd.',
    },
    weeklyView: {
      title: 'สรุปประจำสัปดาห์ (Weekly Comparison)',
      subtitle:
        'เปรียบเทียบผลการตรวจสอบและการแก้ไขรายสัปดาห์เทียบกับสัปดาห์ก่อนหน้าอัตโนมัติ สำหรับใช้ประชุม Safety ประจำสัปดาห์',
      monthLabel: 'เดือน / ปี',
      weekLabel: 'สัปดาห์ที่',
      comparingLabel: 'ช่วงเวลาที่เปรียบเทียบ:',
      previousWeekBadge: 'สัปดาห์ก่อนหน้า',
      currentWeekBadge: 'สัปดาห์ที่เลือก',
      printBtn: 'พิมพ์สรุปประชุมรายสัปดาห์',
      kpiNewTitle: 'ข้อบกพร่องที่พบใหม่',
      kpiNewSub: 'พบในสัปดาห์ที่เลือก (ลดลง = ดีขึ้น)',
      kpiCompletedTitle: 'แก้ไขเสร็จสิ้นในสัปดาห์นี้',
      kpiCompletedSub: 'ปิดงานในสัปดาห์ที่เลือก (เพิ่มขึ้น = ดีขึ้น)',
      kpiUnresolvedTitle: 'ยอดคงค้างสะสมทั้งหมด',
      kpiUnresolvedSub: 'Open / กำลังแก้ไข / เกินกำหนด จนถึงปัจจุบัน',
      kpiOverdueTitle: 'รายการที่เกินกำหนด (Overdue)',
      kpiOverdueSub: 'เลยกำหนดแก้ไขตามเกณฑ์ SLA',
      vsPrevWeek: (prev) => `สัปดาห์ก่อน: ${prev} รายการ`,
      chartTitle: 'เปรียบเทียบจำนวนข้อบกพร่องรายแผนก (สัปดาห์นี้ vs สัปดาห์ก่อน)',
      chartSubtitle: 'แยกตามพื้นที่ WHA, ATE, UV, PVC, Other เพื่อดูแนวโน้มแต่ละแผนก',
      legendPrevWeek: 'สัปดาห์ก่อน (Previous Week)',
      legendCurrentWeek: 'สัปดาห์นี้ (Selected Week)',
      secATitle: (n) => `ส่วนที่ A: ประเด็นที่ตรวจพบใหม่ในสัปดาห์นี้ (${n} รายการ)`,
      secASubtitle: 'รายการทั้งหมดที่ตรวจพบในสัปดาห์ที่เลือก พร้อมรูปภาพย่อ Before',
      secAEmpty: 'ไม่พบข้อบกพร่องใหม่ในสัปดาห์ที่เลือก',
      secBTitle: (n) => `ส่วนที่ B: ประเด็นค้างแก้ไขทั้งหมดที่ต้องติดตาม (${n} รายการ)`,
      secBSubtitle:
        'เรียงจากรายการเกินกำหนด (Overdue) และระดับวิกฤต/สูง ไว้ด้านบนสุด พร้อมป้ายแจ้งเตือน SLA',
      secBEmpty: 'ไม่มีรายการค้างแก้ไขคงเหลือในระบบ',
      colPhoto: 'ภาพ Before',
      noPhoto: 'ไม่มีภาพ',
      printReportTitle: 'รายงานสรุปประชุมความปลอดภัยประจำสัปดาห์ (Weekly Safety Briefing)',
      printGeneratedAt: 'วันที่พิมพ์:',
      printMeetingSignOff: 'ผู้บันทึกการประชุม / จป. ........................................   ประธานในที่ประชุม ........................................',
    },
  },

  ch: {
    nav: {
      overview: '安全总览仪表板',
      weekly: '每周对比汇总',
      records: '隐患与整改台账',
      gallery: '整改前后对比图库',
      pending: '各部门待整改汇总',
      policy: '安全规范与整改时限',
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
        weekly: '每周安全对比汇总 (Weekly Comparison)',
        records: '安全隐患检查与整改台账',
        gallery: '整改前后照片对比 (Before / After)',
        pending: '各部门未关闭隐患汇总 (Pending by Area)',
        policy: '公司安全管理规范与整改时限 (Safety Policy)',
        setup: 'Google Sheets 数据库连接设置',
      },
      syncSheet: '同步表格',
      connectSheets: '连接 Google Sheets',
      exportCsv: '导出 CSV',
      printReport: '打印报告 (Print)',
      newFinding: '上报安全隐患',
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
    areaRanking: {
      title: '各区域安全整改绩效排名与评级 (Area Ranking & Grading)',
      subtitle:
        '按发现隐患总数从高到低排序，总数相同时按关闭率从低到高排序 — 点击行可快速筛选该区域',
      colRank: '排名',
      colArea: '部门 / 区域',
      colTotal: '发现总数',
      colCompletedPending: '已完成 / 未完成',
      colProgress: '整改进度对比与关闭率',
      colGrade: '绩效评级',
      completedShort: '已完成',
      pendingShort: '未完成',
      overdueShort: (n) => `逾期 ${n}`,
      noFindings: '暂无隐患记录',
      legendTitle: '评级标准:',
      grades: {
        A: 'A 级 · 优秀',
        B: 'B 级 · 良好',
        C: 'C 级 · 一般 / 需跟进',
        D: 'D 级 · 需加紧整改',
        'N/A': '-',
      },
      gradeCriteria: {
        A: 'A: 90–100%',
        B: 'B: 75–89%',
        C: 'C: 50–74%',
        D: 'D: <50%',
      },
    },
    pendingByArea: {
      title: '各部门待整改隐患汇总 (Pending by Area)',
      subtitle:
        '仅展示尚未关闭的隐患项目（待处理 / 整改中 / 已逾期），按未整改数量从多到少排列各部门',
      allAreasBtn: (n) => `全部部门 (${n})`,
      printBtn: '打印整改跟进单 (Print)',
      totalPendingLabel: (n) => `待整改 ${n} 项`,
      overdueCountLabel: (n) => `已逾期 ${n} 项`,
      overdueBadge: '已逾期 (Overdue)',
      noBeforePhoto: '暂无现场照片',
      clickToZoom: '点击查看大图',
      labelInspectDate: '检查日期:',
      labelDueDate: '计划完成:',
      labelAssignee: '负责人:',
      labelCategory: '风险类别:',
      labelActionPlan: '整改方案:',
      quickUpdateBtn: '更新整改 / 上传 After 照片',
      emptyTitle: '当前筛选条件下暂无待整改项目',
      emptyDesc: '所选部门与时间范围内的安全隐患均已完成整改关闭。',
      printReportTitle: '各部门未关闭安全隐患整改跟进单 (Pending Action Follow-up Sheet)',
      printAreaHeader: (area) => `部门 / 区域: ${area}`,
      printSignOffLine: '整改结果: [ ] 已完成  完成日期: ....../....../......  签字: ..............................',
      printGeneratedAt: '打印时间:',
    },
    sla: {
      helpTooltip: '查看整改时限标准 (SLA)',
      helpPopoverTitle: '风险等级判定与整改时限标准 (SLA)',
      viewFullPolicy: '查看完整安全规范',
      autoDueHint: (days) =>
        days === 0
          ? '按 SLA 自动计算：当天处理 (+0 天)'
          : `按 SLA 自动计算：+${days} 个日历日（如有延期批准可手动修改）`,
      manualDueHint: '已手动调整截止日期（延期修改）',
      criticalBannerTitle: '必须立即控制危险 / 停止作业',
      criticalBannerDesc:
        '极高风险 (Critical)：必须立即停止相关作业或控制危险源，并在恢复作业前落实临时安全控制措施。',
      escalationTier1: (days) =>
        `已逾期 ${days} 天（触发第 1 次预警通知）`,
      escalationTier2: (days) =>
        `已逾期 ${days} 天（触发第 2 次预警 - 上报管理层）`,
      escalationOverdueGeneric: '已超过 SLA 期限（请立即跟进）',
      closeGuardTitle: '关闭前请核对整改证据',
      closeGuardMessage:
        '请上传整改证据（After 照片 / 维修工单号）并由安全员 (EHS) 确认后再关闭项目',
      closeGuardEvidenceCheck: '已上传 After 照片或填写维修工单号/整改措施说明',
      closeGuardVerifyCheckbox: '确认安全员 (EHS) 已现场核验整改结果并同意关闭',
    },
    policy: {
      docBadge: '公司安全管理制度公告 (EHS Safety Policy & SLA)',
      title: '安全隐患整改管理规范与时限标准',
      subtitle:
        '明确检查配合职责、各风险等级整改时限 (SLA)、逾期追责机制及整改关闭验收要求',
      printPolicyBtn: '打印制度公告 (Print)',
      sec1Title: '1. 职责与配合要求',
      sec1Items: [
        '各部门主管及区域负责人须在检查前做好现场安全整理、设备设施点检等准备工作。',
        '积极配合安全员 (EHS) 开展现场安全巡检、隐患确认与整改复查工作。',
        '在规定时限内完成隐患整改，并按要求提交整改前后证明材料以完成闭环销项。',
      ],
      sec2Title: '2. 隐患整改时限标准 (SLA)',
      sec2ColRisk: '风险等级 (Risk Level)',
      sec2ColSla: '整改完成时限 (SLA)',
      sec2ColAction: '处置要求与控制措施',
      sec2Rows: [
        {
          level: 'Critical',
          levelLabel: '极高风险 (Critical)',
          slaText: '立即 / 当天 (+0 天)',
          actionText:
            '必须立即控制危险源或停止作业，并在恢复作业前制定和落实有效的临时控制措施。',
        },
        {
          level: 'High',
          levelLabel: '高风险 (High)',
          slaText: '3 个日历日内',
          actionText:
            '立即采取现场临时控制措施，并在 3 个日历日内彻底完成隐患整改。',
        },
        {
          level: 'Medium',
          levelLabel: '中风险 (Medium)',
          slaText: '7 个日历日内',
          actionText:
            '制定整改计划并在 7 个日历日内完成整改，及时向安全员反馈整改进展。',
        },
        {
          level: 'Low',
          levelLabel: '低风险 (Low)',
          slaText: '15 个日历日内',
          actionText:
            '按规范要求在 15 个日历日内完成整改闭环，消除潜在安全隐患。',
        },
      ],
      sec2Note:
        '备注：安全员 (EHS) 与部门主管共同评估确定风险等级；若因特殊原因无法按期完成，须在到期前申请延期（未采取有效控制措施的重大/极高风险隐患严禁申请延期）。',
      sec3Title: '3. 追踪机制与问责处罚措施',
      sec3Steps: [
        {
          step: '第 1 步',
          title: '第 1 次书面预警（逾期 1–3 天）',
          desc: '发出书面整改预警通知，并抄报所属部门主管督促落实整改。',
        },
        {
          step: '第 2 步',
          title: '第 2 次升级通报（逾期 4 天及以上）',
          desc: '上报工厂厂长 / 公司管理层，责令限期紧急整改并追踪问责。',
        },
        {
          step: '屡教不改',
          title: '纪律处分措施',
          desc: '对多次拖延或拒不整改者，将依据公司规章制度及相关劳动法规给予纪律处分。',
        },
        {
          step: '重大危险',
          title: '立即停工 / 停机指令',
          desc: '如发现重大或紧急安全风险，公司有权立即下达停工或停机指令直至隐患消除。',
        },
      ],
      sec3ClosureRule:
        '关闭销项规定：必须提交 Before / After 对比照片或维修工单记录，并经安全员 (EHS) 核验确认后方可正式关闭。',
      sec4Title: '4. 结果汇报要求',
      sec4Desc:
        '部门主管须持续跟踪并向安全员 (EHS) 汇报整改进度，直至所有在账隐患项目全部整改关闭。',
      footerSignLabel: 'EHS 安全环保部 · 邦弗特新材料（泰国）有限公司 Banfert New Material (Thailand) Co.,Ltd.',
    },
    weeklyView: {
      title: '每周安全对比汇总 (Weekly Comparison)',
      subtitle:
        '自动与上一周安全巡检及整改数据进行对比，适用于每周安全例会汇报与跟进',
      monthLabel: '月份 / 年份',
      weekLabel: '周次',
      comparingLabel: '对比周期:',
      previousWeekBadge: '上一周',
      currentWeekBadge: '当前所选周',
      printBtn: '打印每周例会汇报',
      kpiNewTitle: '本周新发现隐患',
      kpiNewSub: '所选周新发现数量（下降为佳）',
      kpiCompletedTitle: '本周完成整改数',
      kpiCompletedSub: '所选周内关闭整改数（上升为佳）',
      kpiUnresolvedTitle: '累计未关闭总数',
      kpiUnresolvedSub: '截至目前 Open / 整改中 / 已逾期合计',
      kpiOverdueTitle: '已逾期项目 (Overdue)',
      kpiOverdueSub: '超出 SLA 规定期限的项目',
      vsPrevWeek: (prev) => `上一周: ${prev} 项`,
      chartTitle: '各区域发现隐患数对比（本周 vs 上周）',
      chartSubtitle: '按 WHA、ATE、UV、PVC、Other 分部门统计对比',
      legendPrevWeek: '上一周 (Previous Week)',
      legendCurrentWeek: '本周 (Selected Week)',
      secATitle: (n) => `A 部分：本周新发现安全隐患 (${n} 项)`,
      secASubtitle: '所选周内发现的所有隐患明细及 Before 现场缩略图',
      secAEmpty: '所选周内未发现新的安全隐患',
      secBTitle: (n) => `B 部分：全部未关闭待跟踪隐患 (${n} 项)`,
      secBSubtitle:
        '按已逾期 (Overdue) 及极高/高风险优先置顶排列，附 SLA 预警等级标识',
      secBEmpty: '目前暂无未关闭的安全隐患项目',
      colPhoto: 'Before 照片',
      noPhoto: '无照片',
      printReportTitle: '每周安全例会对比汇报单 (Weekly Safety Briefing)',
      printGeneratedAt: '打印时间:',
      printMeetingSignOff: '会议记录人 / EHS ........................................   会议主持人 ........................................',
    },
  },

  mm: {
    nav: {
      overview: 'ခြုံငုံသုံးသပ်ချက်',
      weekly: 'အပတ်စဉ် နှိုင်းယှဉ်ချက်',
      records: 'စစ်ဆေးမှုနှင့် ပြုပြင်မှုစာရင်း',
      gallery: 'Before / After ဓာတ်ပုံနှိုင်းယှဉ်ချက်',
      pending: 'ဌာနအလိုက် မပြီးပြတ်သေးသည့်အချက်များ',
      policy: 'စည်းမျဉ်းနှင့် SLA သတ်မှတ်ချက်',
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
        weekly: 'အပတ်စဉ် နှိုင်းယှဉ်ချက် (Weekly Comparison)',
        records: 'စစ်ဆေးတွေ့ရှိချက်နှင့် ပြုပြင်ဆောင်ရွက်မှု ဇယား',
        gallery: 'ပြုပြင်မီနှင့် ပြုပြင်ပြီး ဓာတ်ပုံနှိုင်းယှဉ်ချက်',
        pending: 'ဌာနအလိုက် ပြုပြင်ရန်ကျန်ရှိမှု အနှစ်ချုပ် (Pending by Area)',
        policy: 'ကုမ္ပဏီ ဘေးကင်းရေး စည်းမျဉ်းနှင့် SLA သတ်မှတ်ချက်',
        setup: 'Google Sheets ဒေတာဘေ့စ် ချိတ်ဆက်မှုဆက်တင်',
      },
      syncSheet: 'Sheet ချိတ်ဆက်ရန်',
      connectSheets: 'Google Sheets ချိတ်ဆက်ရန်',
      exportCsv: 'CSV ထုတ်ယူရန်',
      printReport: 'အစီရင်ခံစာ ပုံနှိပ်ရန် (Print)',
      newFinding: 'အန္တရာယ်အခြေအနေ အသစ်တင်ရန်',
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
    areaRanking: {
      title: 'ဧရိယာ/ဌာနအလိုက် စွမ်းဆောင်ရည် အဆင့်သတ်မှတ်ချက်နှင့် အကဲဖြတ်ဇယား (Area Ranking & Grading)',
      subtitle:
        'တွေ့ရှိမှုအများဆုံးမှ အနည်းဆုံးသို့ စီထားပြီး တူညီပါက ပြီးစီးမှုနှုန်းအနည်းဆုံးကို ဦးစားပေးဖော်ပြသည်',
      colRank: 'အဆင့်',
      colArea: 'ဌာန / ဧရိယာ',
      colTotal: 'တွေ့ရှိမှုစုစုပေါင်း',
      colCompletedPending: 'ပြီးစီး / ကျန်ရှိ',
      colProgress: 'ပြီးစီးမှုအချိုးနှင့် ရာခိုင်နှုန်း',
      colGrade: 'အဆင့်သတ်မှတ်ချက်',
      completedShort: 'ပြီးစီး',
      pendingShort: 'ကျန်ရှိ',
      overdueShort: (n) => `ရက်ကျော် ${n}`,
      noFindings: 'တွေ့ရှိချက်မရှိပါ',
      legendTitle: 'အဆင့်သတ်မှတ်ချက်:',
      grades: {
        A: 'အဆင့် A · အထူးကောင်းမွန်',
        B: 'အဆင့် B · ကောင်းမွန်',
        C: 'အဆင့် C · အလယ်အလတ် / စောင့်ကြည့်ရန်',
        D: 'အဆင့် D · အမြန်ပြုပြင်ရန်',
        'N/A': '-',
      },
      gradeCriteria: {
        A: 'A: 90–100%',
        B: 'B: 75–89%',
        C: 'C: 50–74%',
        D: 'D: <50%',
      },
    },
    pendingByArea: {
      title: 'ဌာန/ဧရိယာအလိုက် ပြုပြင်ရန်ကျန်ရှိမှု အနှစ်ချုပ် (Pending by Area)',
      subtitle:
        'မပြီးပြတ်သေးသည့် အချက်များ (Open / ဆောင်ရွက်ဆဲ / ရက်ကျော်) ကိုသာ ပြသထားပြီး အများဆုံးကျန်ရှိသည့်ဌာနကို အပေါ်ဆုံးတွင် စီထားသည်',
      allAreasBtn: (n) => `ဌာနအားလုံး (${n})`,
      printBtn: 'လိုက်နာဆောင်ရွက်ရန် ပုံနှိပ်မည် (Print)',
      totalPendingLabel: (n) => `ကျန်ရှိ ${n} ခု`,
      overdueCountLabel: (n) => `ရက်ကျော် ${n} ခု`,
      overdueBadge: 'ရက်ကျော်လွန် (Overdue)',
      noBeforePhoto: 'ဓာတ်ပုံမရှိပါ',
      clickToZoom: 'ပုံကြီးချဲ့ကြည့်ရန် နှိပ်ပါ',
      labelInspectDate: 'စစ်ဆေးရက်:',
      labelDueDate: 'ပြီးစီးရမည့်ရက်:',
      labelAssignee: 'တာဝန်ခံ:',
      labelCategory: 'အမျိုးအစား:',
      labelActionPlan: 'ပြုပြင်မည့်နည်းလမ်း:',
      quickUpdateBtn: 'ပြုပြင်ချက် အပ်ဒိတ်လုပ်ရန် / After ပုံတင်ရန်',
      emptyTitle: 'ရွေးချယ်ထားသော စစ်ထုတ်မှုအတွင်း ပြုပြင်ရန်ကျန်ရှိမှု မရှိပါ',
      emptyDesc: 'ရွေးချယ်ထားသော ဌာနနှင့် ကာလအတွင်း အချက်အားလုံး ပြုပြင်ပြီးစီးပါပြီ။',
      printReportTitle: 'ဌာနအလိုက် ပြုပြင်ရန်ကျန်ရှိသည့် စာရင်း (Pending Action Follow-up Sheet)',
      printAreaHeader: (area) => `ဌာန / ဧရိယာ: ${area}`,
      printSignOffLine: 'ပြုပြင်ပြီးစီးမှု: [ ] ပြီးစီး  ရက်စွဲ: ....../....../......  လက်မှတ်: ..............................',
      printGeneratedAt: 'ပုံနှိပ်သည့်အချိန်:',
    },
    sla: {
      helpTooltip: 'ပြုပြင်ရမည့် SLA စံနှုန်းကြည့်ရန်',
      helpPopoverTitle: 'အန္တရာယ်အဆင့်နှင့် ပြုပြင်ရမည့်အချိန်ကာလ (SLA)',
      viewFullPolicy: 'စည်းမျဉ်းအပြည့်အစုံ ကြည့်ရန်',
      autoDueHint: (days) =>
        days === 0
          ? 'SLA အရ အလိုအလျောက်တွက်ချက်မှု: ယနေ့ချက်ချင်း (+0 ရက်)'
          : `SLA အရ အလိုအလျောက်တွက်ချက်မှု: +${days} ရက် (အချိန်တိုးမြှင့်ခွင့်ရှိပါက ပြင်နိုင်သည်)`,
      manualDueHint: 'သတ်မှတ်ရက်ကို ကိုယ်တိုင်ပြင်ဆင်ထားသည်',
      criticalBannerTitle: 'အန္တရာယ်ကို ချက်ချင်းထိန်းချုပ် / လုပ်ငန်းရပ်ဆိုင်းရမည်',
      criticalBannerDesc:
        'အရေးကြီးဆုံးအဆင့် (Critical): လုပ်ငန်း/စက်ကို ချက်ချင်းရပ်ဆိုင်းပြီး ယာယီဘေးကင်းရေးအစီအမံ ပြုလုပ်ပြီးမှသာ ပြန်လည်လုပ်ဆောင်ရမည်။',
      escalationTier1: (days) =>
        `${days} ရက်ကျော်လွန်နေသည် (ပထမအကြိမ် သတိပေးချက်အဆင့်)`,
      escalationTier2: (days) =>
        `${days} ရက်ကျော်လွန်နေသည် (ဒုတိယအကြိမ် သတိပေးချက် - စီမံခန့်ခွဲမှုသို့တင်ပြ)`,
      escalationOverdueGeneric: 'SLA သတ်မှတ်ရက် ကျော်လွန်နေသည်',
      closeGuardTitle: 'ပိတ်သိမ်းမီ အထောက်အထားစစ်ဆေးချက်',
      closeGuardMessage:
        'ပြုပြင်ပြီးစီးကြောင်း အထောက်အထား (After ဓာတ်ပုံ / ပြုပြင်မှုအမှာစာ) ထည့်သွင်းပြီး EHS အရာရှိ အတည်ပြုပြီးမှသာ ပိတ်သိမ်းပါ',
      closeGuardEvidenceCheck: 'After ဓာတ်ပုံ သို့မဟုတ် ပြုပြင်မှုအသေးစိတ်/အမှာစာ ထည့်သွင်းပြီးဖြစ်သည်',
      closeGuardVerifyCheckbox: 'EHS အရာရှိမှ စစ်ဆေးအတည်ပြုပြီးကြောင်း အတည်ပြုပါသည်',
    },
    policy: {
      docBadge: 'ကုမ္ပဏီ ဘေးကင်းရေး စည်းမျဉ်းကြေညာချက် (EHS Safety Policy & SLA)',
      title: 'လုပ်ငန်းခွင်ဘေးကင်းရေး စည်းမျဉ်းနှင့် ပြုပြင်ရမည့်အချိန်သတ်မှတ်ချက် (SLA)',
      subtitle:
        'စစ်ဆေးမှုပူးပေါင်းဆောင်ရွက်ခြင်း၊ အန္တရာယ်အဆင့်အလိုက် ပြုပြင်ချိန် SLA၊ နောက်ဆက်တွဲအရေးယူမှုနှင့် ပိတ်သိမ်းခြင်းစည်းကမ်းချက်များ',
      printPolicyBtn: 'ကြေညာချက် ပုံနှိပ်မည် (Print)',
      sec1Title: '၁။ တာဝန်ဝတ္တရားနှင့် ပူးပေါင်းဆောင်ရွက်မှု',
      sec1Items: [
        'ဌာနခေါင်းဆောင်နှင့် တာဝန်ခံများသည် စစ်ဆေးမှုမတိုင်မီ ဧရိယာနှင့် စက်ပစ္စည်းများကို ကြိုတင်ပြင်ဆင်ထားရမည်။',
        'EHS အရာရှိများနှင့် ပူးပေါင်းဆောင်ရွက်၍ စစ်ဆေးခြင်းနှင့် ပြုပြင်မှုစိစစ်ခြင်းများကို ကူညီဆောင်ရွက်ရမည်။',
        'ပြုပြင်ပြီးစီးကြောင်း အထောက်အထားများကို သတ်မှတ်ချိန်အတွင်း တင်ပြ၍ စာရင်းပိတ်သိမ်းရမည်။',
      ],
      sec2Title: '၂။ ချို့ယွင်းချက် ပြုပြင်ရမည့်အချိန်ကာလဇယား (SLA)',
      sec2ColRisk: 'အန္တရာယ်အဆင့် (Risk Level)',
      sec2ColSla: 'ပြုပြင်ရမည့်အချိန် (SLA)',
      sec2ColAction: 'လိုက်နာရမည့် လုပ်ဆောင်ချက်',
      sec2Rows: [
        {
          level: 'Critical',
          levelLabel: 'အရေးကြီးဆုံး (Critical)',
          slaText: 'ချက်ချင်း / တစ်နေ့တည်း (+0 ရက်)',
          actionText:
            'အန္တရာယ်ကို ချက်ချင်းထိန်းချုပ်/လုပ်ငန်းရပ်ဆိုင်းပြီး ယာယီဘေးကင်းရေးအစီအမံ ပြုလုပ်ပြီးမှ ပြန်လုပ်ရမည်။',
        },
        {
          level: 'High',
          levelLabel: 'မြင့် (High)',
          slaText: '၃ ရက်အတွင်း (Calendar Days)',
          actionText:
            'အန္တရာယ်ကို ချက်ချင်းထိန်းချုပ်၍ ၃ ရက်အတွင်း အပြီးသတ်ပြုပြင်ရမည်။',
        },
        {
          level: 'Medium',
          levelLabel: 'အလယ်အလတ် (Medium)',
          slaText: '၇ ရက်အတွင်း (Calendar Days)',
          actionText:
            'စီမံချက်ရေးဆွဲ၍ ၇ ရက်အတွင်း အပြီးသတ်ပြုပြင်ဆောင်ရွက်ရမည်။',
        },
        {
          level: 'Low',
          levelLabel: 'အနည်း (Low)',
          slaText: '၁၅ ရက်အတွင်း (Calendar Days)',
          actionText:
            'သတ်မှတ်စံချိန်စံညွှန်းအတိုင်း ၁၅ ရက်အတွင်း အပြီးသတ်ပြုပြင်ရမည်။',
        },
      ],
      sec2Note:
        'မှတ်ချက်: EHS နှင့် ဌာနခေါင်းဆောင်တို့ ပူးပေါင်း၍ အန္တရာယ်အဆင့်ကို သတ်မှတ်မည်။ အချိန်မမီပါက သတ်မှတ်ရက်မတိုင်မီ အချိန်တိုးမြှင့်ခွင့်တောင်းခံရမည် (မထိန်းချုပ်ရသေးသော အန္တရာယ်ကြီးများအတွက် ခွင့်မပြုပါ)။',
      sec3Title: '၃။ စောင့်ကြည့်အရေးယူမှုနှင့် စည်းကမ်းထိန်းသိမ်းရေး',
      sec3Steps: [
        {
          step: 'အဆင့် ၁',
          title: 'ပထမအကြိမ် သတိပေးချက် (၁–၃ ရက်ကျော်)',
          desc: 'စာဖြင့်ရေးသားသတိပေးပြီး ဌာနခေါင်းဆောင်ထံ တိုက်ရိုက်အစီရင်ခံမည်။',
        },
        {
          step: 'အဆင့် ၂',
          title: 'ဒုတိယအကြိမ် သတိပေးချက် (၄ ရက်နှင့်အထက်)',
          desc: 'စက်ရုံမန်နေဂျာ / အမှုဆောင်အရာရှိများထံ တင်ပြ၍ အရေးပေါ်ပြုပြင်စေမည်။',
        },
        {
          step: 'ထပ်မံပေါ့လျော့မှု',
          title: 'စည်းကမ်းပိုင်းဆိုင်ရာ အရေးယူမှု',
          desc: 'ထပ်ခါတလဲလဲ ပေါ့လျော့ပါက ကုမ္ပဏီစည်းမျဉ်းနှင့် အလုပ်သမားဥပဒေအရ အရေးယူမည်။',
        },
        {
          step: 'အန္တရာယ်ကြီးမားမှု',
          title: 'လုပ်ငန်း / စက် ချက်ချင်းရပ်ဆိုင်းမိန့်',
          desc: 'ပြင်းထန်သောအန္တရာယ်ရှိပါက ဘေးကင်းသည်အထိ လုပ်ငန်း/စက်ကို ချက်ချင်းရပ်ဆိုင်းမည်။',
        },
      ],
      sec3ClosureRule:
        'စာရင်းပိတ်သိမ်းခြင်းစည်းကမ်း: Before / After ဓာတ်ပုံ သို့မဟုတ် ပြုပြင်မှုအမှာစာကို EHS အရာရှိမှ စစ်ဆေးအတည်ပြုပြီးမှသာ စာရင်းပိတ်သိမ်းနိုင်မည်။',
      sec4Title: '၄။ ရလဒ်အစီရင်ခံခြင်း',
      sec4Desc:
        'ဌာနခေါင်းဆောင်သည် စာရင်းအားလုံး ပြီးစီးပိတ်သိမ်းသည်အထိ EHS အရာရှိထံ စဉ်ဆက်မပြတ် အစီရင်ခံရမည်။',
      footerSignLabel: 'EHS ဌာန · Banfert New Material (Thailand) Co.,Ltd.',
    },
    weeklyView: {
      title: 'အပတ်စဉ် နှိုင်းယှဉ်ချက် (Weekly Comparison)',
      subtitle:
        'ရွေးချယ်ထားသောအပတ်နှင့် ယခင်အပတ် စစ်ဆေးတွေ့ရှိချက်များကို အလိုအလျောက်နှိုင်းယှဉ်ပြသသည်',
      monthLabel: 'လ / နှစ်',
      weekLabel: 'အပတ်',
      comparingLabel: 'နှိုင်းယှဉ်သည့်ကာလ:',
      previousWeekBadge: 'ယခင်အပတ်',
      currentWeekBadge: 'ရွေးချယ်ထားသည့်အပတ်',
      printBtn: 'အပတ်စဉ် အစည်းအဝေးအနှစ်ချုပ် ပုံနှိပ်ရန်',
      kpiNewTitle: 'အသစ်တွေ့ရှိသော ချို့ယွင်းချက်',
      kpiNewSub: 'ရွေးချယ်ထားသည့်အပတ်အတွင်း (လျော့နည်းလျှင် ကောင်းသည်)',
      kpiCompletedTitle: 'ယခုအပတ် ပြုပြင်ပြီးစီးမှု',
      kpiCompletedSub: 'ရွေးချယ်ထားသည့်အပတ်အတွင်း ပြီးစီးမှု (တိုးလာလျှင် ကောင်းသည်)',
      kpiUnresolvedTitle: 'မပြီးပြတ်သေးသည့် စုစုပေါင်း',
      kpiUnresolvedSub: 'လက်ရှိအထိ Open / ဆောင်ရွက်ဆဲ / ရက်ကျော် စုစုပေါင်း',
      kpiOverdueTitle: 'သတ်မှတ်ရက်ကျော်လွန် (Overdue)',
      kpiOverdueSub: 'SLA သတ်မှတ်ရက် ကျော်လွန်နေသည့်စာရင်း',
      vsPrevWeek: (prev) => `ယခင်အပတ်: ${prev} ခု`,
      chartTitle: 'ဌာနအလိုက် တွေ့ရှိချက် နှိုင်းယှဉ်ချက် (ယခုအပတ် vs ယခင်အပတ်)',
      chartSubtitle: 'WHA, ATE, UV, PVC, Other ဧရိယာအလိုက် နှိုင်းယှဉ်ပြသချက်',
      legendPrevWeek: 'ယခင်အပတ် (Previous Week)',
      legendCurrentWeek: 'ယခုအပတ် (Selected Week)',
      secATitle: (n) => `အပိုင်း A - ယခုအပတ် အသစ်တွေ့ရှိချက်များ (${n} ခု)`,
      secASubtitle: 'ရွေးချယ်ထားသည့်အပတ်အတွင်း တွေ့ရှိချက်များနှင့် Before ဓာတ်ပုံများ',
      secAEmpty: 'ရွေးချယ်ထားသည့်အပတ်အတွင်း တွေ့ရှိချက်အသစ် မရှိပါ',
      secBTitle: (n) => `အပိုင်း B - ဆက်လက်စောင့်ကြည့်ရမည့် မပြီးပြတ်သေးသောစာရင်း (${n} ခု)`,
      secBSubtitle:
        'ရက်ကျော်လွန် (Overdue) နှင့် အရေးကြီးအဆင့်များကို ထိပ်ဆုံးတွင်စီ၍ SLA သတိပေးချက်နှင့်အတူ ပြသထားသည်',
      secBEmpty: 'မပြီးပြတ်သေးသော စာရင်းမရှိပါ',
      colPhoto: 'Before ပုံ',
      noPhoto: 'ပုံမရှိ',
      printReportTitle: 'အပတ်စဉ် ဘေးကင်းရေးအစည်းအဝေး အနှစ်ချုပ် (Weekly Safety Briefing)',
      printGeneratedAt: 'ပုံနှိပ်သည့်ရက်စွဲ:',
      printMeetingSignOff: 'မှတ်တမ်းတင်သူ / EHS ........................................   အစည်းအဝေးဥက္ကဋ္ဌ ........................................',
    },
  },
};
