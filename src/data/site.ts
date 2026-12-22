/**
 * 全站共用資料。
 *
 * 頁面只負責排版,文案與清單一律放這裡 —— 案例詳頁、首頁卡片、結構化資料
 * 都吃同一份來源,才不會改了一邊忘了另一邊(Google 要求 FAQ 結構化資料
 * 必須與畫面上顯示的一致)。
 */

/**
 * 組出帶 base 的路徑。
 *
 * ⚠ 一定要用這個,不要自己用字串接。Astro 的 import.meta.env.BASE_URL 在
 *   base='/YoLab' 時回傳的是 '/YoLab'(**沒有尾端斜線**),直接接檔名會變成
 *   '/YoLablogo.png' 而全部 404 —— 這個坑實際踩過。
 *
 *   withBase()                 → '/YoLab/'   或  '/'
 *   withBase('logo-y.png')     → '/YoLab/logo-y.png'
 *   withBase('#services')      → '/YoLab/#services'
 *   withBase('cases/abc/')     → '/YoLab/cases/abc/'
 */
const rawBase = import.meta.env.BASE_URL || '/';
export const BASE = rawBase.endsWith('/') ? rawBase : rawBase + '/';
export const withBase = (p: string = '') => BASE + String(p).replace(/^\//, '');

export const LINE_URL = 'https://line.me/ti/p/@442fjdqq';
export const LINE_ID = '@442fjdqq';
export const GITHUB_URL = 'https://github.com/Yakitori197';
export const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScYU3SUb4xVANasS9cO1t3t267NSpO1oTtqXOTuNGhVoNNZpA/viewform';

export const nav = [
  { href: '#projects', label: '客戶案例' },
  { href: '#services', label: '服務項目' },
  { href: '#pricing', label: '費用試算' },
  { href: '#process', label: '合作流程' },
  { href: '#opensource', label: '公開作品' },
  { href: '#faq', label: '常見問題' },
  { href: 'articles/', label: '實用文章' },
];

/** 首屏下方的成果數字：只放已查證的實際交付案例（數字與 cases[].results 一致） */
export const outcomes = [
  { before: '3 小時', after: '10 分鐘', label: '每日報表彙整', source: '養豬畜牧 · 12 個場區', slug: 'multi-farm-production' },
  { before: '40 分', after: '5 分', label: '每筆報價製作', source: '金屬加工', slug: 'quote-automation' },
  { before: '2 人', after: '0 人', label: '產線全檢人力', source: '製造業品管', slug: 'ccd-inspection' },
  { before: '5 天', after: '40 分', label: '1,200 份文件處理', source: '文件批次處理', slug: 'batch-extract' },
];

/** 頂部公告條跑馬燈 */
export const tickerItems = [
  '客製化內部系統',
  '流程自動化',
  '爬蟲與資料整合',
  '企業報表儀表板',
  'LINE / Discord Bot',
  '系統維護與交接',
];

/** Hero 下方的技術棧跑馬燈 */
export const stack = [
  'Python', 'FastAPI', 'SQLite', 'PostgreSQL', 'Pandas', 'Playwright',
  'Go', 'TypeScript', 'Astro', 'YOLOv8', 'OpenCV',
  'LINE Bot', 'Discord Bot', 'Docker', 'Caddy', 'GitHub Actions',
];

/** 下方 GitHub 數字的統計日期；更新數字時一起改。 */
export const STATS_AS_OF = '2026-12-11';

/**
 * main 分支上有「每次 push 都跑測試」的 GitHub Actions、且最近一次結果為成功的 repo。
 * 訪客可在各 repo 的 Actions 頁自行查證，所以只列真的在跑的；加入前先確認 workflow 已在 main。
 * 查核方式：GitHub API `actions/runs?branch=main`，看該 workflow 最近一次 push 的 conclusion。
 * Discord_StockBot / Stock_LineBot_Public 的 CI 還在 PR 分支，合併進 main 且通過後再加入。
 */
export const ciRepos = [
  'yolab-quote',
  'yolab-devlog',
  'yolab-agent-skill-guard',
  'yolab-data-contract-guard',
  'yolab-excel-auditor',
  'yolab-paper-trading-lab',
  'yolab-sales-dashboard',
  'yolab-web-watch',
  'build-your-own-data-stack',
  'GitHub_UploadSystem',
  'yolab-workorder',
  'yolab-aoi-demo',
  'yolab-doc-qa',
  'yolab-doc-entry',
  'yolab-reconcile',
];

export const stats = {
  /** GitHub API `users/Yakitori197/repos` 的公開 repo 數（不含 fork；含 Profile 與官網 repo） */
  repos: 24,
  ci: ciRepos.length,
};

export interface Service {
  /** 客戶最常講的原話，服務區左欄（紅點） */
  quote: string;
  title: string;
  pain: string;
  /** 做完之後省下什麼（不寫未查證的數字） */
  gain: string;
  tech: string;
}

export const services: Service[] = [
  {
    quote: '月底要開五個 Excel 互相對數字',
    title: '客製化內部系統',
    pain: '表單、審核、庫存不必再開五個 Excel 互相對數字，同一套系統裡就查得到。',
    gain: '月底對帳、追資料的加班',
    tech: 'FastAPI · PostgreSQL · TypeScript',
  },
  {
    quote: '每天早上都在抄同一份東西',
    title: '流程自動化',
    pain: '每天固定要做的抄寫、轉檔、寄報表，改成排程在你上班前跑完。',
    gain: '每天固定的抄寫、轉檔人力',
    tech: 'Python · GitHub Actions · Docker',
  },
  {
    quote: '資料散在三個網站跟一個資料庫',
    title: '爬蟲與資料整合',
    pain: '供應商網站、公開資料、內部資料庫散在各處，整成一張真的能用的表。',
    gain: '每天開好幾個網站複製貼上的時間',
    tech: 'Playwright · Pandas · SQLite',
  },
  {
    quote: '老闆要數字，我只能等月底彙整',
    title: '企業報表儀表板',
    pain: '老闆想看的數字打開網頁就有，不用等月底有人手動彙整。',
    gain: '等人彙整報表的那幾天',
    tech: 'FastAPI · Astro · Chart',
  },
  {
    quote: '出事了要有人剛好去看才知道',
    title: 'LINE / Discord Bot',
    pain: '異常、進度、日報主動推到群組，不必有人記得每天去查一次。',
    gain: '專人每天盯著查的時間',
    tech: 'LINE Bot SDK · Discord.py',
  },
  {
    quote: '怕做完工程師就找不到人',
    title: '系統維護與交接',
    pain: '交付附原始碼與文件，上線後仍能回報問題；要換人接手也交得出去。',
    gain: '找不到人修、換人重做的風險',
    tech: 'Docs · Caddy · 監控',
  },
];

export interface Repo {
  name: string;
  desc: string;
  lang: string;
  /** GitHub repo 名稱,與 name 不同時才需要填 */
  slug?: string;
}

export const repos: Repo[] = [
  { name: 'yolab-reconcile', desc: '帳實核對：手機盤點、採購進貨發票與收款自動配對，只列出對不上的並算出影響金額', lang: 'Python' },
  { name: 'yolab-doc-entry', desc: '單據辨識入帳：訂單、送貨單、發票抓出欄位，有疑慮的標出來，確認後匯出 Excel／ERP CSV', lang: 'Python' },
  { name: 'yolab-doc-qa', desc: '企業文件問答：中文問規章與規格，答案附原文來源、依角色限制可讀文件', lang: 'Python' },
  { name: 'yolab-aoi-demo', desc: '免硬體 AOI 瑕疵檢測：OK／NG 判定、瑕疵框與差異熱點 Demo', lang: 'Python' },
  { name: 'yolab-workorder', desc: '工廠工單派工、手機品檢與良率報表 Demo', lang: 'Python / React' },
  { name: 'yolab-quote', desc: '股市行情統一套件，一行取得多來源報價', lang: 'Python' },
  { name: 'yolab-excel-auditor', desc: 'Excel/CSV 資料品質健檢，純前端開箱即用', lang: 'JavaScript' },
  { name: 'yolab-data-contract-guard', desc: '資料結構一有異動就在 CI 擋下來', lang: 'CLI / Action' },
  { name: 'yolab-agent-skill-guard', desc: 'AI Agent 技能檔靜態檢查工具', lang: 'Go' },
  { name: 'yolab-paper-trading-lab', desc: '加密貨幣模擬交易平台', lang: 'Python' },
  { name: 'build-your-own-data-stack', desc: '資料工程學習地圖，從零到可上線', lang: 'Docs' },
  { name: 'CCD_System', desc: 'CCD 視覺檢測與不良品自動剔除', lang: 'Python / OpenCV' },
  { name: 'Stock_LineBot', desc: '股市行情 LINE 推播機器人', lang: 'Python', slug: 'Stock_LineBot_Public' },
  { name: 'Discord_StockBot', desc: '股市行情 Discord 推播機器人', lang: 'Python' },
  { name: 'Quiz-Station', desc: '品管與建築法規題庫練習網站', lang: 'JavaScript' },
];

export interface DemoShot {
  src: string;
  alt: string;
  caption: string;
}

export interface Demo {
  name: string;
  title: string;
  summary: string;
  points: string[];
  custom: string[];
  stack: string;
  note: string;
  /** 只放電腦版畫面：手機截圖並排太擠，客戶也不需要 */
  shot: DemoShot;
  /** 「看截圖」相簿：Demo 系統的真實畫面（虛構資料），只放電腦版 */
  gallery: DemoShot[];
  /** 選用：點按鈕才播放的示意短片。必須標明是示意，不是系統實際畫面 */
  video?: { src: string; poster: string; label: string };
}

/**
 * 作品 Demo：自己做的完整系統展示版，不是客戶案件，所以不放進「專案案例」。
 * 文字只寫 repo README 寫得到、可以查證的功能；沒有線上試用版，不要寫「線上試用」。
 */
export const demos: Demo[] = [
  {
    name: 'yolab-workorder',
    title: '工單與品檢管理系統',
    summary:
      '給中小工廠的工作台：Excel／CSV 匯入、工單派工、手機人工品檢與 AOI 上傳串在同一張工單上。主管從良率與準時率報表就能點回工單，查看每輪檢測與處理歷程。',
    points: [
      '手機也能在現場填品檢結果與瑕疵',
      '匯入前先預覽，重複料號在寫入前標出',
      '多公司資料隔離、依角色分權限',
    ],
    custom: ['工單欄位與簽核流程', '良率、不良排行、交期報表', '既有 Excel 表頭與檢查規則', 'AOI 或其他設備串接'],
    stack: 'FastAPI · PostgreSQL · React',
    note: '使用虛構資料的展示版，程式碼與啟動步驟都在 GitHub。',
    video: { src: 'demos/workorder-intro.mp4', poster: 'demos/workorder-intro-poster.jpg', label: '介紹影片' },
    gallery: [
      { src: 'demos/gallery/workorder-1.jpg', alt: '工單列表：每張工單的料號、站別、交期、良率與狀態', caption: '工單列表' },
      { src: 'demos/gallery/workorder-2.jpg', alt: '良率報表：各料號良率、不良原因排行與準時率', caption: '良率與不良排行報表' },
      { src: 'demos/gallery/workorder-3.jpg', alt: '工單歷程：派工、品檢、退回與完成的時間軸', caption: '工單歷程' },
    ],
    shot: { src: 'demos/workorder-orders.png', alt: '工單列表，顯示站別、交期、良率與狀態', caption: '工單列表' },
  },
  {
    name: 'yolab-aoi-demo',
    title: 'AOI 瑕疵檢測',
    summary:
      '不用買設備就能看懂 AOI：選一張金屬墊圈或軸套的影像，系統判定 OK／NG、框出瑕疵位置並顯示差異熱點。批次檢測一次看完良率、NG 與漏判。',
    points: [
      '合成測試集 192 張：NG 偵出 90.28%，正常件誤判 0',
      '刮痕、凹點／異物、缺角分類，標出位置與大小',
      '單張判定約 3 毫秒，一般電腦就能跑',
    ],
    custom: ['產品與瑕疵種類', '判定規則與門檻', '相機與光源規劃', '工單／MES 串接'],
    stack: 'Python · OpenCV · FastAPI',
    note: '使用合成影像的展示版，結果不代表產線良率；導入時以客戶實拍影像調整。',
    video: { src: 'demos/aoi-intro.mp4', poster: 'demos/aoi-intro-poster.jpg', label: '介紹影片' },
    gallery: [
      { src: 'demos/gallery/aoi-demo-1.jpg', alt: '金屬墊圈影像判定 NG，標出刮痕位置與差異熱點', caption: '單張檢測：刮痕判 NG' },
      { src: 'demos/gallery/aoi-demo-2.jpg', alt: '批次檢測：24 張樣本的良率、NG 清單與縮圖', caption: '批次檢測結果' },
      { src: 'demos/gallery/aoi-demo-3.jpg', alt: '軸套影像判定 OK，沒有瑕疵框', caption: '軸套判 OK' },
    ],
    shot: { src: 'demos/aoi-ring-ng.png', alt: '單張檢測畫面，墊圈刮痕判定 NG，左邊框出瑕疵、右邊顯示差異熱點', caption: '單張檢測' },
  },
  {
    name: 'yolab-doc-qa',
    title: '企業文件問答（AI）',
    summary:
      '員工用中文問公司規章、SOP、產品規格，答案附上原文來源；文件裡查不到就說查不到，不該看的資料（例如薪資辦法）依角色擋下。',
    points: [
      '虛構文件、固定題集 50 題：應回答的 38 題都在前三名找到正確段落並正確引用，回答或拒答判定 50/50，權限外洩 0 題',
      '角色權限：員工問不到主管限定的薪資文件，主管查得到',
      '可上傳自己的 Markdown／PDF 立即提問；不需金鑰的離線模式就能運作',
    ],
    custom: ['匯入既有文件與共用資料夾', '向量或混合檢索', '權限對接既有帳號', 'LINE 或 Teams 機器人', '地端模型'],
    stack: 'Python · FastAPI · BM25 檢索 · Claude API（選用）',
    note: '使用虛構文件的展示版。Claude 模式需自備 API 憑證，會把檢索到的段落送到 Anthropic API，導入時須確認資料政策或改用地端模型。',
    video: { src: 'demos/docqa-intro.mp4', poster: 'demos/docqa-intro-poster.jpg', label: '介紹影片' },
    gallery: [
      { src: 'demos/gallery/doc-qa-1.jpg', alt: '問 RING-042 外徑公差，右側顯示規格書原文並標出相關句', caption: '查規格附原文來源' },
      { src: 'demos/gallery/doc-qa-2.jpg', alt: '文件裡沒有答案的問題，系統回答查不到並列出可查的範圍', caption: '查不到就說查不到' },
      { src: 'demos/gallery/doc-qa-3.jpg', alt: '文件庫：每份文件的類別、可讀角色與版本', caption: '文件庫' },
    ],
    shot: { src: 'demos/docqa-ring-source.png', alt: '問答畫面：詢問 RING-042 外徑公差，右側顯示規格書原文並標示相關句', caption: '查規格附來源' },
  },
  {
    name: 'yolab-doc-entry',
    title: '單據辨識入帳',
    summary:
      '上傳客戶訂單、送貨單或發票的 PDF、手機照片，系統抓出單號、品項、數量與金額。錯的會被標出來：金額算不對、統編不符、單號重複都標紅，有疑慮的標黃，人確認後才能匯出。',
    points: [
      '虛構單據、固定測試集 63 張：錯了卻沒被標出來的欄位 0 格（PDF、照片都是）',
      '故意印錯的單據：PDF 31/31 標紅；照片 28/31 標紅，其餘 3 格讀不到的料號標黃請人輸入',
      '還有黃、紅欄位沒處理就不能入帳；只匯出已確認的單據',
    ],
    custom: ['自己的單據版型', 'ERP／會計系統匯入格式', '主檔與檢查規則', 'LINE 拍照上傳', '地端模型'],
    stack: 'Python · FastAPI · RapidOCR · Claude API（選用）',
    note: '使用虛構單據的展示版，數字只代表這批測試集，實拍品質與其他版面未驗證。Claude 模式需自備 API 憑證，會把單據影像送到 Anthropic API。',
    video: { src: 'demos/docentry-intro.mp4', poster: 'demos/docentry-intro-poster.jpg', label: '介紹影片' },
    gallery: [
      { src: 'demos/gallery/doc-entry-1.jpg', alt: '發票核對畫面：數量、單價標黃，金額標紅並說明差額', caption: '發票核對：有疑慮的欄位標出來' },
      { src: 'demos/gallery/doc-entry-2.jpg', alt: '單據列表：範例單據與本次處理紀錄，可匯出 Excel 與 ERP CSV', caption: '單據列表' },
      { src: 'demos/gallery/doc-entry-3.jpg', alt: '手機翻拍的送貨單，讀不清楚的欄位標出請人確認', caption: '送貨單照片核對' },
    ],
    shot: { src: 'demos/docentry-invoice-review.png', alt: '發票核對畫面：右側數量、單價標黃，金額標紅並說明差 120 元，左側原單框出該金額', caption: '核對標紅欄位' },
  },
  {
    name: 'yolab-reconcile',
    title: '帳實核對',
    summary:
      '倉管用手機逐倉位盤點，採購單、進貨單、供應商發票與銀行入帳自動配對。對得上的直接過，只列出對不上的項目，並算出可能多付、可能少收與逾期未收的金額；人確認原因後才能結案。',
    points: [
      '虛構資料、固定測試集 40 期：庫存、應付、應收、交叉檢查四部分，有差異卻顯示相符都是 0 項',
      '庫存差異 360 項，第一順位原因 360/360 正確；可能多付、可能少收、逾期未收逐筆誤差 0 元',
      '還有黃、紅項目沒處理就不能結案；不自動沖帳，催收訊息只產生草稿',
    ],
    custom: ['其他行業的盤點對象', 'QR 碼／條碼掃描', 'ERP／會計匯出格式', '銀行對帳檔', 'LINE／Email 催收'],
    stack: 'Python · FastAPI · 規則比對 · openpyxl',
    note: '使用虛構資料的展示版，數字只代表這批測試集，真實導入成效與節省工時未驗證。原因由規則依紀錄推測，最終由人確認；不串接銀行或會計系統。',
    video: { src: 'demos/reconcile-intro.mp4', poster: 'demos/reconcile-intro-poster.jpg', label: '介紹影片' },
    gallery: [
      { src: 'demos/gallery/reconcile-1.jpg', alt: '核對總覽：庫存差異、可能多付、可能少收、逾期未收，下方採購、進貨、發票三單並排', caption: '核對總覽與三單對照' },
      { src: 'demos/gallery/reconcile-2.jpg', alt: '應收帳齡：客戶逾期金額分段，與銀行入帳核銷', caption: '應收帳齡與催收' },
      { src: 'demos/gallery/reconcile-3.jpg', alt: '匯入自己的資料後重新核對應收與入帳', caption: '匯入資料後的應收核對' },
    ],
    shot: { src: 'demos/reconcile-overview.png', alt: '核對總覽：上方顯示庫存差異 9 項、可能多付 NT$17,262、可能少收 NT$5,200、逾期未收 NT$6,600；應付清單選取一張發票，採購、進貨、發票三張單據並排，單價差異標紅', caption: '核對總覽與三單對照' },
  },
];

/** 工廠流程:作品 Demo 依這個順序排列;every 表示每一站都用得到。 */
export const demoFlow: { name: string; stage: string; label: string; every?: boolean }[] = [
  { name: 'yolab-doc-entry', stage: '接單', label: '單據辨識' },
  { name: 'yolab-workorder', stage: '生產', label: '工單品檢' },
  { name: 'yolab-aoi-demo', stage: '檢驗', label: 'AOI 檢測' },
  { name: 'yolab-reconcile', stage: '盤點對帳', label: '帳實核對' },
  { name: 'yolab-doc-qa', stage: '每一站都能查', label: '企業文件問答', every: true },
];

export const repoUrl = (r: Repo) => `${GITHUB_URL}/${r.slug ?? r.name}`;

/** 案例分類。key 用於首頁篩選,label 顯示在頁籤上 */
export const caseCategories = [
  { key: 'all', label: '全部' },
  { key: 'automation', label: '自動化' },
  { key: 'crawler', label: '爬蟲' },
  { key: 'dashboard', label: '儀表板' },
  { key: 'integration', label: '系統整合' },
];

export interface SheetCell {
  t: string;
  warn?: boolean;
}

export interface CaseStudy {
  /** 網址用的識別字,對應 /cases/<slug>/ */
  slug: string;
  industry: string;
  category: 'automation' | 'crawler' | 'dashboard' | 'integration';
  categoryLabel: string;
  status: string;
  live?: boolean;
  title: string;
  /** 首頁卡片與詳頁共用的一句話摘要 */
  summary: string;
  beforeFile: string;
  afterFile: string;
  before: string;
  after: string;
  /** Excel 示意表格:表頭 + 3 列資料 */
  sheet: { head: string[]; rows: SheetCell[][] };
  /** After 迷你圖表的兩個 KPI */
  kpis: [string, string];
  /** 迷你長條圖高度(%),第 3n 根會用強調色 */
  bars: number[];
  results: string[];
  /** 詳頁專用:更完整的敘述 */
  detail: {
    context: string;
    approach: string[];
    outcome: string;
    stack: string[];
    duration: string;
  };
}

export const cases: CaseStudy[] = [
  {
    slug: 'multi-farm-production',
    industry: '養豬畜牧',
    category: 'integration',
    categoryLabel: '系統整合',
    status: '● 運轉中',
    live: true,
    title: '多場區生產管理系統',
    summary: '12 個場區各自一份 Excel 日報，改成現場手機填報即時入庫，月底不必再人工彙整。',
    beforeFile: '各場區日報_v7.xlsx',
    afterFile: 'farm-dashboard',
    before: '12 個場區各自一份 Excel 日報，月底由行政人工彙整，欄位常對不起來。',
    after: '現場手機填報即時入庫，場區看板與月報自動產出。',
    sheet: {
      head: ['場區', '日期', '頭數', '備註'],
      rows: [
        [{ t: 'A1' }, { t: '08/12' }, { t: '312' }, { t: '手抄', warn: true }],
        [{ t: 'B1' }, { t: '08/13' }, { t: '—', warn: true }, { t: '待補', warn: true }],
      ],
    },
    kpis: ['3,480 頭', '12 場全同步'],
    bars: [40, 62, 34, 78, 56, 90, 48, 70, 60],
    results: ['每日彙整 3 小時 → 10 分鐘', '資料錯誤率 降低 95%', '上線 10 個月持續運轉'],
    detail: {
      context:
        '客戶在多個縣市經營十餘個養豬場區，每個場區的日報各自維護一份 Excel，每天由現場人員手寫再輸入，月底行政人員把十幾份檔案合併成月報。欄位名稱不一致、日期格式各寫各的、有人漏填就整份對不起來，月結時常要回頭一場一場問。',
      approach: [
        '先到場看現場實際怎麼填報，確認欄位定義與各場區的差異，寫成規格文件後才動工。',
        '把填報介面做成手機優先：現場人員在豬舍就能填，不必回辦公室輸入。',
        '既有的歷史 Excel 全部匯入，欄位對照與資料清理由系統處理，不要求客戶重打。',
        '角色權限分離：場長只能看寫自己的場、獸醫全場唯讀、總場長可修改並保留異動紀錄。',
        '報表與看板自動產出，資料庫每天自動備份。',
      ],
      outcome:
        '上線後每日彙整時間從約 3 小時降到 10 分鐘。現場填報後再經雙重確認，資料不一致與漏記的錯誤率降低 95%。系統目前仍在運轉，是客戶日常作業的一部分。',
      stack: ['Python', 'FastAPI', 'SQLite', 'Caddy', 'systemd'],
      duration: '約 3 個月（含資料匯入與現場教學）',
    },
  },
  {
    slug: 'quote-automation',
    industry: '金屬加工',
    category: 'automation',
    categoryLabel: '自動化',
    status: '已交付',
    title: '報價與工單自動產出',
    summary: '報價單不再靠複製上一份改數字，選料號自動帶當期單價，工單與 PDF 一鍵產生。',
    beforeFile: '報價單-複製用.xlsx',
    afterFile: 'quote-tool',
    before: '報價單複製上一份改數字，料號單價常漏改，事後才發現報錯。',
    after: '選料號自動帶當期單價，工單與 PDF 一鍵產生。',
    sheet: {
      head: ['料號', '單價', '數量', '小計'],
      rows: [
        [{ t: 'SS-04' }, { t: '舊價', warn: true }, { t: '120' }, { t: '?', warn: true }],
        [{ t: 'SS-11' }, { t: '88' }, { t: '60' }, { t: '5,280' }],
      ],
    },
    kpis: ['42 筆報價', '單價 0 誤差'],
    bars: [52, 70, 44, 82, 60, 74, 50, 88, 64],
    results: ['單筆報價 40 分 → 5 分', '報錯單價 歸零'],
    detail: {
      context:
        '業務報價的做法是把上一份報價單另存新檔再改數字。料號一多就容易漏改單價，等到出貨對帳才發現報錯，只能自行吸收差額。',
      approach: [
        '把料號與當期單價建成主檔，單價調整有生效日期，報價時自動帶當下正確的價格。',
        '報價單、工單、出貨單共用同一份資料，不需要重複輸入。',
        '產出的 PDF 套用客戶原本的表單格式，收件方看到的樣子沒有改變。',
      ],
      outcome: '單筆報價從 40 分鐘縮短到 5 分鐘，因為漏改單價而報錯的情況歸零。',
      stack: ['Python', 'SQLite', 'PDF 產出'],
      duration: '約 5 週',
    },
  },
  {
    slug: 'ccd-inspection',
    industry: '製造業品管',
    category: 'integration',
    categoryLabel: '系統整合',
    status: '已交付',
    title: 'CCD 視覺檢測與自動剔除',
    summary: '目視全檢改成相機即時判定，不良品自動剔除，檢測紀錄可回溯。',
    beforeFile: '目視全檢紀錄.xlsx',
    afterFile: 'ccd-monitor',
    before: '目視全檢，兩人一班輪，疲勞時漏檢，紀錄事後補登。',
    after: '相機即時判定、不良品自動剔除，異常推 LINE 通知。',
    sheet: {
      head: ['批號', '檢數', '不良', '登記'],
      rows: [
        [{ t: 'L-208' }, { t: '1,200' }, { t: '?', warn: true }, { t: '事後補', warn: true }],
        [{ t: 'L-209' }, { t: '980' }, { t: '14' }, { t: '手寫', warn: true }],
      ],
    },
    kpis: ['8,600 件', '誤判 < 1%'],
    bars: [88, 92, 84, 90, 86, 94, 88, 91, 87],
    results: ['全檢人力 2 人 → 0', '誤判率 < 1%', '檢測紀錄可回溯'],
    detail: {
      context:
        '產線末端靠人工目視全檢，兩人一班輪替。人疲勞時就會漏檢，而且檢測結果是事後補登到 Excel，出問題要追溯批號幾乎不可能。',
      approach: [
        '在產線架設工業相機，先蒐集足夠的良品與不良品影像建立判定模型。',
        '判定結果即時觸發剔除機構，不良品不再流到下一站。',
        '每一件的判定結果與影像都留檔，可以依批號回溯。',
        '異常率突然升高時主動推 LINE 通知，不必有人盯著螢幕。',
      ],
      outcome: '全檢人力從 2 人降到 0，誤判率低於 1%，且每一批都有可回溯的檢測紀錄。',
      stack: ['Python', 'OpenCV', 'YOLOv8', 'LINE Notify'],
      duration: '約 2 個月（含現場光源與治具調整）',
    },
  },
  {
    slug: 'quote-aggregation',
    industry: '金融 / 股市資訊',
    category: 'crawler',
    categoryLabel: '爬蟲',
    status: '已交付',
    title: '多來源行情整合與盤前推播',
    summary: '每天早上開六個網站抄價格，改成排程自動抓取入庫，統一成一個 API。',
    beforeFile: '每日行情抄錄.xlsx',
    afterFile: 'quote-api',
    before: '每天早上開六個網站抄價格貼進 Excel，來源格式各不相同。',
    after: '排程抓取入庫，統一成一個 API，盤前自動推播。',
    sheet: {
      head: ['代號', '來源', '價格', '時間'],
      rows: [
        [{ t: '2330' }, { t: '網站A', warn: true }, { t: '1,085' }, { t: '手抄', warn: true }],
        [{ t: '2317' }, { t: '網站C', warn: true }, { t: '—', warn: true }, { t: '漏抄', warn: true }],
      ],
    },
    kpis: ['6 來源', '08:30 已推送'],
    bars: [46, 64, 52, 80, 58, 72, 66, 84, 56],
    results: ['人工抄寫 60 分 → 0', '6 個來源 → 1 個 API'],
    detail: {
      context:
        '每天開盤前要從六個不同網站抄取行情貼進 Excel，各家欄位名稱與格式都不一樣，抄完還要人工核對，經常漏抄或抄錯。',
      approach: [
        '六個來源各寫一支擷取器，統一輸出成同一種資料格式，來源改版時只要修那一支。',
        '加上重試與失敗告警：某個來源掛掉不會讓整批資料開天窗。',
        '資料入庫後對外只暴露一個 API，之後要接任何工具都不必再管來源差異。',
        '盤前排程自動推播到通訊軟體。',
      ],
      outcome: '人工抄寫時間從每天 60 分鐘降到 0，六個來源收斂成一個 API。',
      stack: ['Python', 'Playwright', 'Pandas', 'SQLite'],
      duration: '約 4 週',
    },
  },
  {
    slug: 'batch-extract',
    industry: '文件批次處理',
    category: 'automation',
    categoryLabel: '自動化',
    status: '已交付',
    title: '批次轉檔與欄位萃取',
    summary: '上千份 PDF 由人工逐份打字，改成批次萃取欄位、低信心值標記，只需抽樣校對。',
    beforeFile: 'PDF人工輸入.xlsx',
    afterFile: 'batch-extract',
    before: '上千份 PDF 由人工逐份打字進系統，打錯要重新核對整批。',
    after: '批次萃取欄位、低信心值標記，只需抽樣校對。',
    sheet: {
      head: ['檔名', '欄位', '輸入者', '狀態'],
      rows: [
        [{ t: '0812-1' }, { t: '12' }, { t: '人工' }, { t: '重打', warn: true }],
        [{ t: '0812-2' }, { t: '?', warn: true }, { t: '人工' }, { t: '待核', warn: true }],
      ],
    },
    kpis: ['1,200 份', '校對 3%'],
    bars: [90, 86, 92, 88, 94, 90, 87, 93, 89],
    results: ['1,200 份 5 天 → 40 分', '人工校對 只剩 3%'],
    detail: {
      context:
        '每個月有上千份格式相近的 PDF 需要把欄位打進系統，由工讀生逐份輸入。輸入錯誤要等到後段流程才會發現，屆時得整批重新核對。',
      approach: [
        '依版面規則萃取欄位，不是整份 OCR — 準確率高很多也快很多。',
        '每個欄位給一個信心值，低於門檻的自動標記出來讓人優先看。',
        '產出結果與原始 PDF 並排呈現，校對時不必兩邊切換。',
      ],
      outcome: '1,200 份的處理時間從 5 天降到 40 分鐘，需要人工校對的比例只剩 3%。',
      stack: ['Python', 'PDF 解析', 'Pandas'],
      duration: '約 3 週',
    },
  },
  {
    slug: 'quiz-analytics',
    industry: '教育訓練',
    category: 'automation',
    categoryLabel: '自動化',
    status: '已交付',
    title: '題庫練習與錯題複習',
    summary: '紙本題庫改成線上練習即時判卷，答錯的題目自動整理成錯題複習。',
    beforeFile: '紙本題庫成績.xlsx',
    afterFile: 'pcic-web',
    before: '紙本題庫發下去，學員做完只知道分數，不知道自己錯在哪、該加強哪一類。',
    after: '線上練習即時判卷，錯題自動收集複習，可依年度、法規與分類篩選。',
    sheet: {
      head: ['學員', '分數', '章節', '弱項'],
      rows: [
        [{ t: 'A 君' }, { t: '72' }, { t: '—', warn: true }, { t: '不明', warn: true }],
        [{ t: 'B 君' }, { t: '64' }, { t: '—', warn: true }, { t: '不明', warn: true }],
      ],
    },
    kpis: ['3,489 題', '錯題複習'],
    bars: [38, 74, 50, 66, 82, 44, 70, 58, 76],
    results: ['3,489 題上線', '錯題 自動整理複習'],
    detail: {
      context:
        '證照考前訓練用紙本題庫，學員做完只知道分數，不知道自己哪一類題目特別弱，也很難針對錯題反覆練習。',
      approach: [
        '兩套題庫全部數位化：品管 2,689 題、建築師營建法規 800 題，並標記年度、法規與分類。',
        '測驗模式隨機抽題、即答即判；答錯的題目自動收進錯題複習。',
        '建築師題庫依考選部採計答案判分，並標示考後是否修法，提醒歷史答案僅供參考。',
        '單一 HTML 檔、零依賴，不需要後端與帳號，打開就能用，離線也可以；進度存在學員自己的瀏覽器。',
      ],
      outcome: '3,489 題上線，學員可以依分類練習、即時知道對錯，並針對錯題反覆複習。',
      stack: ['JavaScript', '純靜態部署'],
      duration: '約 3 週',
    },
  },
];

export const steps = [
  {
    no: 'STEP 01',
    title: '需求訪談',
    desc: '先看你現在怎麼做這件事，不急著談技術。多半 40 分鐘就夠。',
    meta: '免費 · 線上或到廠',
  },
  {
    no: 'STEP 02',
    title: '範圍與報價',
    desc: '寫成一份文件：做什麼、不做什麼、幾週、多少錢。你同意才開始。',
    meta: '書面確認',
  },
  {
    no: 'STEP 03',
    title: '開發與週回報',
    desc: '每週給一次可以點的版本與進度，隨時能提早喊停或調整。',
    meta: '每週 1 次',
  },
  {
    no: 'STEP 04',
    title: '驗收上線',
    desc: '用你的真實資料跑一輪，含教學與操作文件。',
    meta: '含教學',
  },
  {
    no: 'STEP 05',
    title: '交付後維護',
    desc: '原始碼與資料庫都在你手上，30 天內免費修 bug，之後依工時計費。要換工程師接手也交得出去。',
    meta: '30 天保固 · 可轉手',
    green: true,
  },
];

/** 工作室基本資料（使用者 2026-12-08 提供）。不寫人數。 */
export const studio = {
  founded: 2024,
  areas: ['台中', '彰化', '雲林', '嘉義'],
  clients: '政府單位與 10 家以上中小企業',
};

export const aboutPoints = [
  { title: '直接對接', desc: '談需求的人就是寫程式的人，不必轉述兩次。' },
  { title: '不外包', desc: '不外派、不轉手給第三方，程式由我自己寫。' },
  { title: '公開程式碼', desc: '工具與作品的程式碼公開在 GitHub，寫得好不好你自己判斷。' },
  { title: '會說做不到', desc: '吃不下的時程與範圍會當面講，不先接再拖。' },
];

export const skills = [
  { name: '後端與資料', years: '5 年+', items: 'Python · FastAPI · PostgreSQL · SQLite · Pandas' },
  { name: '自動化與爬蟲', years: '5 年+', items: 'Playwright · GitHub Actions · 排程與重試機制' },
  { name: '前端與儀表板', years: '3 年+', items: 'TypeScript · Astro · 原生 JS · 響應式版面' },
  { name: '影像與檢測', years: '3 年+', items: 'YOLOv8 · OpenCV · CCD 產線整合' },
  { name: '部署與維運', years: '3 年+', items: 'Docker · Caddy · 監控與備份' },
];

/**
 * 入門方案的價格與交付時間（使用者 2026-12-08 確認）。
 * 參考 Tasker 同類服務與案件預算，見 GITHUB DOCS 的報告；樣本少，只是區間。
 */
export const PRICING_NOTE = '實際報價依需求範圍而定，訪談後會寫成書面範圍與報價。第一次諮詢免費。';

export const packages = [
  { title: 'Excel／報表自動化', scope: '單一流程，例如每日彙整、轉檔、寄報表', price: 'NT$5,000–30,000', time: '3 天–2 週', min: 5000, max: 30000 },
  { title: '網頁資料擷取＋通知', scope: '定時擷取網頁資料，變動時推到 LINE 或 Discord', price: 'NT$8,000–30,000', time: '1–3 週', min: 8000, max: 30000 },
  { title: 'LINE 查詢／通知機器人', scope: '查詢資料、異常與日報主動推播', price: 'NT$15,000–50,000', time: '2–4 週', min: 15000, max: 50000 },
  { title: '小型客製系統', scope: '單一流程、單一工廠，例如工單或品檢紀錄', price: 'NT$50,000–150,000', time: '1–2 個月', min: 50000, max: 150000 },
  { title: '完整客製系統', scope: '多角色、多廠區、串接設備；先做付費需求訪談', price: 'NT$150,000 起', time: '2–3 個月', min: 150000, max: 0 },
];

export const faqs = [
  {
    q: '做完就跑怎麼辦？我最怕這個。',
    a: '交付時原始碼、資料庫與部署文件都給你，放在你自己的帳號與主機上，不綁在我這裡。上線後 30 天內的 bug 免費修，之後的調整依工時計費。真的要換人接手，文件與程式碼都能直接交給下一位工程師。',
  },
  {
    q: '我不懂技術，會不會被亂報價？',
    a: '報價前會先寫一份範圍文件：做哪些功能、不做哪些、幾週、多少錢，用你聽得懂的話寫。你看完同意才開始，中途要加東西也是先估工時再決定。',
  },
  {
    q: '會不會做太慢或做不完？',
    a: '接案前會先確認時程吃不吃得下，吃不下會直接說。單一系統的常見規模是 3 到 8 週，開發期間每週給你一次可以點的版本，進度看得到。',
  },
  {
    q: '我們現在都用 Excel，資料要重新輸入嗎？',
    a: '不用。既有 Excel 可以直接匯入，欄位對照與資料清理是我的工作。過渡期也可以先讓兩邊並行，確認數字一致再全面切換。',
  },
  {
    q: '為什麼要把程式碼公開？這樣安全嗎？',
    a: '公開的是通用工具與練習專案，客戶的系統與資料不會公開。公開的目的是讓你在付錢之前，能先看到我實際寫出來的東西。',
  },
];
