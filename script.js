/* =====================================================================
   SysAdmin Pro – Nidaamka Dhammeystiran ee Maamulka IT-ga
   Pure Vanilla JavaScript + localStorage (Zero External Libraries)
   FIIRO: Xogtan waa DEMO WAXBARASHO. Ha u isticmaalin nidaam dhab ah.
   ===================================================================== */
(() => {
  "use strict";

  const STORAGE_KEY = "sysadmin_pro_db_v1";
  const SESSION_KEY = "sysadmin_pro_session_v1";
  const THEME_KEY = "sysadmin_pro_theme_v1";

  // Fariimaha rasmiga ah ee nidaamka
  const MSG = {
    SAVED: "Xogta si guul leh ayaa loo kaydiyay.",
    INVALID: "Fadlan hubi xogta aad gelisay.",
    REQUIRED: "Fadlan buuxi meelaha waajibka ah.",
    DENIED: "Ma lihid oggolaanshaha gelitaanka qaybtaan."
  };

  // Noocyada isticmaalayaasha
  const ROLES = [
    "System Administrator",
    "IT Manager",
    "Network Administrator",
    "Help Desk",
    "IT Technician",
    "Staff / Other Users"
  ];

  // Noocyada qalabka IT-ga
  const ASSET_TYPES = [
    "Desktop Computer", "Laptop", "Printer", "Router", "Switch",
    "Server", "Monitor", "Keyboard", "Mouse", "UPS", "Projector", "Qalabka kale ee IT-ga"
  ];
  const ASSET_STATUSES = ["Shaqaynaya", "Kaydka ku jira", "Dayactir ku jira", "Ciladaysan", "Hawlgab ah"];
  const SERVER_STATUSES = ["Shaqaynaya", "Aan shaqaynayn", "Dayactir ku jira", "Hawlgab ah"];
  const NETWORK_TYPES = ["LAN", "WAN", "WLAN"];
  const NETWORK_STATUSES = ["Shaqaynaya", "Ciladaysan", "Dayactir ku jira", "Aan shaqaynayn"];
  const TICKET_TYPES = ["Computer", "Internet", "Network", "Printer", "Software", "Hardware", "Account", "Qalabka kale"];
  const TICKET_PRIORITIES = ["Hoose", "Dhexdhexaad", "Sare", "Degdeg"];
  const TICKET_STATUSES = ["Cusub", "Sugaya", "Shaqo ka socoto", "La xalliyay", "Xiran"];
  const MAINT_STATUSES = ["Sugaya", "Socda", "Dhammaaday", "Aan la dayactiri karin"];
  const BACKUP_TYPES = ["Buuxa (Full)", "Kordhaya (Incremental)", "Farqi (Differential)"];
  const BACKUP_STATUSES = ["Qorshaysan", "Dhammaaday", "Fashilmay"];
  const EXPENSE_CATEGORIES = [
    "Iibsiga kombiyuutarrada",
    "Iibsiga qalabka",
    "Kharashka software-ka",
    "Kharashka internet-ka",
    "Kharashka dayactirka",
    "Kharashaadka kale"
  ];

  // Inline SVG icons
  const ICONS = {
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    assets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    servers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    networks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m0 0H5v4m7-4h7v4"/></svg>`,
    tickets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2m0 10v2m0-8v2"/></svg>`,
    employees: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a4 4 0 0 1 7 0"/><line x1="15" y1="9" x2="18" y2="9"/><line x1="15" y1="13" x2="18" y2="13"/></svg>`,
    maintenance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    software: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    departments: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h.01M9 13h.01M9 17h.01"/></svg>`,
    finance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    backups: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    "asset-id": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3m-4 4v3"/></svg>`,
    reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
    logs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    notifications: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    chatbot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09c-.658.003-1.25.396-1.51 1z"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6m4-6v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    unlock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`,
    key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
    print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`,
    userPlus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`,
    rotateCcw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
  };

  // Navigation items (18 views + Ka Bax footer button = 19 sidebar items)
  const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard-ka", sub: "Dulmarka guud ee xaaladda IT-ga", group: "Ugu Weyn" },
    { id: "users", label: "Maamulka Isticmaalayaasha", sub: "Diiwaangelinta, xiridda & oggolaanshaha users-ka", group: "Maamulka" },
    { id: "assets", label: "Qalabka IT-ga", sub: "Maamulka kombiyuutarrada, printer-yada & qalabka", group: "Maamulka" },
    { id: "servers", label: "Server-yada", sub: "Diiwaanka server-yada demo-ga ah", group: "Kaabayaasha" },
    { id: "networks", label: "Shabakadaha", sub: "LAN, WAN, WLAN iyo diiwaanka ciladaha", group: "Kaabayaasha" },
    { id: "tickets", label: "IT Support", sub: "Codsiyada caawimaadda & ciladaha IT-ga", group: "Hawlgallada" },
    { id: "employees", label: "Shaqaalaha IT-ga", sub: "Diiwaanka, imaanshaha, fasaxyada & qiimeynta", group: "Hawlgallada" },
    { id: "maintenance", label: "Dayactirka", sub: "Dayactirka qalabka & cusboonaysiinta xaaladda", group: "Hawlgallada" },
    { id: "software", label: "Software-yada", sub: "Rukhsadaha software-ka & digniinaha dhicitaanka", group: "Kaabayaasha" },
    { id: "departments", label: "Waaxyaha", sub: "Waaxaha hay'adda iyo goobaha shaqada", group: "Maamulka" },
    { id: "finance", label: "Maaliyadda IT-ga", sub: "Miisaaniyadda, kharashaadka & jaantusyada", group: "Maamulka" },
    { id: "backups", label: "Kaydinta Xogta", sub: "Diiwaanka demo-ga ee kaydinta xogta", group: "Kaabayaasha" },
    { id: "asset-id", label: "Aqoonsiga Qalabka", sub: "QR Code gaar ah & raadinta Asset ID", group: "Qalabka" },
    { id: "reports", label: "Warbixinnada", sub: "Warbixinno bille, sannadle, daabacaad & CSV", group: "Qalabka" },
    { id: "logs", label: "Taariikhda Hawlaha", sub: "Activity Log – dhammaan dhaqdhaqaaqyada muhiimka ah", group: "Nidaamka" },
    { id: "notifications", label: "Ogeysiisyada", sub: "Digniinaha & ogeysiisyada nidaamka", group: "Nidaamka" },
    { id: "chatbot", label: "Kaaliyaha Demo-ga", sub: "Caawiyaha ereyada ku shaqeeya (Af-Soomaali)", group: "Nidaamka" },
    { id: "settings", label: "Dejinta", sub: "Theme, password, oggolaansho & xogta demo-ga", group: "Nidaamka" }
  ];

  // State
  let db = null;
  let currentUser = null;
  let currentView = "dashboard";
  let confirmCallback = null;
  let chatHistory = [];

  // Module filters & sub-tabs
  const ui = {
    users: { q: "", role: "", status: "", dept: "" },
    assets: { q: "", type: "", status: "", dept: "", assignee: "" },
    servers: { q: "", status: "" },
    networks: { q: "", type: "", status: "", tab: "list" },
    tickets: { q: "", status: "", priority: "", type: "", dept: "", assignee: "" },
    employees: { q: "", status: "", dept: "", tab: "list" },
    maintenance: { q: "", status: "" },
    software: { q: "", status: "" },
    departments: { q: "" },
    finance: { q: "", category: "", from: "", to: "" },
    backups: { q: "", status: "" },
    logs: { q: "", role: "", date: "" },
    notifications: { filter: "all" },
    reports: { type: "assets", q: "", period: "all", from: "", to: "" },
    assetLookup: { id: "" }
  };

  /* =================================================================
     DATE & FORMAT HELPERS
     ================================================================= */
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
  }
  function offsetDateISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function daysBetween(dateStr) {
    if (!dateStr) return 9999;
    const target = new Date(dateStr + "T00:00:00");
    const now = new Date(todayISO() + "T00:00:00");
    return Math.round((target - now) / (1000 * 60 * 60 * 24));
  }
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function money(n) {
    const num = Number(n) || 0;
    return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function initials(name) {
    const parts = String(name || "U").trim().split(/\s+/);
    return (parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "");
  }
  function nextId(list, prefix, pad = 3) {
    let max = 0;
    for (const item of list) {
      const m = String(item.id || "").match(/(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    }
    return `${prefix}-${String(max + 1).padStart(pad, "0")}`;
  }

  function softwareStatus(sw) {
    const d = daysBetween(sw.expiryDate);
    if (d < 0) return "Dhacay";
    if (d <= 30) return "Dhacaya 30 maalmood gudahood";
    return "Firfircoon";
  }

  /* =================================================================
     BADGE HELPERS
     ================================================================= */
  function badge(text, variant = "info", plain = false) {
    return `<span class="badge badge-${variant}${plain ? " badge-plain" : ""}">${esc(text)}</span>`;
  }
  function statusBadge(s) {
    const map = {
      "Firfircoon": "success",
      "Shaqaynaya": "success",
      "La xalliyay": "success",
      "Dhammaaday": "success",
      "Jooga": "success",
      "Kaydka ku jira": "blue",
      "Sugaya": "warning",
      "Qorshaysan": "info",
      "Cusub": "info",
      "Socda": "warning",
      "Shaqo ka socoto": "blue",
      "Dayactir ku jira": "warning",
      "Dhacaya 30 maalmood gudahood": "warning",
      "Fasax": "purple",
      "Xiran": "danger",
      "Aan shaqaynayn": "danger",
      "Ciladaysan": "danger",
      "Dhacay": "danger",
      "Fashilmay": "danger",
      "Maqan": "danger",
      "Shaqada ka tagay": "muted",
      "Hawlgab ah": "muted",
      "Aan la dayactiri karin": "danger"
    };
    return badge(s, map[s] || "muted");
  }
  function priorityBadge(p) {
    const map = { "Hoose": "muted", "Dhexdhexaad": "info", "Sare": "warning", "Degdeg": "danger" };
    return badge(p, map[p] || "muted");
  }

  /* =================================================================
     INITIAL SEED DATA (created ONCE on first load)
     ================================================================= */
  function buildSeedData() {
    const curYear = new Date().getFullYear();
    const curMonth = String(new Date().getMonth() + 1).padStart(2, "0");
    const prevMonthDate = new Date();
    prevMonthDate.setMonth(prevMonthDate.getMonth() - 1);
    const pm = String(prevMonthDate.getMonth() + 1).padStart(2, "0");
    const pmy = prevMonthDate.getFullYear();
    const pm2Date = new Date();
    pm2Date.setMonth(pm2Date.getMonth() - 2);
    const pm2 = String(pm2Date.getMonth() + 1).padStart(2, "0");
    const pm2y = pm2Date.getFullYear();

    return {
      budget: 48000,
      otherUserPermissions: ["dashboard", "tickets", "notifications", "chatbot", "settings"],
      departments: [
        { id: "DEP-001", name: "Maamulka", head: "Cali Maxamed Xasan", location: "Dabaqa 3aad – Xafiiska Guud", status: "Firfircoon" },
        { id: "DEP-002", name: "Xisaabaadka", head: "Fadumo Axmed Nuur", location: "Dabaqa 2aad – Qolka 204", status: "Firfircoon" },
        { id: "DEP-003", name: "HR", head: "Hodan Jaamac Warsame", location: "Dabaqa 2aad – Qolka 208", status: "Firfircoon" },
        { id: "DEP-004", name: "IT", head: "Maxamed Cabdi Yuusuf", location: "Dabaqa 1aad – Xarunta Server-ka", status: "Firfircoon" },
        { id: "DEP-005", name: "Reception", head: "Aamina Siciid Cumar", location: "Dabaqa Hoose – Albaabka Guud", status: "Firfircoon" },
        { id: "DEP-006", name: "Marketing", head: "Cabdiraxmaan Xuseen", location: "Dabaqa 3aad – Qolka 310", status: "Firfircoon" }
      ],
      users: [
        { id: "USR-001", fullName: "Maxamed Cabdi Yuusuf", username: "admin", email: "admin@sysadminpro.demo", phone: "0615000101", department: "IT", role: "System Administrator", password: "4774", status: "Firfircoon", createdAt: "2026-01-05" },
        { id: "USR-002", fullName: "Cali Maxamed Xasan", username: "manager", email: "manager@sysadminpro.demo", phone: "0615000102", department: "IT", role: "IT Manager", password: "4774", status: "Firfircoon", createdAt: "2026-01-12" },
        { id: "USR-003", fullName: "Cabdiqaadir Cumar Cilmi", username: "netadmin", email: "netadmin@sysadminpro.demo", phone: "0615000103", department: "IT", role: "Network Administrator", password: "4774", status: "Firfircoon", createdAt: "2026-01-18" },
        { id: "USR-004", fullName: "Safiyo Maxamuud Geedi", username: "helpdesk", email: "helpdesk@sysadminpro.demo", phone: "0615000104", department: "IT", role: "Help Desk", password: "4774", status: "Firfircoon", createdAt: "2026-02-02" },
        { id: "USR-005", fullName: "Yuusuf Ibraahim Rooble", username: "tech1", email: "tech1@sysadminpro.demo", phone: "0615000105", department: "IT", role: "IT Technician", password: "4774", status: "Firfircoon", createdAt: "2026-02-10" },
        { id: "USR-006", fullName: "Xasan Daahir Faarax", username: "tech2", email: "tech2@sysadminpro.demo", phone: "0615000106", department: "IT", role: "IT Technician", password: "4774", status: "Firfircoon", createdAt: "2026-02-20" },
        { id: "USR-007", fullName: "Fadumo Axmed Nuur", username: "staff1", email: "fadumo@sysadminpro.demo", phone: "0615000107", department: "Xisaabaadka", role: "Staff / Other Users", password: "123", status: "Firfircoon", createdAt: "2026-03-01" },
        { id: "USR-008", fullName: "Hodan Jaamac Warsame", username: "hodan", email: "hodan@sysadminpro.demo", phone: "0615000108", department: "HR", role: "Staff / Other Users", password: "123", status: "Firfircoon", createdAt: "2026-03-14" },
        { id: "USR-009", fullName: "Aamina Siciid Cumar", username: "aamina", email: "aamina@sysadminpro.demo", phone: "0615000109", department: "Reception", role: "Staff / Other Users", password: "123", status: "Firfircoon", createdAt: "2026-04-03" },
        { id: "USR-010", fullName: "Sharmaarke Cabdullaahi", username: "sharmaarke", email: "sharmaarke@sysadminpro.demo", phone: "0615000110", department: "Marketing", role: "Staff / Other Users", password: "123", status: "Xiran", createdAt: "2026-04-18" }
      ],
      employees: [
        { id: "EMP-001", name: "Maxamed Cabdi Yuusuf", phone: "0615000101", email: "maxamed@sysadminpro.demo", department: "IT", position: "System Administrator", specialty: "Linux & Windows Servers", startDate: "2022-03-01", status: "Firfircoon", tasks: "Maamulka guud ee server-yada iyo amniga", attendance: "Jooga", leaves: "4 maalmood hadhay", rating: 5 },
        { id: "EMP-002", name: "Cali Maxamed Xasan", phone: "0615000102", email: "cali@sysadminpro.demo", department: "IT", position: "IT Manager", specialty: "IT Governance & Strategy", startDate: "2021-06-15", status: "Firfircoon", tasks: "Qorshaynta miisaaniyadda iyo warbixinnada", attendance: "Jooga", leaves: "8 maalmood hadhay", rating: 5 },
        { id: "EMP-003", name: "Cabdiqaadir Cumar Cilmi", phone: "0615000103", email: "cabdiqaadir@sysadminpro.demo", department: "IT", position: "Network Administrator", specialty: "Cisco, VLAN & Firewall", startDate: "2023-01-10", status: "Firfircoon", tasks: "Ilaalinta shabakadaha LAN/WAN", attendance: "Jooga", leaves: "6 maalmood hadhay", rating: 4 },
        { id: "EMP-004", name: "Safiyo Maxamuud Geedi", phone: "0615000104", email: "safiyo@sysadminpro.demo", department: "IT", position: "Help Desk Specialist", specialty: "Taageerada Isticmaalayaasha", startDate: "2023-08-20", status: "Firfircoon", tasks: "Diiwaangelinta & xallinta tickets-ka", attendance: "Jooga", leaves: "10 maalmood hadhay", rating: 5 },
        { id: "EMP-005", name: "Yuusuf Ibraahim Rooble", phone: "0615000105", email: "yuusuf@sysadminpro.demo", department: "IT", position: "IT Technician", specialty: "Hardware & Dayactirka", startDate: "2024-02-05", status: "Firfircoon", tasks: "Dayactirka Desktop/Laptop iyo Printers", attendance: "Jooga", leaves: "5 maalmood hadhay", rating: 4 },
        { id: "EMP-006", name: "Xasan Daahir Faarax", phone: "0615000106", email: "xasan@sysadminpro.demo", department: "IT", position: "IT Technician", specialty: "Cabling & UPS Systems", startDate: "2024-05-12", status: "Fasax", tasks: "Rakibidda qalabka iyo fiilooyinka", attendance: "Fasax", leaves: "Ku jira fasax 3 maalmood", rating: 4 },
        { id: "EMP-007", name: "Deeqa Warsame Cali", phone: "0615000117", email: "deeqa@sysadminpro.demo", department: "IT", position: "Database Administrator", specialty: "SQL & Backup Automation", startDate: "2023-11-01", status: "Firfircoon", tasks: "Diiwaanka backup-ka iyo xogta", attendance: "Jooga", leaves: "7 maalmood hadhay", rating: 5 },
        { id: "EMP-008", name: "Bashiir Aadan Maxamed", phone: "0615000118", email: "bashiir@sysadminpro.demo", department: "IT", position: "Security Analyst", specialty: "Access Control & Audits", startDate: "2025-01-15", status: "Firfircoon", tasks: "Kormeerka Activity Logs & amniga", attendance: "Maqan", leaves: "9 maalmood hadhay", rating: 4 }
      ],
      assets: [
        { id: "AST-001", name: "Dell OptiPlex 7090 #1", type: "Desktop Computer", brand: "Dell", model: "OptiPlex 7090", serial: "DL7090-001", department: "Maamulka", location: "Dabaqa 3aad", assignee: "Cali Maxamed Xasan", purchaseDate: "2024-02-10", price: 950, status: "Shaqaynaya", notes: "Intel i7, 16GB RAM, 512GB SSD", history: [{ date: "2024-02-10", action: "Qalabka waa la diiwaangeliyay" }, { date: "2024-02-12", action: "Waxaa loo xilsaaray Cali Maxamed Xasan" }] },
        { id: "AST-002", name: "Dell OptiPlex 7090 #2", type: "Desktop Computer", brand: "Dell", model: "OptiPlex 7090", serial: "DL7090-002", department: "Xisaabaadka", location: "Qolka 204", assignee: "Fadumo Axmed Nuur", purchaseDate: "2024-02-10", price: 950, status: "Shaqaynaya", notes: "Xisaabaadka guud", history: [{ date: "2024-02-10", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-003", name: "HP ProDesk 400 G7", type: "Desktop Computer", brand: "HP", model: "ProDesk 400", serial: "HP400-003", department: "Reception", location: "Albaabka Guud", assignee: "Aamina Siciid Cumar", purchaseDate: "2023-09-04", price: 780, status: "Shaqaynaya", notes: "Nidaamka soo dhaweynta", history: [{ date: "2023-09-04", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-004", name: "Lenovo ThinkPad T14 #1", type: "Laptop", brand: "Lenovo", model: "ThinkPad T14", serial: "LNV-T14-04", department: "IT", location: "Xarunta IT", assignee: "Maxamed Cabdi Yuusuf", purchaseDate: "2025-01-20", price: 1350, status: "Shaqaynaya", notes: "Laptop-ka maamulaha system-ka", history: [{ date: "2025-01-20", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-005", name: "HP EliteBook 840 G9", type: "Laptop", brand: "HP", model: "EliteBook 840", serial: "HPEB-005", department: "HR", location: "Qolka 208", assignee: "Hodan Jaamac Warsame", purchaseDate: "2024-07-14", price: 1220, status: "Shaqaynaya", notes: "Kulan iyo xogta shaqaalaha", history: [{ date: "2024-07-14", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-006", name: "MacBook Pro 14", type: "Laptop", brand: "Apple", model: "M3 Pro 14", serial: "APMBP-006", department: "Marketing", location: "Qolka 310", assignee: "Cabdiraxmaan Xuseen", purchaseDate: "2025-03-01", price: 1980, status: "Dayactir ku jira", notes: "Shaashadda ayaa cillad yar qabta", history: [{ date: "2025-03-01", action: "Qalabka waa la diiwaangeliyay" }, { date: offsetDateISO(-3), action: "Loo diray dayactir (MNT-002)" }] },
        { id: "AST-007", name: "HP LaserJet Pro M404", type: "Printer", brand: "HP", model: "M404dn", serial: "HPLJ-007", department: "Xisaabaadka", location: "Qolka 204", assignee: "", purchaseDate: "2023-11-12", price: 420, status: "Ciladaysan", notes: "Warqadaha ayuu xannibayaa", history: [{ date: "2023-11-12", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-008", name: "Canon imageRUNNER 2625", type: "Printer", brand: "Canon", model: "2625i", serial: "CNIR-008", department: "Maamulka", location: "Dabaqa 3aad", assignee: "", purchaseDate: "2024-04-02", price: 1650, status: "Shaqaynaya", notes: "Printer-ka dhexe ee hay'adda", history: [{ date: "2024-04-02", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-009", name: "Cisco ISR 4331 Router", type: "Router", brand: "Cisco", model: "ISR 4331", serial: "CSC-R-009", department: "IT", location: "Qolka Server-ka", assignee: "Cabdiqaadir Cumar Cilmi", purchaseDate: "2023-05-19", price: 1450, status: "Shaqaynaya", notes: "Router-ka weyn ee WAN", history: [{ date: "2023-05-19", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-010", name: "MikroTik RB4011", type: "Router", brand: "MikroTik", model: "RB4011iGS+", serial: "MKT-010", department: "IT", location: "Dabaqa 2aad", assignee: "Cabdiqaadir Cumar Cilmi", purchaseDate: "2024-08-21", price: 320, status: "Shaqaynaya", notes: "Router-ka laanta 2aad", history: [{ date: "2024-08-21", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-011", name: "Cisco Catalyst 2960-X", type: "Switch", brand: "Cisco", model: "2960X-48TS", serial: "CSC-SW-011", department: "IT", location: "Qolka Server-ka", assignee: "Cabdiqaadir Cumar Cilmi", purchaseDate: "2023-05-19", price: 1100, status: "Shaqaynaya", notes: "Switch-ka dhexe 48-port", history: [{ date: "2023-05-19", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-012", name: "TP-Link JetStream 24P", type: "Switch", brand: "TP-Link", model: "TL-SG3428", serial: "TPL-SW-012", department: "Marketing", location: "Qolka 310", assignee: "", purchaseDate: "2024-06-15", price: 290, status: "Kaydka ku jira", notes: "Switch kayd ah", history: [{ date: "2024-06-15", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-013", name: "Dell PowerEdge R750", type: "Server", brand: "Dell", model: "PowerEdge R750", serial: "DLPE-013", department: "IT", location: "Rack A – U2", assignee: "Maxamed Cabdi Yuusuf", purchaseDate: "2024-01-08", price: 4800, status: "Shaqaynaya", notes: "Server-ka koowaad ee xogta", history: [{ date: "2024-01-08", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-014", name: "Dell UltraSharp 27\"", type: "Monitor", brand: "Dell", model: "U2723QE", serial: "DLMN-014", department: "IT", location: "Xarunta IT", assignee: "Yuusuf Ibraahim Rooble", purchaseDate: "2024-09-10", price: 480, status: "Shaqaynaya", notes: "4K IPS monitor", history: [{ date: "2024-09-10", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-015", name: "LG 24\" IPS Monitor", type: "Monitor", brand: "LG", model: "24MP400", serial: "LGMN-015", department: "HR", location: "Qolka 208", assignee: "Hodan Jaamac Warsame", purchaseDate: "2023-07-02", price: 180, status: "Dayactir ku jira", notes: "Midabka shaashadda ayaa daciifay", history: [{ date: "2023-07-02", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-016", name: "Logitech MK850 Keyboard", type: "Keyboard", brand: "Logitech", model: "MK850", serial: "LGKB-016", department: "Maamulka", location: "Dabaqa 3aad", assignee: "Cali Maxamed Xasan", purchaseDate: "2025-02-01", price: 95, status: "Shaqaynaya", notes: "Wireless ergonomic", history: [{ date: "2025-02-01", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-017", name: "Logitech MX Master 3S", type: "Mouse", brand: "Logitech", model: "MX3S", serial: "LGMX-017", department: "Marketing", location: "Qolka 310", assignee: "Cabdiraxmaan Xuseen", purchaseDate: "2025-02-11", price: 105, status: "Shaqaynaya", notes: "Mouse naqshadeynta", history: [{ date: "2025-02-11", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-018", name: "APC Smart-UPS 3000VA", type: "UPS", brand: "APC", model: "SMT3000", serial: "APC-UPS-018", department: "IT", location: "Qolka Server-ka", assignee: "Xasan Daahir Faarax", purchaseDate: "2023-10-05", price: 1150, status: "Shaqaynaya", notes: "Koronto kaydiye server-yada", history: [{ date: "2023-10-05", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-019", name: "Epson EB-FH52 Projector", type: "Projector", brand: "Epson", model: "EB-FH52", serial: "EPS-PRJ-019", department: "Maamulka", location: "Qolka Shirarka", assignee: "", purchaseDate: "2022-12-01", price: 790, status: "Dayactir ku jira", notes: "Laambaddu way dhammaatay", history: [{ date: "2022-12-01", action: "Qalabka waa la diiwaangeliyay" }] },
        { id: "AST-020", name: "Dell Optiplex 3050 (Duug)", type: "Desktop Computer", brand: "Dell", model: "OptiPlex 3050", serial: "DL3050-020", department: "IT", location: "Kaydka IT", assignee: "", purchaseDate: "2019-04-12", price: 540, status: "Hawlgab ah", notes: "Waxaa loo diyaariyay in laga saaro isticmaalka", history: [{ date: "2019-04-12", action: "Qalabka waa la diiwaangeliyay" }, { date: "2026-01-15", action: "Loo calaamadeeyay Hawlgab ah" }] }
      ],
      servers: [
        { id: "SRV-001", name: "SAP-DC-01 (Domain Controller)", type: "Active Directory / Auth", ip: "192.168.10.10", os: "Windows Server 2022", location: "Rack A – U1", ram: "64 GB", storage: "2 TB NVMe RAID1", cpu: "Intel Xeon Gold 16-Core", owner: "Maxamed Cabdi Yuusuf", registeredAt: "2024-01-10", status: "Shaqaynaya", lastMaintenance: offsetDateISO(-18) },
        { id: "SRV-002", name: "SAP-DB-01 (Database Server)", type: "Database Server", ip: "192.168.10.20", os: "Ubuntu Server 24.04 LTS", location: "Rack A – U2", ram: "128 GB", storage: "8 TB SSD RAID10", cpu: "AMD EPYC 24-Core", owner: "Deeqa Warsame Cali", registeredAt: "2024-01-15", status: "Shaqaynaya", lastMaintenance: offsetDateISO(-10) },
        { id: "SRV-003", name: "SAP-WEB-01 (Web Portal)", type: "Web / App Server", ip: "192.168.10.30", os: "Ubuntu Server 24.04 LTS", location: "Rack A – U3", ram: "32 GB", storage: "1 TB SSD", cpu: "Intel Xeon Silver 8-Core", owner: "Maxamed Cabdi Yuusuf", registeredAt: "2024-03-05", status: "Shaqaynaya", lastMaintenance: offsetDateISO(-25) },
        { id: "SRV-004", name: "SAP-MAIL-01 (Mail Relay)", type: "Email Server", ip: "192.168.10.40", os: "Debian 12", location: "Rack B – U1", ram: "32 GB", storage: "2 TB HDD RAID1", cpu: "Intel Xeon E-2388G", owner: "Cabdiqaadir Cumar Cilmi", registeredAt: "2023-11-22", status: "Dayactir ku jira", lastMaintenance: offsetDateISO(-2) },
        { id: "SRV-005", name: "SAP-BKP-01 (Backup Node)", type: "Backup Storage", ip: "192.168.10.50", os: "Proxmox Backup OS", location: "Rack B – U4", ram: "64 GB", storage: "24 TB HDD RAID6", cpu: "Intel Xeon Silver 12-Core", owner: "Deeqa Warsame Cali", registeredAt: "2023-08-14", status: "Aan shaqaynayn", lastMaintenance: offsetDateISO(-40) }
      ],
      networks: [
        { id: "NET-001", name: "HQ Core LAN", type: "LAN", ip: "192.168.10.0", subnet: "255.255.255.0", gateway: "192.168.10.1", router: "Cisco ISR 4331", switch: "Cisco Catalyst 2960-X", location: "Qolka Server-ka", status: "Shaqaynaya", owner: "Cabdiqaadir Cumar Cilmi" },
        { id: "NET-002", name: "Staff Office LAN", type: "LAN", ip: "192.168.20.0", subnet: "255.255.255.0", gateway: "192.168.20.1", router: "MikroTik RB4011", switch: "Cisco Catalyst 2960-X", location: "Dabaqa 2aad & 3aad", status: "Shaqaynaya", owner: "Cabdiqaadir Cumar Cilmi" },
        { id: "NET-003", name: "ISP Primary WAN", type: "WAN", ip: "197.220.44.12", subnet: "255.255.255.252", gateway: "197.220.44.9", router: "Cisco ISR 4331", switch: "Direct Fiber", location: "Qolka Server-ka", status: "Shaqaynaya", owner: "Maxamed Cabdi Yuusuf" },
        { id: "NET-004", name: "Corp Staff Wi-Fi", type: "WLAN", ip: "192.168.40.0", subnet: "255.255.255.0", gateway: "192.168.40.1", router: "MikroTik RB4011", switch: "UniFi Switch 24", location: "Dhammaan Dabaqyada", status: "Shaqaynaya", owner: "Cabdiqaadir Cumar Cilmi" },
        { id: "NET-005", name: "Guest Wi-Fi VLAN", type: "WLAN", ip: "172.16.50.0", subnet: "255.255.255.0", gateway: "172.16.50.1", router: "MikroTik RB4011", switch: "TP-Link JetStream 24P", location: "Reception & Shirarka", status: "Dayactir ku jira", owner: "Xasan Daahir Faarax" }
      ],
      networkFaults: [
        { id: "NFL-001", networkId: "NET-005", title: "Xawaaraha Guest Wi-Fi oo hoos u dhacay", date: offsetDateISO(-2), status: "Socda", reportedBy: "Aamina Siciid Cumar", notes: "Access Point-ka Reception-ka ayaa dib u dejin u baahan." },
        { id: "NFL-002", networkId: "NET-003", title: "Go'itaan kooban oo Fiber ah (15 daqiiqo)", date: offsetDateISO(-12), status: "La xalliyay", reportedBy: "Cabdiqaadir Cumar Cilmi", notes: "ISP-ga ayaa xalliyay cilladda bannaanka." }
      ],
      tickets: [
        { id: "TKT-001", requester: "Fadumo Axmed Nuur", department: "Xisaabaadka", title: "Printer-ka M404 warqadaha ayuu xannibayaa", description: "Mar kasta oo aan daabaco in ka badan 5 bog wuu istaagaa.", type: "Printer", date: offsetDateISO(-1), priority: "Sare", assignee: "Yuusuf Ibraahim Rooble", status: "Cusub" },
        { id: "TKT-002", requester: "Cabdiraxmaan Xuseen", department: "Marketing", title: "Shaashadda MacBook-ga oo libiqsanaysa", description: "Marka brightness-ka la kordhiyo khad ayaa soo baxa.", type: "Hardware", date: offsetDateISO(-3), priority: "Sare", assignee: "Yuusuf Ibraahim Rooble", status: "Shaqo ka socoto" },
        { id: "TKT-003", requester: "Aamina Siciid Cumar", department: "Reception", title: "Wi-Fi-ga martida oo aad u gaabinaya", description: "Martidu ma furi karaan email-ka iyo bogagga caadiga ah.", type: "Internet", date: offsetDateISO(-2), priority: "Dhexdhexaad", assignee: "Cabdiqaadir Cumar Cilmi", status: "Shaqo ka socoto" },
        { id: "TKT-004", requester: "Hodan Jaamac Warsame", department: "HR", title: "Excel ma furmayo – digniin license", description: "Fariin activation required ayaa soo baxaysa.", type: "Software", date: offsetDateISO(-1), priority: "Dhexdhexaad", assignee: "Safiyo Maxamuud Geedi", status: "Sugaya" },
        { id: "TKT-005", requester: "Sharmaarke Cabdullaahi", department: "Marketing", title: "Account-ka system-ka wuu xiran yahay", description: "Ma geli karo nidaamka, fadlan dib u hubiya.", type: "Account", date: offsetDateISO(-4), priority: "Hoose", assignee: "Maxamed Cabdi Yuusuf", status: "Sugaya" },
        { id: "TKT-006", requester: "Cali Maxamed Xasan", department: "Maamulka", title: "Projector-ka qolka shirarka ma shaqaynayo", description: "Laambaddu ma shidmayso shirka subaxnimada kahor.", type: "Hardware", date: offsetDateISO(0), priority: "Degdeg", assignee: "Yuusuf Ibraahim Rooble", status: "Cusub" },
        { id: "TKT-007", requester: "Fadumo Axmed Nuur", department: "Xisaabaadka", title: "Kombiyuutarka si tartiib ah ayuu u shaqaynayaa", description: "App-ka xisaabaadka wuxuu qaataa waqti dheer.", type: "Computer", date: offsetDateISO(-7), priority: "Hoose", assignee: "Safiyo Maxamuud Geedi", status: "La xalliyay" },
        { id: "TKT-008", requester: "Hodan Jaamac Warsame", department: "HR", title: "Khariidadda shabakadda Shared Drive ma muuqato", description: "Folder-kii HR kuma xirna kombiyuutarka cusub.", type: "Network", date: offsetDateISO(-9), priority: "Dhexdhexaad", assignee: "Cabdiqaadir Cumar Cilmi", status: "La xalliyay" },
        { id: "TKT-009", requester: "Aamina Siciid Cumar", department: "Reception", title: "Ku darista Scanner cusub", description: "Fadlan ku xir scanner-ka kombiyuutarka Reception-ka.", type: "Qalabka kale", date: offsetDateISO(-14), priority: "Hoose", assignee: "Xasan Daahir Faarax", status: "Xiran" },
        { id: "TKT-010", requester: "Cali Maxamed Xasan", department: "Maamulka", title: "Email server-ka oo gaabinaya", description: "Farriimaha dibadda u baxaya way daahayaan.", type: "Network", date: offsetDateISO(-1), priority: "Degdeg", assignee: "Maxamed Cabdi Yuusuf", status: "Shaqo ka socoto" }
      ],
      maintenance: [
        { id: "MNT-001", assetId: "AST-007", assetName: "HP LaserJet Pro M404", issue: "Warqad xannib ah & roller duug ah", date: offsetDateISO(0), tech: "Yuusuf Ibraahim Rooble", cost: 85, parts: "Pickup Roller Kit", status: "Sugaya", nextDate: offsetDateISO(90), notes: "Waxaa la sugayaa qaybta beddelka." },
        { id: "MNT-002", assetId: "AST-006", assetName: "MacBook Pro 14", issue: "Shaashadda oo libiqsanaysa", date: offsetDateISO(-3), tech: "Yuusuf Ibraahim Rooble", cost: 340, parts: "Display Flex Cable", status: "Socda", nextDate: offsetDateISO(180), notes: "Baaritaanka gudaha ayaa socda." },
        { id: "MNT-003", assetId: "AST-015", assetName: "LG 24\" IPS Monitor", issue: "Midabka shaashadda oo daciifay", date: offsetDateISO(-5), tech: "Xasan Daahir Faarax", cost: 60, parts: "Power Capacitor", status: "Socda", nextDate: offsetDateISO(120), notes: "Qiimeynta korontada shaashadda." },
        { id: "MNT-004", assetId: "AST-019", assetName: "Epson EB-FH52 Projector", issue: "Laambadda oo dhammaatay", date: offsetDateISO(-1), tech: "Yuusuf Ibraahim Rooble", cost: 165, parts: "ELPLP97 Lamp", status: "Sugaya", nextDate: offsetDateISO(150), notes: "Laambad cusub ayaa la dalbay." },
        { id: "MNT-005", assetId: "AST-001", assetName: "Dell OptiPlex 7090 #1", issue: "Nadiifin & cusboonaysiin SSD", date: offsetDateISO(-20), tech: "Yuusuf Ibraahim Rooble", cost: 120, parts: "Thermal Paste + 512GB NVMe", status: "Dhammaaday", nextDate: offsetDateISO(160), notes: "Si guul leh ayaa loo dhammeeyay." }
      ],
      software: [
        { id: "SW-001", name: "Microsoft 365 Business", version: "2026", type: "Office Suite", installedOn: "20 kombiyuutar", licenses: 25, purchaseDate: offsetDateISO(-350), expiryDate: offsetDateISO(15), cost: 2400, owner: "Cali Maxamed Xasan" },
        { id: "SW-002", name: "ESET Endpoint Security", version: "11.2", type: "Antivirus / Security", installedOn: "Dhammaan Desktop & Laptops", licenses: 30, purchaseDate: offsetDateISO(-345), expiryDate: offsetDateISO(20), cost: 1150, owner: "Maxamed Cabdi Yuusuf" },
        { id: "SW-003", name: "Windows Server 2022 Std", version: "21H2", type: "Operating System", installedOn: "SAP-DC-01", licenses: 2, purchaseDate: "2024-01-10", expiryDate: offsetDateISO(420), cost: 1800, owner: "Maxamed Cabdi Yuusuf" },
        { id: "SW-004", name: "Adobe Creative Cloud", version: "2026", type: "Design", installedOn: "Marketing MacBook", licenses: 3, purchaseDate: offsetDateISO(-380), expiryDate: offsetDateISO(-15), cost: 980, owner: "Cabdiraxmaan Xuseen" },
        { id: "SW-005", name: "QuickBooks Enterprise", version: "24.0", type: "Xisaabaad", installedOn: "Xisaabaadka PCs", licenses: 5, purchaseDate: offsetDateISO(-200), expiryDate: offsetDateISO(165), cost: 1450, owner: "Fadumo Axmed Nuur" },
        { id: "SW-006", name: "Veeam Backup & Repl.", version: "12.1", type: "Backup", installedOn: "SAP-BKP-01", licenses: 1, purchaseDate: offsetDateISO(-360), expiryDate: offsetDateISO(5), cost: 1200, owner: "Deeqa Warsame Cali" },
        { id: "SW-007", name: "Cisco AnyConnect VPN", version: "4.10", type: "Networking / VPN", installedOn: "Laptops-ka maamulka", licenses: 15, purchaseDate: offsetDateISO(-150), expiryDate: offsetDateISO(215), cost: 640, owner: "Cabdiqaadir Cumar Cilmi" },
        { id: "SW-008", name: "Zoom Pro Workplace", version: "6.2", type: "Shirarka / Communication", installedOn: "Maamulka & HR", licenses: 10, purchaseDate: offsetDateISO(-400), expiryDate: offsetDateISO(-5), cost: 720, owner: "Hodan Jaamac Warsame" },
        { id: "SW-009", name: "SQL Server Standard", version: "2022", type: "Database", installedOn: "SAP-DB-01", licenses: 1, purchaseDate: "2024-02-15", expiryDate: offsetDateISO(300), cost: 2900, owner: "Deeqa Warsame Cali" },
        { id: "SW-010", name: "AutoCAD LT", version: "2025", type: "Engineering / CAD", installedOn: "Xarunta IT", licenses: 2, purchaseDate: offsetDateISO(-100), expiryDate: offsetDateISO(265), cost: 850, owner: "Yuusuf Ibraahim Rooble" }
      ],
      expenses: [
        { id: "EXP-001", name: "Kharashka Internet-ka Fiber (Bishan)", category: "Kharashka internet-ka", amount: 850, date: `${curYear}-${curMonth}-02`, recordedBy: "Cali Maxamed Xasan", notes: "Adeegga ISP-ga ugu weyn." },
        { id: "EXP-002", name: "Dayactirka MacBook Pro & Qalab", category: "Kharashka dayactirka", amount: 340, date: `${curYear}-${curMonth}-06`, recordedBy: "Yuusuf Ibraahim Rooble", notes: "Display cable iyo baaritaan." },
        { id: "EXP-003", name: "Iibsiga 2 Monitor Dell 27\"", category: "Iibsiga qalabka", amount: 960, date: `${curYear}-${curMonth}-11`, recordedBy: "Cali Maxamed Xasan", notes: "Xarunta IT iyo Maamulka." },
        { id: "EXP-004", name: "Cusboonaysiinta Software Security", category: "Kharashka software-ka", amount: 1150, date: `${pmy}-${pm}-15`, recordedBy: "Maxamed Cabdi Yuusuf", notes: "Rukhsadda antivirus-ka." },
        { id: "EXP-005", name: "Iibsiga 3 Desktop OptiPlex", category: "Iibsiga kombiyuutarrada", amount: 2850, date: `${pmy}-${pm}-08`, recordedBy: "Cali Maxamed Xasan", notes: "Waaxda Xisaabaadka & HR." },
        { id: "EXP-006", name: "Internet-ka Fiber (Bishii hore)", category: "Kharashka internet-ka", amount: 850, date: `${pmy}-${pm}-02`, recordedBy: "Cali Maxamed Xasan", notes: "Biilka bisha hore." },
        { id: "EXP-007", name: "Kharashka Microsoft 365", category: "Kharashka software-ka", amount: 2400, date: `${pm2y}-${pm2}-20`, recordedBy: "Maxamed Cabdi Yuusuf", notes: "Sannadle demo license." },
        { id: "EXP-008", name: "Fiilooyin, Patch Panels & UPS", category: "Iibsiga qalabka", amount: 640, date: `${pm2y}-${pm2}-12`, recordedBy: "Xasan Daahir Faarax", notes: "Qolka server-ka." },
        { id: "EXP-009", name: "Tababarka Amniga IT-ga", category: "Kharashaadka kale", amount: 450, date: `${curYear}-${curMonth}-14`, recordedBy: "Cali Maxamed Xasan", notes: "Aqoon-isweydaarsi shaqaale." }
      ],
      backups: [
        { id: "BKP-001", name: "DB Maalinle Ah – Full", system: "SAP-DB-01", type: "Buuxa (Full)", date: offsetDateISO(-1), owner: "Deeqa Warsame Cali", status: "Dhammaaday", notes: "Tijaabo demo ah – size 42 GB." },
        { id: "BKP-002", name: "Web Portal Incremental", system: "SAP-WEB-01", type: "Kordhaya (Incremental)", date: offsetDateISO(0), owner: "Maxamed Cabdi Yuusuf", status: "Qorshaysan", notes: "Waxaa loo qorsheeyay 23:00." },
        { id: "BKP-003", name: "Domain Controller Snapshot", system: "SAP-DC-01", type: "Buuxa (Full)", date: offsetDateISO(-3), owner: "Maxamed Cabdi Yuusuf", status: "Dhammaaday", notes: "AD configuration waa la kaydiyay." },
        { id: "BKP-004", name: "Mail Server Weekly Backup", system: "SAP-MAIL-01", type: "Farqi (Differential)", date: offsetDateISO(-2), owner: "Cabdiqaadir Cumar Cilmi", status: "Fashilmay", notes: "Server-ku wuxuu ku jiray dayactir." },
        { id: "BKP-005", name: "Archive Biloodkii", system: "SAP-BKP-01", type: "Buuxa (Full)", date: offsetDateISO(5), owner: "Deeqa Warsame Cali", status: "Qorshaysan", notes: "Waxaa la sugayaa dib u kicinta SAP-BKP-01." }
      ],
      notifications: [
        { id: "NTF-001", title: "Server aan shaqaynayn", message: "Server-ka SAP-BKP-01 wuxuu ku jiraa xaaladda Aan shaqaynayn.", type: "danger", date: offsetDateISO(0), read: false, link: "servers" },
        { id: "NTF-002", title: "Codsi Degdeg ah (TKT-006)", message: "Projector-ka qolka shirarka ma shaqaynayo – fadlan si degdeg ah u hubi.", type: "danger", date: offsetDateISO(0), read: false, link: "tickets" },
        { id: "NTF-003", title: "Software rukhsaddiisu dhacayso", message: "Veeam Backup & Repl. waxay ku dhacaysaa 5 maalmood gudahood.", type: "warning", date: offsetDateISO(0), read: false, link: "software" },
        { id: "NTF-004", title: "Software rukhsaddiisu dhacday", message: "Adobe Creative Cloud iyo Zoom Pro rukhsaddoodii way dhacday.", type: "danger", date: offsetDateISO(-1), read: false, link: "software" },
        { id: "NTF-005", title: "Qalab ciladaysan", message: "HP LaserJet Pro M404 (AST-007) waa ciladaysan yahay.", type: "warning", date: offsetDateISO(-1), read: false, link: "assets" },
        { id: "NTF-006", title: "Account la xiray", message: "Account-ka user-ka sharmaarke waa la xiray.", type: "info", date: offsetDateISO(-4), read: true, link: "users" }
      ],
      logs: [
        { id: "LOG-001", user: "Maxamed Cabdi Yuusuf", role: "System Administrator", action: "Nidaamka SysAdmin Pro ayaa lagu bilaabay xogta tijaabada ah.", date: offsetDateISO(-5), time: "08:30:00" },
        { id: "LOG-002", user: "Maxamed Cabdi Yuusuf", role: "System Administrator", action: "Account-ka user-ka sharmaarke waa la xiray.", date: offsetDateISO(-4), time: "10:12:45" },
        { id: "LOG-003", user: "Yuusuf Ibraahim Rooble", role: "IT Technician", action: "Dayactirka MNT-005 (AST-001) si guul leh ayaa loo dhammeeyay.", date: offsetDateISO(-3), time: "14:25:10" },
        { id: "LOG-004", user: "Safiyo Maxamuud Geedi", role: "Help Desk", action: "Ticket cusub TKT-006 ayaa loo diiwaangeliyay Maamulka.", date: offsetDateISO(0), time: "08:05:19" }
      ]
    };
  }

  /* =================================================================
     PERSISTENCE & LOGGING
     ================================================================= */
  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.users)) return parsed;
      }
    } catch (_) { /* ignore corrupted storage */ }
    const seed = buildSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
  function saveDB() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (err) {
      toast("Kaydinta browser-ka way buuxsantay ama waa la xannibay.", "danger");
    }
  }

  function addLog(action) {
    const actor = currentUser || { fullName: "System", role: "System" };
    db.logs.unshift({
      id: nextId(db.logs, "LOG"),
      user: actor.fullName,
      role: actor.role,
      action,
      date: todayISO(),
      time: nowTime()
    });
    if (db.logs.length > 500) db.logs.length = 500;
    saveDB();
  }

  function addNotification(title, message, type = "info", link = "dashboard") {
    db.notifications.unshift({
      id: nextId(db.notifications, "NTF"),
      title,
      message,
      type,
      date: todayISO(),
      read: false,
      link
    });
    saveDB();
    updateNotifBadges();
  }

  /* =================================================================
     ACCESS CONTROL (RBAC)
     ================================================================= */
  function allowedViewsFor(user) {
    if (!user) return [];
    switch (user.role) {
      case "System Administrator":
        return NAV_ITEMS.map(n => n.id);
      case "IT Manager":
        return ["dashboard", "reports", "assets", "employees", "tickets", "maintenance", "departments", "finance", "asset-id", "logs", "notifications", "chatbot", "settings"];
      case "Network Administrator":
        return ["dashboard", "networks", "servers", "assets", "backups", "asset-id", "notifications", "chatbot", "settings"];
      case "Help Desk":
        return ["dashboard", "tickets", "asset-id", "notifications", "chatbot", "settings"];
      case "IT Technician":
        return ["dashboard", "assets", "maintenance", "tickets", "asset-id", "notifications", "chatbot", "settings"];
      case "Staff / Other Users":
      default: {
        const list = Array.isArray(user.customPermissions) && user.customPermissions.length
          ? user.customPermissions
          : (db.otherUserPermissions || ["dashboard", "tickets", "notifications", "chatbot", "settings"]);
        return [...new Set([...list, "settings"])];
      }
    }
  }
  function canAccess(viewId) {
    if (!currentUser) return false;
    return allowedViewsFor(currentUser).includes(viewId);
  }
  function isAdmin() {
    return currentUser && currentUser.role === "System Administrator";
  }
  function canManageRole(allowedRoles) {
    if (!currentUser) return false;
    return currentUser.role === "System Administrator" || allowedRoles.includes(currentUser.role);
  }

  /* =================================================================
     THEME, TOAST, MODAL, CONFIRM
     ================================================================= */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    const loginLabel = document.getElementById("login-theme-label");
    if (sun && moon) {
      sun.classList.toggle("hidden", theme === "light");
      moon.classList.toggle("hidden", theme !== "light");
    }
    if (loginLabel) loginLabel.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    if (currentUser && (currentView === "dashboard" || currentView === "finance")) {
      renderCurrentView();
    }
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  function toast(message, type = "info") {
    const c = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${esc(message)}</span>`;
    c.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";
      el.style.transition = "0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  function openModal(title, bodyHTML, footerHTML = "", sizeClass = "") {
    const overlay = document.getElementById("modal-overlay");
    const dialog = document.getElementById("modal-dialog");
    dialog.className = "modal-dialog" + (sizeClass ? " " + sizeClass : "");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHTML;
    const footer = document.getElementById("modal-footer");
    if (footerHTML) {
      footer.innerHTML = footerHTML;
      footer.classList.remove("hidden");
    } else {
      footer.innerHTML = "";
      footer.classList.add("hidden");
    }
    overlay.classList.remove("hidden");
    bindPasswordToggles(overlay);
  }
  function closeModal() {
    document.getElementById("modal-overlay").classList.add("hidden");
  }
  function askConfirm(message, onOk, title = "Xaqiiji Hawsha") {
    confirmCallback = onOk;
    document.getElementById("confirm-title").textContent = title;
    document.getElementById("confirm-message").textContent = message;
    document.getElementById("confirm-overlay").classList.remove("hidden");
  }
  function closeConfirm() {
    document.getElementById("confirm-overlay").classList.add("hidden");
    confirmCallback = null;
  }

  function bindPasswordToggles(root = document) {
    root.querySelectorAll(".toggle-pw-btn").forEach(btn => {
      btn.onclick = () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        input.type = input.type === "password" ? "text" : "password";
      };
    });
  }

  /* =================================================================
     AUTH (LOGIN / LOGOUT)
     ================================================================= */
  function showLogin() {
    document.getElementById("login-screen").classList.remove("hidden");
    document.getElementById("app-shell").classList.add("hidden");
    document.getElementById("login-error").classList.add("hidden");
    document.getElementById("login-password").value = "";
  }
  function showApp() {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    document.getElementById("topbar-user-name").textContent = currentUser.fullName;
    document.getElementById("topbar-user-role").textContent = currentUser.role;
    document.getElementById("topbar-user-avatar").textContent = initials(currentUser.fullName).toUpperCase();
    renderSidebar();
    updateNotifBadges();
    navigate(canAccess(currentView) ? currentView : "dashboard");
  }

  function handleLogin(e) {
    e.preventDefault();
    const errBox = document.getElementById("login-error");
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    if (!username || !password) {
      errBox.textContent = MSG.REQUIRED;
      errBox.classList.remove("hidden");
      return;
    }
    const user = db.users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user || user.password !== password) {
      errBox.textContent = "Username ama password waa khalad. Fadlan dib u hubi.";
      errBox.classList.remove("hidden");
      return;
    }
    if (user.status === "Xiran") {
      errBox.textContent = "Account-kan waa xiran yahay. Fadlan la xiriir System Administrator-ka.";
      errBox.classList.remove("hidden");
      return;
    }
    currentUser = user;
    localStorage.setItem(SESSION_KEY, user.id);
    currentView = "dashboard";
    errBox.classList.add("hidden");
    addLog(`User-ka (${user.username}) ayaa galay system-ka.`);
    toast(`Ku soo dhowow, ${user.fullName}!`, "success");
    showApp();
  }

  function handleLogout() {
    if (currentUser) {
      addLog(`User-ka (${currentUser.username}) ayaa ka baxay system-ka.`);
    }
    currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    document.getElementById("app-shell").classList.remove("sidebar-open");
    showLogin();
    toast("Si nabad ah ayaad uga baxday system-ka.", "info");
  }

  /* =================================================================
     SIDEBAR, NAVIGATION & BADGES
     ================================================================= */
  function unreadCount() {
    return db.notifications.filter(n => !n.read).length;
  }
  function openTicketsCount() {
    return db.tickets.filter(t => !["La xalliyay", "Xiran"].includes(t.status)).length;
  }
  function updateNotifBadges() {
    const cnt = unreadCount();
    const topBadge = document.getElementById("topbar-notif-badge");
    if (topBadge) {
      topBadge.textContent = cnt > 99 ? "99+" : String(cnt);
      topBadge.classList.toggle("hidden", cnt === 0);
    }
    const sbNotif = document.getElementById("sb-badge-notifications");
    if (sbNotif) {
      sbNotif.textContent = String(cnt);
      sbNotif.classList.toggle("hidden", cnt === 0);
    }
    const sbTkt = document.getElementById("sb-badge-tickets");
    if (sbTkt) {
      const tc = openTicketsCount();
      sbTkt.textContent = String(tc);
      sbTkt.classList.toggle("hidden", tc === 0);
    }
  }

  function renderSidebar() {
    const nav = document.getElementById("sidebar-nav");
    const allowed = allowedViewsFor(currentUser);
    let lastGroup = "";
    let html = "";
    for (const item of NAV_ITEMS) {
      if (!allowed.includes(item.id)) continue;
      if (item.group !== lastGroup) {
        html += `<div class="nav-section-label">${esc(item.group)}</div>`;
        lastGroup = item.group;
      }
      let extra = "";
      if (item.id === "notifications") {
        const c = unreadCount();
        extra = `<span id="sb-badge-notifications" class="nav-badge${c ? "" : " hidden"}">${c}</span>`;
      } else if (item.id === "tickets") {
        const c = openTicketsCount();
        extra = `<span id="sb-badge-tickets" class="nav-badge cyan${c ? "" : " hidden"}">${c}</span>`;
      }
      html += `
        <button type="button" class="nav-item${currentView === item.id ? " active" : ""}" data-nav="${item.id}">
          ${ICONS[item.id] || ICONS.dashboard}
          <span>${esc(item.label)}</span>
          ${extra}
        </button>`;
    }
    nav.innerHTML = html;
    nav.querySelectorAll("[data-nav]").forEach(btn => {
      btn.onclick = () => {
        navigate(btn.dataset.nav);
        document.getElementById("app-shell").classList.remove("sidebar-open");
      };
    });
  }

  function navigate(viewId) {
    if (!canAccess(viewId)) {
      toast(MSG.DENIED, "danger");
      const main = document.getElementById("main-content");
      main.innerHTML = `
        <div class="card access-denied-box">
          ${ICONS.shield}
          <h2>Oggolaansho Ma Jirto</h2>
          <p class="mt-2 small-muted">${esc(MSG.DENIED)}</p>
          <button type="button" class="btn btn-primary mt-3" id="go-dash-btn">Ku laabo Dashboard-ka</button>
        </div>`;
      const b = document.getElementById("go-dash-btn");
      if (b) b.onclick = () => navigate("dashboard");
      return;
    }
    currentView = viewId;
    const info = NAV_ITEMS.find(n => n.id === viewId) || NAV_ITEMS[0];
    document.getElementById("topbar-title").textContent = info.label;
    document.getElementById("topbar-subtitle").textContent = info.sub;
    document.querySelectorAll("#sidebar-nav .nav-item").forEach(el => {
      el.classList.toggle("active", el.dataset.nav === viewId);
    });
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCurrentView() {
    const map = {
      dashboard: renderDashboard,
      users: renderUsers,
      assets: renderAssets,
      servers: renderServers,
      networks: renderNetworks,
      tickets: renderTickets,
      employees: renderEmployees,
      maintenance: renderMaintenance,
      software: renderSoftware,
      departments: renderDepartments,
      finance: renderFinance,
      backups: renderBackups,
      "asset-id": renderAssetIdView,
      reports: renderReports,
      logs: renderLogs,
      notifications: renderNotifications,
      chatbot: renderChatbot,
      settings: renderSettings
    };
    const fn = map[currentView] || renderDashboard;
    fn();
  }

  /* =================================================================
     GLOBAL QUICK SEARCH
     ================================================================= */
  function setupGlobalSearch() {
    const input = document.getElementById("global-search-input");
    const box = document.getElementById("global-search-results");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        box.classList.add("hidden");
        return;
      }
      const results = [];
      if (canAccess("assets")) {
        db.assets.filter(a => `${a.id} ${a.name} ${a.type} ${a.serial}`.toLowerCase().includes(q)).slice(0, 4)
          .forEach(a => results.push({ title: `${a.id} – ${a.name}`, sub: `Qalab • ${a.status}`, view: "assets", q: a.id }));
      }
      if (canAccess("users")) {
        db.users.filter(u => `${u.id} ${u.fullName} ${u.username} ${u.role}`.toLowerCase().includes(q)).slice(0, 4)
          .forEach(u => results.push({ title: `${u.fullName} (${u.username})`, sub: `User • ${u.role}`, view: "users", q: u.username }));
      }
      if (canAccess("servers")) {
        db.servers.filter(s => `${s.id} ${s.name} ${s.ip}`.toLowerCase().includes(q)).slice(0, 3)
          .forEach(s => results.push({ title: `${s.id} – ${s.name}`, sub: `Server • ${s.ip}`, view: "servers", q: s.id }));
      }
      if (canAccess("tickets")) {
        db.tickets.filter(t => `${t.id} ${t.title} ${t.requester}`.toLowerCase().includes(q)).slice(0, 4)
          .forEach(t => results.push({ title: `${t.id} – ${t.title}`, sub: `Ticket • ${t.status}`, view: "tickets", q: t.id }));
      }
      if (canAccess("software")) {
        db.software.filter(s => `${s.id} ${s.name} ${s.type}`.toLowerCase().includes(q)).slice(0, 3)
          .forEach(s => results.push({ title: `${s.id} – ${s.name}`, sub: `Software • ${softwareStatus(s)}`, view: "software", q: s.id }));
      }
      if (!results.length) {
        box.innerHTML = `<div class="gs-empty">Natiijo lagama helin "${esc(input.value)}".</div>`;
      } else {
        box.innerHTML = results.map((r, i) => `
          <button type="button" class="gs-item" data-gs="${i}">
            <div><strong>${esc(r.title)}</strong><small>${esc(r.sub)}</small></div>
            <span class="small-muted">→</span>
          </button>`).join("");
        box.querySelectorAll("[data-gs]").forEach(btn => {
          btn.onclick = () => {
            const item = results[Number(btn.dataset.gs)];
            if (ui[item.view]) ui[item.view].q = item.q;
            box.classList.add("hidden");
            input.value = "";
            navigate(item.view);
          };
        });
      }
      box.classList.remove("hidden");
    });
    document.addEventListener("click", e => {
      if (!e.target.closest(".topbar-search-wrap")) box.classList.add("hidden");
    });
  }

  /* =================================================================
     CANVAS CHARTS (ZERO LIBRARIES)
     ================================================================= */
  function chartTextColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "#0f172a" : "#e2e8f0";
  }
  function chartGridColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "#cbd5e1" : "rgba(148,163,184,0.18)";
  }

  function drawDonutChart(canvas, legendEl, items) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = 210;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + "px";
    canvas.style.height = size + "px";
    ctx.scale(dpr, dpr);

    const total = items.reduce((s, i) => s + i.value, 0);
    const cx = size / 2, cy = size / 2, r = 78, lw = 24;
    ctx.clearRect(0, 0, size, size);

    if (total === 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = chartGridColor();
      ctx.lineWidth = lw;
      ctx.stroke();
    } else {
      let angle = -Math.PI / 2;
      for (const it of items) {
        if (!it.value) continue;
        const slice = (it.value / total) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, angle, angle + slice);
        ctx.strokeStyle = it.color;
        ctx.lineWidth = lw;
        ctx.lineCap = "butt";
        ctx.stroke();
        angle += slice;
      }
    }
    ctx.fillStyle = chartTextColor();
    ctx.font = "800 26px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(total), cx, cy - 6);
    ctx.font = "600 11px Segoe UI, sans-serif";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("Wadarta", cx, cy + 16);

    if (legendEl) {
      legendEl.innerHTML = items.map(it => {
        const pct = total ? Math.round((it.value / total) * 100) : 0;
        return `<div class="legend-row">
          <span class="legend-label"><span class="legend-dot" style="background:${it.color}"></span>${esc(it.label)}</span>
          <strong>${it.value} <span class="small-muted">(${pct}%)</span></strong>
        </div>`;
      }).join("");
    }
  }

  function drawBarChart(canvas, items, formatVal = v => String(v)) {
    if (!canvas) return;
    const w = Math.max(300, canvas.parentElement?.clientWidth - 24 || 420);
    const h = 230;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const padL = 44, padR = 16, padT = 20, padB = 46;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxVal = Math.max(1, ...items.map(i => i.value));
    const tc = chartTextColor();

    // Grid lines
    ctx.font = "500 11px Segoe UI, sans-serif";
    ctx.strokeStyle = chartGridColor();
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = padT + plotH - (plotH * g) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillStyle = "#94a3b8";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const val = (maxVal * g) / 4;
      ctx.fillText(val >= 1000 ? `${(val / 1000).toFixed(1)}k` : String(Math.round(val)), padL - 6, y);
    }

    const gap = Math.max(8, plotW * 0.05);
    const barW = Math.max(14, (plotW - gap * (items.length + 1)) / Math.max(1, items.length));

    items.forEach((it, idx) => {
      const x = padL + gap + idx * (barW + gap);
      const bh = (it.value / maxVal) * plotH;
      const y = padT + plotH - bh;
      const grad = ctx.createLinearGradient(0, y, 0, padT + plotH);
      grad.addColorStop(0, it.color || "#22d3ee");
      grad.addColorStop(1, it.color2 || "#2563eb");
      ctx.fillStyle = grad;
      const rad = Math.min(6, barW / 2, bh);
      ctx.beginPath();
      ctx.moveTo(x, padT + plotH);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.lineTo(x + barW - rad, y);
      ctx.quadraticCurveTo(x + barW, y, x + barW, y + rad);
      ctx.lineTo(x + barW, padT + plotH);
      ctx.closePath();
      ctx.fill();

      // Value label
      ctx.fillStyle = tc;
      ctx.font = "700 11px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(formatVal(it.value), x + barW / 2, y - 9);

      // X label
      ctx.fillStyle = "#94a3b8";
      ctx.font = "500 10.5px Segoe UI, sans-serif";
      const lbl = it.label.length > 12 ? it.label.slice(0, 11) + "…" : it.label;
      ctx.fillText(lbl, x + barW / 2, padT + plotH + 16);
    });
  }

  /* =================================================================
     GENUINE PURE VANILLA JS QR CODE GENERATOR (Version 1–4, Byte, EC-L)
     ISO/IEC 18004 scannable QR matrix rendered on <canvas>
     ================================================================= */
  const QR = (() => {
    // GF(256) with primitive polynomial 0x11d
    const EXP = new Array(512), LOG = new Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];

    function rsGenPoly(ecLen) {
      let poly = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      return poly;
    }
    function rsEncode(data, ecLen) {
      const gen = rsGenPoly(ecLen);
      const buf = new Array(data.length + ecLen).fill(0);
      for (let i = 0; i < data.length; i++) buf[i] = data[i];
      for (let i = 0; i < data.length; i++) {
        const coef = buf[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) {
            buf[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return buf.slice(data.length);
    }

    // Version specs for EC Level L (single block)
    const SPECS = {
      1: { size: 21, dataCW: 19, ecCW: 7, align: [] },
      2: { size: 25, dataCW: 34, ecCW: 10, align: [6, 18] },
      3: { size: 29, dataCW: 55, ecCW: 15, align: [6, 22] },
      4: { size: 33, dataCW: 80, ecCW: 20, align: [6, 26] }
    };

    function formatBits(mask) {
      // EC Level L = 01
      let d = (0b01 << 3) | mask;
      let rem = d << 10;
      const g = 0x537;
      for (let i = 14; i >= 10; i--) {
        if ((rem >> i) & 1) rem ^= g << (i - 10);
      }
      return ((d << 10) | rem) ^ 0x5412;
    }

    function encode(text) {
      const bytes = Array.from(new TextEncoder().encode(text));
      let ver = 1;
      for (; ver <= 4; ver++) {
        if (bytes.length <= SPECS[ver].dataCW - 2) break;
      }
      if (ver > 4) ver = 4;
      const spec = SPECS[ver];
      const maxBytes = spec.dataCW - 2;
      const payload = bytes.slice(0, maxBytes);

      // Bit buffer: Byte mode (0100), 8-bit length, data, terminator, pad
      const bits = [];
      const push = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };
      push(0b0100, 4);
      push(payload.length, 8);
      for (const b of payload) push(b, 8);
      for (let i = 0; i < 4 && bits.length < spec.dataCW * 8; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);
      const dataCW = [];
      for (let i = 0; i < bits.length; i += 8) {
        let v = 0;
        for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
        dataCW.push(v);
      }
      let padToggle = 0;
      while (dataCW.length < spec.dataCW) {
        dataCW.push(padToggle % 2 === 0 ? 0xEC : 0x11);
        padToggle++;
      }
      const ecCW = rsEncode(dataCW, spec.ecCW);
      const allCW = dataCW.concat(ecCW);
      const allBits = [];
      for (const cw of allCW) {
        for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
      }

      const n = spec.size;
      const mat = Array.from({ length: n }, () => new Array(n).fill(false));
      const res = Array.from({ length: n }, () => new Array(n).fill(false));

      const setMod = (r, c, v, isRes = true) => {
        if (r >= 0 && r < n && c >= 0 && c < n) {
          mat[r][c] = v;
          if (isRes) res[r][c] = true;
        }
      };

      // Finder patterns + separators
      const placeFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const rr = r0 + dr, cc = c0 + dc;
            if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
            const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const black = inOuter && (
              dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
              (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
            );
            setMod(rr, cc, black, true);
          }
        }
      };
      placeFinder(0, 0);
      placeFinder(0, n - 7);
      placeFinder(n - 7, 0);

      // Alignment patterns
      if (spec.align.length >= 2) {
        for (const r of spec.align) {
          for (const c of spec.align) {
            if (res[r][c]) continue;
            for (let dr = -2; dr <= 2; dr++) {
              for (let dc = -2; dc <= 2; dc++) {
                const black = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
                setMod(r + dr, c + dc, black, true);
              }
            }
          }
        }
      }

      // Timing patterns
      for (let i = 8; i < n - 8; i++) {
        setMod(6, i, i % 2 === 0, true);
        setMod(i, 6, i % 2 === 0, true);
      }

      // Dark module & reserve format info areas
      setMod(n - 8, 8, true, true);
      for (let i = 0; i < 9; i++) {
        if (!res[8][i]) res[8][i] = true;
        if (!res[i][8]) res[i][8] = true;
      }
      for (let i = 0; i < 8; i++) {
        res[8][n - 1 - i] = true;
        res[n - 1 - i][8] = true;
      }

      // Place data bits in zig-zag with mask 0 ((r + c) % 2 === 0)
      const maskId = 0;
      let bitIdx = 0;
      let upward = true;
      for (let col = n - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let i = 0; i < n; i++) {
          const r = upward ? n - 1 - i : i;
          for (let d = 0; d < 2; d++) {
            const c = col - d;
            if (!res[r][c]) {
              let v = bitIdx < allBits.length ? Boolean(allBits[bitIdx++]) : false;
              if ((r + c) % 2 === 0) v = !v;
              mat[r][c] = v;
            }
          }
        }
        upward = !upward;
      }

      // Format information bits
      const fmt = formatBits(maskId);
      for (let i = 0; i < 15; i++) {
        const bit = ((fmt >> i) & 1) === 1;
        // Vertical top-left
        if (i < 6) mat[i][8] = bit;
        else if (i < 8) mat[i + 1][8] = bit;
        else mat[n - 15 + i][8] = bit;
        // Horizontal
        if (i < 8) mat[8][n - 1 - i] = bit;
        else if (i < 9) mat[8][7] = bit;
        else mat[8][14 - i] = bit;
      }
      return mat;
    }

    function drawToCanvas(canvas, text, scale = 6) {
      if (!canvas) return;
      const mat = encode(text);
      const n = mat.length;
      const quiet = 2;
      const dim = (n + quiet * 2) * scale;
      canvas.width = dim;
      canvas.height = dim;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, dim, dim);
      ctx.fillStyle = "#060d1f";
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (mat[r][c]) {
            ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
          }
        }
      }
    }
    return { encode, drawToCanvas };
  })();

  /* =================================================================
     CSV EXPORT UTILITY
     ================================================================= */
  function exportCSV(filename, headers, rows) {
    const clean = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.map(clean).join(",")];
    for (const row of rows) lines.push(row.map(clean).join(","));
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`Warbixinta CSV (${filename}) waa la soo dejiyay.`, "success");
  }

  /* =================================================================
     1. DASHBOARD-KA GUUD
     ================================================================= */
  function computeStats() {
    const totalUsers = db.users.length;
    const activeUsers = db.users.filter(u => u.status === "Firfircoon").length;
    const lockedUsers = db.users.filter(u => u.status === "Xiran").length;
    const totalComputers = db.assets.filter(a => ["Desktop Computer", "Laptop"].includes(a.type)).length;
    const totalAssets = db.assets.length;
    const totalServers = db.servers.length;
    const runningServers = db.servers.filter(s => s.status === "Shaqaynaya").length;
    const downServers = db.servers.filter(s => s.status === "Aan shaqaynayn").length;
    const totalNetworks = db.networks.length;
    const totalTickets = db.tickets.length;
    const openTickets = db.tickets.filter(t => !["La xalliyay", "Xiran"].includes(t.status)).length;
    const maintAssets = db.assets.filter(a => a.status === "Dayactir ku jira").length;
    const expiringSw = db.software.filter(s => softwareStatus(s) !== "Firfircoon").length;
    return { totalUsers, activeUsers, lockedUsers, totalComputers, totalAssets, totalServers, runningServers, downServers, totalNetworks, totalTickets, openTickets, maintAssets, expiringSw };
  }

  function renderDashboard() {
    const st = computeStats();
    const main = document.getElementById("main-content");
    const kpi = (label, value, sub, icon, color, bg) => `
      <div class="kpi-card" style="--accent-color:${color};--icon-bg:${bg};--icon-color:${color};">
        <div>
          <div class="kpi-label">${esc(label)}</div>
          <div class="kpi-value">${value}</div>
          <div class="kpi-sub">${esc(sub)}</div>
        </div>
        <div class="kpi-icon">${icon}</div>
      </div>`;

    const recentLogs = db.logs.slice(0, 6);
    const activeAlerts = db.notifications.filter(n => !n.read).slice(0, 5);
    const totalExpenses = db.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Ku soo dhowow, ${esc(currentUser.fullName)}</h2>
          <p>Xogta dashboard-ku waxay si toos ah uga imanaysaa kaydka nidaamka (${todayISO()}).</p>
        </div>
        <div class="section-actions no-print">
          ${canAccess("tickets") ? `<button type="button" class="btn btn-secondary btn-sm" data-dash-nav="tickets">${ICONS.plus} Codsi Cusub</button>` : ""}
          ${canAccess("assets") ? `<button type="button" class="btn btn-primary btn-sm" data-dash-nav="assets">${ICONS.plus} Diiwaangeli Qalab</button>` : ""}
          ${canAccess("reports") ? `<button type="button" class="btn btn-ghost btn-sm" data-dash-nav="reports">${ICONS.reports} Warbixinnada</button>` : ""}
        </div>
      </div>

      <div class="kpi-grid">
        ${kpi("Isticmaalayaasha Guud", st.totalUsers, `${st.activeUsers} Firfircoon • ${st.lockedUsers} Xiran`, ICONS.users, "#22d3ee", "rgba(34,211,238,0.14)")}
        ${kpi("Isticmaalayaasha Firfircoon", st.activeUsers, "Accounts furan", ICONS.check, "#10b981", "rgba(16,185,129,0.14)")}
        ${kpi("Accounts-ka Xiran", st.lockedUsers, "Ma geli karaan", ICONS.lock, "#ef4444", "rgba(239,68,68,0.14)")}
        ${kpi("Kombiyuutarrada", st.totalComputers, "Desktop & Laptops", ICONS.laptop, "#3b82f6", "rgba(59,130,246,0.14)")}
        ${kpi("Qalabka IT-ga Guud", st.totalAssets, `${st.maintAssets} dayactir ku jira`, ICONS.assets, "#06b6d4", "rgba(6,182,212,0.14)")}
        ${kpi("Server-yada", st.totalServers, `${st.runningServers} shaqaynaya • ${st.downServers} aan shaqaynayn`, ICONS.servers, "#6366f1", "rgba(99,102,241,0.14)")}
        ${kpi("Server Shaqaynaya", st.runningServers, "Xog demo ah", ICONS.check, "#10b981", "rgba(16,185,129,0.14)")}
        ${kpi("Server Aan Shaqaynayn", st.downServers, "U baahan hubin", ICONS.alert, "#ef4444", "rgba(239,68,68,0.14)")}
        ${kpi("Shabakadaha", st.totalNetworks, "LAN / WAN / WLAN", ICONS.networks, "#22d3ee", "rgba(34,211,238,0.14)")}
        ${kpi("Codsiyada IT Support", st.totalTickets, `${st.openTickets} aan weli la xallin`, ICONS.tickets, "#3b82f6", "rgba(59,130,246,0.14)")}
        ${kpi("Codsiyo Aan La Xallin", st.openTickets, "Sugaya / socda", ICONS.alert, "#f59e0b", "rgba(245,158,11,0.14)")}
        ${kpi("Dayactir Ku Jira", st.maintAssets, "Qalabka la dayactirayo", ICONS.maintenance, "#f59e0b", "rgba(245,158,11,0.14)")}
        ${kpi("Software Rukhsad Dhacaysa", st.expiringSw, "Dhacay ama ≤30 maalmood", ICONS.software, "#ef4444", "rgba(239,68,68,0.14)")}
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3>${ICONS.assets} Jaantuska Qalabka iyo Xaaladdooda</h3>
            <span class="badge badge-info badge-plain">${st.totalAssets} Qalab</span>
          </div>
          <div class="card-body">
            <div class="chart-wrap">
              <canvas id="dash-asset-chart"></canvas>
              <div id="dash-asset-legend" class="chart-legend"></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>${ICONS.tickets} Jaantuska Codsiyada IT Support</h3>
            <span class="badge badge-blue badge-plain">${st.totalTickets} Ticket</span>
          </div>
          <div class="card-body">
            <canvas id="dash-ticket-chart" style="width:100%;height:230px;"></canvas>
          </div>
        </div>
      </div>

      <div class="grid-aside">
        <div class="card">
          <div class="card-header">
            <h3>${ICONS.logs} Hawlihii Ugu Dambeeyay</h3>
            ${canAccess("logs") ? `<button type="button" class="btn btn-ghost btn-sm" data-dash-nav="logs">Dhammaan →</button>` : ""}
          </div>
          <div class="feed-list">
            ${recentLogs.length ? recentLogs.map(l => `
              <div class="feed-item">
                <div class="feed-icon">${ICONS.logs}</div>
                <div class="feed-content">
                  <strong>${esc(l.action)}</strong>
                  <div class="feed-meta">${esc(l.user)} • ${esc(l.role)} • ${esc(l.date)} ${esc(l.time)}</div>
                </div>
              </div>`).join("") : `<div class="empty-state">Weli hawl lama diiwaangelin.</div>`}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>${ICONS.notifications} Digniinaha & Ogeysiisyada</h3>
            ${canAccess("notifications") ? `<button type="button" class="btn btn-ghost btn-sm" data-dash-nav="notifications">Eeg →</button>` : ""}
          </div>
          <div class="feed-list">
            ${activeAlerts.length ? activeAlerts.map(n => `
              <div class="feed-item unread">
                <div class="feed-icon ${n.type === "danger" ? "danger" : n.type === "warning" ? "warn" : ""}">${ICONS.alert}</div>
                <div class="feed-content">
                  <strong>${esc(n.title)}</strong>
                  <p>${esc(n.message)}</p>
                  <div class="feed-meta">${esc(n.date)}</div>
                </div>
              </div>`).join("") : `<div class="empty-state">Ma jiraan digniino cusub oo aan la akhrin.</div>`}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>${ICONS.reports} Warbixinnada Guud ee Maamulka</h3>
        </div>
        <div class="card-body">
          <div class="grid-3" style="margin-bottom:0;">
            <div class="detail-box">
              <small>Miisaaniyadda IT-ga</small>
              <strong>${money(db.budget)}</strong>
            </div>
            <div class="detail-box">
              <small>Kharashaadka la diiwaangeliyay</small>
              <strong>${money(totalExpenses)}</strong>
            </div>
            <div class="detail-box">
              <small>Hadhaaga Miisaaniyadda</small>
              <strong style="color:${db.budget - totalExpenses >= 0 ? "#34d399" : "#f87171"}">${money(db.budget - totalExpenses)}</strong>
            </div>
            <div class="detail-box">
              <small>Waaxaha Hay'adda</small>
              <strong>${db.departments.length} Waaxood</strong>
            </div>
            <div class="detail-box">
              <small>Shaqaalaha IT-ga</small>
              <strong>${db.employees.length} Shaqaale</strong>
            </div>
            <div class="detail-box">
              <small>Diiwaanka Kaydinta (Demo)</small>
              <strong>${db.backups.filter(b => b.status === "Dhammaaday").length}/${db.backups.length} Dhammaaday</strong>
            </div>
          </div>
        </div>
      </div>
    `;

    main.querySelectorAll("[data-dash-nav]").forEach(btn => {
      btn.onclick = () => navigate(btn.dataset.dashNav);
    });

    // Draw charts
    const assetCounts = [
      { label: "Shaqaynaya", value: db.assets.filter(a => a.status === "Shaqaynaya").length, color: "#10b981" },
      { label: "Kaydka ku jira", value: db.assets.filter(a => a.status === "Kaydka ku jira").length, color: "#3b82f6" },
      { label: "Dayactir ku jira", value: db.assets.filter(a => a.status === "Dayactir ku jira").length, color: "#f59e0b" },
      { label: "Ciladaysan", value: db.assets.filter(a => a.status === "Ciladaysan").length, color: "#ef4444" },
      { label: "Hawlgab ah", value: db.assets.filter(a => a.status === "Hawlgab ah").length, color: "#64748b" }
    ];
    drawDonutChart(document.getElementById("dash-asset-chart"), document.getElementById("dash-asset-legend"), assetCounts);

    const tktColors = { "Cusub": ["#22d3ee", "#0284c7"], "Sugaya": ["#fbbf24", "#d97706"], "Shaqo ka socoto": ["#60a5fa", "#2563eb"], "La xalliyay": ["#34d399", "#059669"], "Xiran": ["#94a3b8", "#475569"] };
    const ticketBars = TICKET_STATUSES.map(s => ({
      label: s,
      value: db.tickets.filter(t => t.status === s).length,
      color: tktColors[s][0],
      color2: tktColors[s][1]
    }));
    drawBarChart(document.getElementById("dash-ticket-chart"), ticketBars);
  }

  /* =================================================================
     2. USER MANAGEMENT – MAAMULKA ISTICMAALAYAASHA
     ================================================================= */
  function renderUsers() {
    const f = ui.users;
    const filtered = db.users.filter(u => {
      const text = `${u.id} ${u.fullName} ${u.username} ${u.email} ${u.phone} ${u.department} ${u.role}`.toLowerCase();
      if (f.q && !text.includes(f.q.toLowerCase())) return false;
      if (f.role && u.role !== f.role) return false;
      if (f.status && u.status !== f.status) return false;
      if (f.dept && u.department !== f.dept) return false;
      return true;
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Isticmaalayaasha</h2>
          <p>Diiwaangeli, wax ka beddel, xir/fur accounts-ka, dibna u deji password-yada. Password-yada laguma muujiyo jadwalka.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-user">${ICONS.userPlus} Ku dar User Cusub</button>
        </div>
      </div>

      <div class="kpi-grid compact">
        <div class="kpi-card" style="--accent-color:#22d3ee"><div><div class="kpi-label">Wadarta Users-ka</div><div class="kpi-value">${db.users.length}</div></div><div class="kpi-icon">${ICONS.users}</div></div>
        <div class="kpi-card" style="--accent-color:#10b981;--icon-color:#10b981;--icon-bg:rgba(16,185,129,0.14)"><div><div class="kpi-label">Firfircoon</div><div class="kpi-value">${db.users.filter(u => u.status === "Firfircoon").length}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
        <div class="kpi-card" style="--accent-color:#ef4444;--icon-color:#ef4444;--icon-bg:rgba(239,68,68,0.14)"><div><div class="kpi-label">Xiran</div><div class="kpi-value">${db.users.filter(u => u.status === "Xiran").length}</div></div><div class="kpi-icon">${ICONS.lock}</div></div>
        <div class="kpi-card" style="--accent-color:#3b82f6;--icon-color:#3b82f6;--icon-bg:rgba(59,130,246,0.14)"><div><div class="kpi-label">Xilalka</div><div class="kpi-value">${ROLES.length}</div></div><div class="kpi-icon">${ICONS.shield}</div></div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="usr-q" placeholder="Raadi magac, username, email..." value="${esc(f.q)}">
          <select id="usr-role"><option value="">Dhammaan Xilalka</option>${ROLES.map(r => `<option ${f.role === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select>
          <select id="usr-status"><option value="">Dhammaan Xaaladaha</option><option ${f.status === "Firfircoon" ? "selected" : ""}>Firfircoon</option><option ${f.status === "Xiran" ? "selected" : ""}>Xiran</option></select>
          <select id="usr-dept"><option value="">Dhammaan Waaxaha</option>${db.departments.map(d => `<option ${f.dept === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User ID</th><th>Magaca oo buuxa</th><th>Username</th><th>Email</th><th>Telefoon</th><th>Waaxda</th><th>Xilka</th><th>Xaaladda</th><th>Taariikhda</th><th>Ficillo</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map(u => `
                <tr>
                  <td class="mono">${esc(u.id)}</td>
                  <td><strong>${esc(u.fullName)}</strong></td>
                  <td class="mono">${esc(u.username)}</td>
                  <td>${esc(u.email)}</td>
                  <td>${esc(u.phone)}</td>
                  <td>${esc(u.department)}</td>
                  <td>${badge(u.role, u.role === "System Administrator" ? "info" : "blue", true)}</td>
                  <td>${statusBadge(u.status)}</td>
                  <td>${esc(u.createdAt)}</td>
                  <td>
                    <div class="actions-cell">
                      <button type="button" class="icon-btn sm" title="Wax ka beddel" data-edit-user="${esc(u.id)}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn sm" title="Dib u deji password-ka" data-reset-pw="${esc(u.id)}">${ICONS.key}</button>
                      <button type="button" class="icon-btn sm" title="${u.status === "Xiran" ? "Dib u fur account-ka" : "Xir account-ka"}" data-toggle-user="${esc(u.id)}">${u.status === "Xiran" ? ICONS.unlock : ICONS.lock}</button>
                      ${u.id !== currentUser.id ? `<button type="button" class="icon-btn sm danger" title="Tirtir" data-del-user="${esc(u.id)}">${ICONS.trash}</button>` : ""}
                    </div>
                  </td>
                </tr>`).join("") : `<tr><td colspan="10" class="empty-state">Ma jiraan isticmaalayaal u dhigma raadintaada.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-add-user").onclick = () => openUserModal(null);
    document.getElementById("usr-q").oninput = e => { f.q = e.target.value; renderUsers(); restoreFocus("usr-q"); };
    document.getElementById("usr-role").onchange = e => { f.role = e.target.value; renderUsers(); };
    document.getElementById("usr-status").onchange = e => { f.status = e.target.value; renderUsers(); };
    document.getElementById("usr-dept").onchange = e => { f.dept = e.target.value; renderUsers(); };

    main.querySelectorAll("[data-edit-user]").forEach(b => b.onclick = () => openUserModal(db.users.find(u => u.id === b.dataset.editUser)));
    main.querySelectorAll("[data-reset-pw]").forEach(b => b.onclick = () => openResetPasswordModal(db.users.find(u => u.id === b.dataset.resetPw)));
    main.querySelectorAll("[data-toggle-user]").forEach(b => b.onclick = () => {
      const u = db.users.find(x => x.id === b.dataset.toggleUser);
      if (!u) return;
      if (u.id === currentUser.id) { toast("Ma xiri kartid account-kaaga hadda furan.", "warning"); return; }
      u.status = u.status === "Xiran" ? "Firfircoon" : "Xiran";
      addLog(`Account-ka user-ka (${u.username}) wuxuu noqday ${u.status}.`);
      if (u.status === "Xiran") addNotification("Account la xiray", `Account-ka ${u.fullName} (${u.username}) waa la xiray.`, "info", "users");
      saveDB();
      toast(MSG.SAVED, "success");
      renderUsers();
    });
    main.querySelectorAll("[data-del-user]").forEach(b => b.onclick = () => {
      const u = db.users.find(x => x.id === b.dataset.delUser);
      if (!u) return;
      askConfirm(`Ma hubtaa inaad tirtirto user-ka "${u.fullName}" (${u.username})?`, () => {
        db.users = db.users.filter(x => x.id !== u.id);
        addLog(`User-ka (${u.username}) ayaa la tirtiray.`);
        saveDB();
        toast("User-ka waa la tirtiray.", "success");
        renderUsers();
      });
    });
  }

  function openUserModal(user) {
    const isEdit = Boolean(user);
    const defaultPw = isEdit ? "" : "4774";
    const perms = isEdit && Array.isArray(user.customPermissions)
      ? user.customPermissions
      : db.otherUserPermissions;

    openModal(
      isEdit ? `Wax ka beddel User: ${user.username}` : "Diiwaangeli User Cusub",
      `
      <form id="user-form" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label>Magaca oo buuxa <span class="req">*</span></label>
            <input type="text" id="uf-name" value="${esc(user?.fullName || "")}" required>
          </div>
          <div class="form-group">
            <label>Username <span class="req">*</span></label>
            <input type="text" id="uf-username" value="${esc(user?.username || "")}" required>
          </div>
          <div class="form-group">
            <label>Email <span class="req">*</span></label>
            <input type="email" id="uf-email" value="${esc(user?.email || "")}" required>
          </div>
          <div class="form-group">
            <label>Lambarka telefoonka</label>
            <input type="text" id="uf-phone" value="${esc(user?.phone || "")}">
          </div>
          <div class="form-group">
            <label>Waaxda <span class="req">*</span></label>
            <select id="uf-dept">${db.departments.map(d => `<option ${user?.department === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
          </div>
          <div class="form-group">
            <label>Xilka <span class="req">*</span></label>
            <select id="uf-role">${ROLES.map(r => `<option ${user?.role === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select>
          </div>
          <div class="form-group">
            <label>Xaaladda account-ka</label>
            <select id="uf-status">
              <option ${user?.status === "Firfircoon" ? "selected" : ""}>Firfircoon</option>
              <option ${user?.status === "Xiran" ? "selected" : ""}>Xiran</option>
            </select>
          </div>
          ${!isEdit ? `
          <div class="form-group">
            <label>Password-ka bilowga ah (default: 4774 / Other Users: 123)</label>
            <div class="pw-wrap">
              <input type="password" id="uf-pw" value="${defaultPw}">
              <button type="button" class="toggle-pw-btn" data-target="uf-pw">${ICONS.eye}</button>
            </div>
          </div>` : `<div class="form-group"><label>Taariikhda diiwaangelinta</label><input type="text" value="${esc(user.createdAt)}" disabled></div>`}
          <div id="uf-perms-wrap" class="form-group span-2${(user?.role || "") === "Staff / Other Users" ? "" : " hidden"}">
            <label>Oggolaanshaha Qaybaha (Staff / Other Users)</label>
            <div class="perm-grid">
              ${NAV_ITEMS.filter(n => n.id !== "settings").map(n => `
                <label class="perm-item">
                  <input type="checkbox" class="uf-perm" value="${n.id}" ${perms.includes(n.id) ? "checked" : ""}>
                  <span>${esc(n.label)}</span>
                </label>`).join("")}
            </div>
          </div>
        </div>
      </form>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="uf-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );

    const roleSel = document.getElementById("uf-role");
    const pwInp = document.getElementById("uf-pw");
    roleSel.onchange = () => {
      const isOther = roleSel.value === "Staff / Other Users";
      document.getElementById("uf-perms-wrap").classList.toggle("hidden", !isOther);
      if (!isEdit && pwInp && (pwInp.value === "4774" || pwInp.value === "123")) {
        pwInp.value = isOther ? "123" : "4774";
      }
    };

    document.getElementById("uf-save").onclick = () => {
      const fullName = document.getElementById("uf-name").value.trim();
      const username = document.getElementById("uf-username").value.trim();
      const email = document.getElementById("uf-email").value.trim();
      const phone = document.getElementById("uf-phone").value.trim();
      const department = document.getElementById("uf-dept").value;
      const role = roleSel.value;
      const status = document.getElementById("uf-status").value;

      if (!fullName || !username || !email) { toast(MSG.REQUIRED, "warning"); return; }
      if (!email.includes("@")) { toast(MSG.INVALID, "danger"); return; }
      const dup = db.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.id !== user?.id);
      if (dup) { toast("Username-kan hore ayaa loo diiwaangeliyay.", "danger"); return; }

      const customPermissions = role === "Staff / Other Users"
        ? Array.from(document.querySelectorAll(".uf-perm:checked")).map(c => c.value)
        : undefined;

      if (isEdit) {
        Object.assign(user, { fullName, username, email, phone, department, role, status });
        if (customPermissions) user.customPermissions = customPermissions;
        else delete user.customPermissions;
        if (currentUser.id === user.id) {
          currentUser = user;
          document.getElementById("topbar-user-name").textContent = user.fullName;
          document.getElementById("topbar-user-role").textContent = user.role;
          renderSidebar();
        }
        addLog(`Xogta user-ka (${username}) ayaa wax laga beddelay.`);
      } else {
        const pwVal = (pwInp?.value || "").trim() || (role === "Staff / Other Users" ? "123" : "4774");
        const newUser = {
          id: nextId(db.users, "USR"),
          fullName, username, email, phone, department, role,
          password: pwVal,
          status,
          createdAt: todayISO()
        };
        if (customPermissions) newUser.customPermissions = customPermissions;
        db.users.push(newUser);
        addLog(`User cusub (${username} – ${role}) ayaa la sameeyay.`);
      }
      saveDB();
      closeModal();
      toast(MSG.SAVED, "success");
      renderUsers();
    };
  }

  function openResetPasswordModal(user) {
    if (!user) return;
    const def = user.role === "Staff / Other Users" ? "123" : "4774";
    openModal(
      `Dib u deji Password-ka: ${user.username}`,
      `
      <p class="small-muted mb-2">Admin-ku wuxuu dib u dejin karaa password-ka <strong>${esc(user.fullName)}</strong>. Default-ka demo-gu waa <code>${def}</code>.</p>
      <div class="form-group">
        <label>Password-ka Cusub <span class="req">*</span></label>
        <div class="pw-wrap">
          <input type="password" id="rp-pw" value="${def}">
          <button type="button" class="toggle-pw-btn" data-target="rp-pw">${ICONS.eye}</button>
        </div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="rp-save">${ICONS.check} Dib u Deji</button>`,
      "modal-sm"
    );
    document.getElementById("rp-save").onclick = () => {
      const val = document.getElementById("rp-pw").value;
      if (!val || val.length < 3) { toast(MSG.INVALID, "danger"); return; }
      user.password = val;
      addLog(`Password-ka user-ka (${user.username}) ayaa dib loo dejiyay.`);
      saveDB();
      closeModal();
      toast(MSG.SAVED, "success");
    };
  }

  /* =================================================================
     3. IT ASSET MANAGEMENT – MAAMULKA QALABKA IT-GA
     ================================================================= */
  function renderAssets() {
    const f = ui.assets;
    const isTech = currentUser.role === "IT Technician";
    const canEdit = canManageRole(["IT Manager", "Network Administrator", "IT Technician"]);
    const baseList = isTech
      ? db.assets.filter(a => !a.assignee || a.assignee === currentUser.fullName || a.department === "IT")
      : db.assets;

    const filtered = baseList.filter(a => {
      const txt = `${a.id} ${a.name} ${a.type} ${a.brand} ${a.model} ${a.serial} ${a.department} ${a.assignee}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.type && a.type !== f.type) return false;
      if (f.status && a.status !== f.status) return false;
      if (f.dept && a.department !== f.dept) return false;
      if (f.assignee && a.assignee !== f.assignee) return false;
      return true;
    });

    const assignees = [...new Set(db.assets.map(a => a.assignee).filter(Boolean))];
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Qalabka IT-ga</h2>
          <p>Diiwaangeli, raadi, kala saar, u xilsaar ama ka soo celi qalabka hay'adda. Asset ID kasta waa gaar.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-export-assets">${ICONS.download} CSV</button>
          ${canEdit ? `<button type="button" class="btn btn-primary" id="btn-add-asset">${ICONS.plus} Ku dar Qalab Cusub</button>` : ""}
        </div>
      </div>

      <div class="kpi-grid compact">
        <div class="kpi-card" style="--accent-color:#06b6d4"><div><div class="kpi-label">Wadarta Qalabka</div><div class="kpi-value">${db.assets.length}</div></div><div class="kpi-icon">${ICONS.assets}</div></div>
        <div class="kpi-card" style="--accent-color:#10b981;--icon-color:#10b981;--icon-bg:rgba(16,185,129,0.14)"><div><div class="kpi-label">Shaqaynaya</div><div class="kpi-value">${db.assets.filter(a => a.status === "Shaqaynaya").length}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
        <div class="kpi-card" style="--accent-color:#f59e0b;--icon-color:#f59e0b;--icon-bg:rgba(245,158,11,0.14)"><div><div class="kpi-label">Dayactir ku jira</div><div class="kpi-value">${db.assets.filter(a => a.status === "Dayactir ku jira").length}</div></div><div class="kpi-icon">${ICONS.maintenance}</div></div>
        <div class="kpi-card" style="--accent-color:#ef4444;--icon-color:#ef4444;--icon-bg:rgba(239,68,68,0.14)"><div><div class="kpi-label">Ciladaysan</div><div class="kpi-value">${db.assets.filter(a => a.status === "Ciladaysan").length}</div></div><div class="kpi-icon">${ICONS.alert}</div></div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="ast-q" placeholder="Raadi Asset ID, magac, serial..." value="${esc(f.q)}">
          <select id="ast-type"><option value="">Dhammaan Noocyada</option>${ASSET_TYPES.map(t => `<option ${f.type === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
          <select id="ast-status"><option value="">Dhammaan Xaaladaha</option>${ASSET_STATUSES.map(s => `<option ${f.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
          <select id="ast-dept"><option value="">Dhammaan Waaxaha</option>${db.departments.map(d => `<option ${f.dept === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
          <select id="ast-assignee"><option value="">Dhammaan Shaqaalaha</option>${assignees.map(a => `<option ${f.assignee === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Asset ID</th><th>Magaca</th><th>Nooca</th><th>Brand / Model</th><th>Serial</th><th>Waaxda</th><th>Qofka Loo Xilsaaray</th><th>Qiimaha</th><th>Xaaladda</th><th>Ficillo</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map(a => `
                <tr>
                  <td class="mono"><strong>${esc(a.id)}</strong></td>
                  <td><strong>${esc(a.name)}</strong><div class="small-muted">${esc(a.location)}</div></td>
                  <td>${esc(a.type)}</td>
                  <td>${esc(a.brand)} ${esc(a.model)}</td>
                  <td class="mono">${esc(a.serial)}</td>
                  <td>${esc(a.department)}</td>
                  <td>${a.assignee ? esc(a.assignee) : `<span class="small-muted">Lama xilsaarin</span>`}</td>
                  <td>${money(a.price)}</td>
                  <td>${statusBadge(a.status)}</td>
                  <td>
                    <div class="actions-cell">
                      <button type="button" class="icon-btn sm" title="Faahfaahin & Taariikh" data-view-asset="${esc(a.id)}">${ICONS.eye}</button>
                      <button type="button" class="icon-btn sm" title="QR Code" data-qr-asset="${esc(a.id)}">${ICONS["asset-id"]}</button>
                      ${canEdit ? `
                      <button type="button" class="icon-btn sm" title="${a.assignee ? "Ka soo celi shaqaale" : "U xilsaar shaqaale"}" data-assign-asset="${esc(a.id)}">${a.assignee ? ICONS.rotateCcw : ICONS.userPlus}</button>
                      <button type="button" class="icon-btn sm" title="Wax ka beddel" data-edit-asset="${esc(a.id)}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn sm danger" title="Tirtir" data-del-asset="${esc(a.id)}">${ICONS.trash}</button>` : ""}
                    </div>
                  </td>
                </tr>`).join("") : `<tr><td colspan="10" class="empty-state">Qalab lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("ast-q").oninput = e => { f.q = e.target.value; renderAssets(); restoreFocus("ast-q"); };
    document.getElementById("ast-type").onchange = e => { f.type = e.target.value; renderAssets(); };
    document.getElementById("ast-status").onchange = e => { f.status = e.target.value; renderAssets(); };
    document.getElementById("ast-dept").onchange = e => { f.dept = e.target.value; renderAssets(); };
    document.getElementById("ast-assignee").onchange = e => { f.assignee = e.target.value; renderAssets(); };
    document.getElementById("btn-export-assets").onclick = () => exportCSV("qalabka-it.csv",
      ["Asset ID", "Magaca", "Nooca", "Brand", "Model", "Serial", "Waaxda", "Goobta", "Qofka loo xilsaaray", "Taariikhda iibsiga", "Qiimaha", "Xaaladda"],
      filtered.map(a => [a.id, a.name, a.type, a.brand, a.model, a.serial, a.department, a.location, a.assignee, a.purchaseDate, a.price, a.status])
    );
    const addBtn = document.getElementById("btn-add-asset");
    if (addBtn) addBtn.onclick = () => openAssetModal(null);

    main.querySelectorAll("[data-view-asset]").forEach(b => b.onclick = () => openAssetDetailModal(db.assets.find(a => a.id === b.dataset.viewAsset)));
    main.querySelectorAll("[data-qr-asset]").forEach(b => b.onclick = () => { ui.assetLookup.id = b.dataset.qrAsset; navigate("asset-id"); });
    main.querySelectorAll("[data-edit-asset]").forEach(b => b.onclick = () => openAssetModal(db.assets.find(a => a.id === b.dataset.editAsset)));
    main.querySelectorAll("[data-assign-asset]").forEach(b => b.onclick = () => openAssignAssetModal(db.assets.find(a => a.id === b.dataset.assignAsset)));
    main.querySelectorAll("[data-del-asset]").forEach(b => b.onclick = () => {
      const a = db.assets.find(x => x.id === b.dataset.delAsset);
      if (!a) return;
      askConfirm(`Ma hubtaa inaad tirtirto qalabka "${a.name}" (${a.id})?`, () => {
        db.assets = db.assets.filter(x => x.id !== a.id);
        addLog(`Qalabka ${a.id} (${a.name}) ayaa la tirtiray.`);
        saveDB();
        toast("Qalabka waa la tirtiray.", "success");
        renderAssets();
      });
    });
  }

  function openAssetModal(asset) {
    const isEdit = Boolean(asset);
    const staffNames = [...new Set([...db.users.map(u => u.fullName), ...db.employees.map(e => e.name)])];
    openModal(
      isEdit ? `Wax ka beddel Qalab: ${asset.id}` : "Diiwaangeli Qalab Cusub",
      `
      <div class="form-grid">
        <div class="form-group">
          <label>Asset ID (gaar ah) <span class="req">*</span></label>
          <input type="text" id="af-id" class="mono" value="${esc(asset?.id || nextId(db.assets, "AST"))}" ${isEdit ? "disabled" : ""}>
        </div>
        <div class="form-group">
          <label>Magaca qalabka <span class="req">*</span></label>
          <input type="text" id="af-name" value="${esc(asset?.name || "")}">
        </div>
        <div class="form-group">
          <label>Nooca qalabka <span class="req">*</span></label>
          <select id="af-type">${ASSET_TYPES.map(t => `<option ${asset?.type === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
        </div>
        <div class="form-group">
          <label>Brand</label>
          <input type="text" id="af-brand" value="${esc(asset?.brand || "")}">
        </div>
        <div class="form-group">
          <label>Model</label>
          <input type="text" id="af-model" value="${esc(asset?.model || "")}">
        </div>
        <div class="form-group">
          <label>Serial Number</label>
          <input type="text" id="af-serial" class="mono" value="${esc(asset?.serial || "")}">
        </div>
        <div class="form-group">
          <label>Waaxda <span class="req">*</span></label>
          <select id="af-dept">${db.departments.map(d => `<option ${asset?.department === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
        </div>
        <div class="form-group">
          <label>Goobta uu yaallo</label>
          <input type="text" id="af-loc" value="${esc(asset?.location || "")}">
        </div>
        <div class="form-group">
          <label>Qofka loo xilsaaray</label>
          <select id="af-assignee"><option value="">— Lama xilsaarin —</option>${staffNames.map(n => `<option ${asset?.assignee === n ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>
        </div>
        <div class="form-group">
          <label>Taariikhda iibsiga</label>
          <input type="date" id="af-date" value="${esc(asset?.purchaseDate || todayISO())}">
        </div>
        <div class="form-group">
          <label>Qiimaha ($)</label>
          <input type="number" id="af-price" min="0" step="0.01" value="${esc(asset?.price ?? 0)}">
        </div>
        <div class="form-group">
          <label>Xaaladda qalabka</label>
          <select id="af-status">${ASSET_STATUSES.map(s => `<option ${asset?.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
        </div>
        <div class="form-group span-2">
          <label>Faahfaahin dheeraad ah</label>
          <textarea id="af-notes">${esc(asset?.notes || "")}</textarea>
        </div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="af-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );

    document.getElementById("af-save").onclick = () => {
      const id = document.getElementById("af-id").value.trim().toUpperCase();
      const name = document.getElementById("af-name").value.trim();
      const type = document.getElementById("af-type").value;
      const brand = document.getElementById("af-brand").value.trim();
      const model = document.getElementById("af-model").value.trim();
      const serial = document.getElementById("af-serial").value.trim();
      const department = document.getElementById("af-dept").value;
      const location = document.getElementById("af-loc").value.trim();
      const assignee = document.getElementById("af-assignee").value;
      const purchaseDate = document.getElementById("af-date").value;
      const price = Number(document.getElementById("af-price").value) || 0;
      const status = document.getElementById("af-status").value;
      const notes = document.getElementById("af-notes").value.trim();

      if (!id || !name) { toast(MSG.REQUIRED, "warning"); return; }
      if (!isEdit && db.assets.some(a => a.id.toUpperCase() === id)) {
        toast("Asset ID-gan hore ayaa loo isticmaalay. Fadlan geli mid gaar ah.", "danger");
        return;
      }
      if (isEdit) {
        const oldStatus = asset.status;
        const oldAssignee = asset.assignee;
        Object.assign(asset, { name, type, brand, model, serial, department, location, assignee, purchaseDate, price, status, notes });
        asset.history = asset.history || [];
        asset.history.unshift({ date: todayISO(), action: `Xogta waxaa beddelay ${currentUser.fullName}` });
        if (oldStatus !== status) asset.history.unshift({ date: todayISO(), action: `Xaaladda: ${oldStatus} → ${status}` });
        if (oldAssignee !== assignee) asset.history.unshift({ date: todayISO(), action: assignee ? `Waxaa loo xilsaaray ${assignee}` : "Waa laga soo celiyay shaqaalaha" });
        addLog(`Qalabka ${asset.id} (${name}) ayaa wax laga beddelay.`);
        if (status === "Ciladaysan" && oldStatus !== "Ciladaysan") {
          addNotification("Qalab ciladaysan", `${name} (${asset.id}) ayaa loo calaamadeeyay Ciladaysan.`, "warning", "assets");
        }
      } else {
        db.assets.unshift({
          id, name, type, brand, model, serial, department, location, assignee, purchaseDate, price, status, notes,
          history: [{ date: todayISO(), action: `Waxaa diiwaangeliyay ${currentUser.fullName}` }]
        });
        addLog(`Qalab cusub ${id} (${name}) ayaa la diiwaangeliyay.`);
        if (status === "Ciladaysan") addNotification("Qalab ciladaysan", `${name} (${id}) ayaa loo diiwaangeliyay Ciladaysan.`, "warning", "assets");
      }
      saveDB();
      closeModal();
      toast(MSG.SAVED, "success");
      renderAssets();
    };
  }

  function openAssignAssetModal(asset) {
    if (!asset) return;
    const isReturn = Boolean(asset.assignee);
    if (isReturn) {
      askConfirm(`Ma hubtaa inaad qalabka "${asset.name}" (${asset.id}) ka soo celiso ${asset.assignee}?`, () => {
        const prev = asset.assignee;
        asset.assignee = "";
        asset.status = "Kaydka ku jira";
        asset.history = asset.history || [];
        asset.history.unshift({ date: todayISO(), action: `Waxaa laga soo celiyay ${prev} (lagu celiyay kaydka)` });
        addLog(`Qalabka ${asset.id} waxaa laga soo celiyay ${prev}.`);
        saveDB();
        toast(MSG.SAVED, "success");
        renderAssets();
      }, "Ka soo celi Qalab");
      return;
    }
    const staffNames = [...new Set([...db.users.map(u => u.fullName), ...db.employees.map(e => e.name)])];
    openModal(
      `U Xilsaar Qalab: ${asset.id}`,
      `<p class="small-muted mb-2">Dooro shaqaalaha lagu wareejinayo <strong>${esc(asset.name)}</strong>.</p>
       <div class="form-group">
         <label>Qofka loo xilsaarayo <span class="req">*</span></label>
         <select id="asg-person">${staffNames.map(n => `<option>${esc(n)}</option>`).join("")}</select>
       </div>
       <div class="form-group">
         <label>Waaxda</label>
         <select id="asg-dept">${db.departments.map(d => `<option ${asset.department === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
       </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="asg-save">${ICONS.check} Xilsaar</button>`,
      "modal-sm"
    );
    document.getElementById("asg-save").onclick = () => {
      const person = document.getElementById("asg-person").value;
      const dept = document.getElementById("asg-dept").value;
      asset.assignee = person;
      asset.department = dept;
      if (asset.status === "Kaydka ku jira") asset.status = "Shaqaynaya";
      asset.history = asset.history || [];
      asset.history.unshift({ date: todayISO(), action: `Waxaa loo xilsaaray ${person} (${dept})` });
      addLog(`Qalabka ${asset.id} waxaa loo xilsaaray ${person}.`);
      addNotification("Qalab la xilsaaray", `${asset.name} (${asset.id}) ayaa loo xilsaaray ${person}.`, "info", "assets");
      saveDB();
      closeModal();
      toast(MSG.SAVED, "success");
      renderAssets();
    };
  }

  function openAssetDetailModal(asset) {
    if (!asset) return;
    const hist = asset.history || [];
    openModal(
      `Faahfaahinta Qalabka: ${asset.id}`,
      `
      <div class="detail-list mb-3">
        <div class="detail-box"><small>Magaca Qalabka</small><strong>${esc(asset.name)}</strong></div>
        <div class="detail-box"><small>Xaaladda</small><strong>${statusBadge(asset.status)}</strong></div>
        <div class="detail-box"><small>Nooca</small><strong>${esc(asset.type)}</strong></div>
        <div class="detail-box"><small>Brand / Model</small><strong>${esc(asset.brand)} ${esc(asset.model)}</strong></div>
        <div class="detail-box"><small>Serial Number</small><strong class="mono">${esc(asset.serial)}</strong></div>
        <div class="detail-box"><small>Waaxda / Goobta</small><strong>${esc(asset.department)} – ${esc(asset.location)}</strong></div>
        <div class="detail-box"><small>Qofka loo xilsaaray</small><strong>${esc(asset.assignee || "Lama xilsaarin")}</strong></div>
        <div class="detail-box"><small>Qiimaha & Taariikhda</small><strong>${money(asset.price)} • ${esc(asset.purchaseDate)}</strong></div>
        <div class="detail-box" style="grid-column:1/-1;"><small>Faahfaahin</small><strong>${esc(asset.notes || "—")}</strong></div>
      </div>
      <h4 style="font-size:14px;margin-bottom:8px;">Taariikhda Qalabka</h4>
      <div class="card">
        <div class="feed-list">
          ${hist.length ? hist.map(h => `<div class="feed-item"><div class="feed-icon">${ICONS.logs}</div><div class="feed-content"><strong>${esc(h.action)}</strong><div class="feed-meta">${esc(h.date)}</div></div></div>`).join("") : `<div class="empty-state">Taariikh lama hayo.</div>`}
        </div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Xir</button>`,
      "modal-lg"
    );
  }

  /* =================================================================
     4. SERVER MANAGEMENT – MAAMULKA SERVER-YADA
     ================================================================= */
  function renderServers() {
    const f = ui.servers;
    const canEdit = canManageRole(["Network Administrator"]);
    const filtered = db.servers.filter(s => {
      const txt = `${s.id} ${s.name} ${s.type} ${s.ip} ${s.os} ${s.owner}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.status && s.status !== f.status) return false;
      return true;
    });
    const counts = Object.fromEntries(SERVER_STATUSES.map(st => [st, db.servers.filter(s => s.status === st).length]));

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Server-yada</h2>
          <p>Diiwaanka server-yada hay'adda iyo kormeerka xaaladdooda tijaabada ah.</p>
        </div>
        <div class="section-actions">
          ${canEdit ? `<button type="button" class="btn btn-primary" id="btn-add-srv">${ICONS.plus} Ku dar Server Cusub</button>` : ""}
        </div>
      </div>

      <div class="alert alert-info">
        ${ICONS.info}
        <div><strong>Xog Demo ah:</strong> Xaaladaha server-yada halkan ka muuqda waa xog tijaabo ah oo gacanta lagu cusboonaysiin karo. Nidaamkani si toos ah uma kormeerayo server dhab ah.</div>
      </div>

      <div class="kpi-grid compact">
        <div class="kpi-card" style="--accent-color:#10b981;--icon-color:#10b981;--icon-bg:rgba(16,185,129,0.14)"><div><div class="kpi-label">Shaqaynaya</div><div class="kpi-value">${counts["Shaqaynaya"]}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
        <div class="kpi-card" style="--accent-color:#ef4444;--icon-color:#ef4444;--icon-bg:rgba(239,68,68,0.14)"><div><div class="kpi-label">Aan shaqaynayn</div><div class="kpi-value">${counts["Aan shaqaynayn"]}</div></div><div class="kpi-icon">${ICONS.alert}</div></div>
        <div class="kpi-card" style="--accent-color:#f59e0b;--icon-color:#f59e0b;--icon-bg:rgba(245,158,11,0.14)"><div><div class="kpi-label">Dayactir ku jira</div><div class="kpi-value">${counts["Dayactir ku jira"]}</div></div><div class="kpi-icon">${ICONS.maintenance}</div></div>
        <div class="kpi-card" style="--accent-color:#64748b;--icon-color:#94a3b8;--icon-bg:rgba(148,163,184,0.14)"><div><div class="kpi-label">Hawlgab ah</div><div class="kpi-value">${counts["Hawlgab ah"]}</div></div><div class="kpi-icon">${ICONS.servers}</div></div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="srv-q" placeholder="Raadi Server ID, magac, IP Address..." value="${esc(f.q)}">
          <select id="srv-status"><option value="">Dhammaan Xaaladaha</option>${SERVER_STATUSES.map(s => `<option ${f.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Server ID</th><th>Magaca</th><th>Nooca</th><th>IP Address</th><th>OS</th><th>Qalabka (RAM / Storage / CPU)</th><th>Masuulka</th><th>Dayactirka</th><th>Xaaladda</th><th>Ficillo</th></tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map(s => `
                <tr>
                  <td class="mono"><strong>${esc(s.id)}</strong></td>
                  <td><strong>${esc(s.name)}</strong><div class="small-muted">${esc(s.location)}</div></td>
                  <td>${esc(s.type)}</td>
                  <td class="mono">${esc(s.ip)}</td>
                  <td>${esc(s.os)}</td>
                  <td><small>${esc(s.ram)} • ${esc(s.storage)}<br>${esc(s.cpu)}</small></td>
                  <td>${esc(s.owner)}</td>
                  <td>${esc(s.lastMaintenance)}</td>
                  <td>${statusBadge(s.status)}</td>
                  <td>
                    <div class="actions-cell">
                      ${canEdit ? `<button type="button" class="icon-btn sm" data-edit-srv="${esc(s.id)}" title="Wax ka beddel">${ICONS.edit}</button>
                      <button type="button" class="icon-btn sm danger" data-del-srv="${esc(s.id)}" title="Tirtir">${ICONS.trash}</button>` : `<span class="small-muted">—</span>`}
                    </div>
                  </td>
                </tr>`).join("") : `<tr><td colspan="10" class="empty-state">Server lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("srv-q").oninput = e => { f.q = e.target.value; renderServers(); restoreFocus("srv-q"); };
    document.getElementById("srv-status").onchange = e => { f.status = e.target.value; renderServers(); };
    const addBtn = document.getElementById("btn-add-srv");
    if (addBtn) addBtn.onclick = () => openServerModal(null);
    main.querySelectorAll("[data-edit-srv]").forEach(b => b.onclick = () => openServerModal(db.servers.find(s => s.id === b.dataset.editSrv)));
    main.querySelectorAll("[data-del-srv]").forEach(b => b.onclick = () => {
      const s = db.servers.find(x => x.id === b.dataset.delSrv);
      askConfirm(`Ma hubtaa inaad tirtirto server-ka "${s.name}" (${s.id})?`, () => {
        db.servers = db.servers.filter(x => x.id !== s.id);
        addLog(`Server-ka ${s.id} (${s.name}) ayaa la tirtiray.`);
        saveDB();
        toast("Server-ka waa la tirtiray.", "success");
        renderServers();
      });
    });
  }

  function openServerModal(srv) {
    const isEdit = Boolean(srv);
    const owners = db.employees.map(e => e.name);
    openModal(
      isEdit ? `Wax ka beddel Server: ${srv.id}` : "Diiwaangeli Server Cusub",
      `
      <div class="form-grid">
        <div class="form-group"><label>Server ID <span class="req">*</span></label><input type="text" id="sf-id" class="mono" value="${esc(srv?.id || nextId(db.servers, "SRV"))}" ${isEdit ? "disabled" : ""}></div>
        <div class="form-group"><label>Magaca server-ka <span class="req">*</span></label><input type="text" id="sf-name" value="${esc(srv?.name || "")}"></div>
        <div class="form-group"><label>Nooca server-ka</label><input type="text" id="sf-type" value="${esc(srv?.type || "Application Server")}"></div>
        <div class="form-group"><label>IP Address <span class="req">*</span></label><input type="text" id="sf-ip" class="mono" value="${esc(srv?.ip || "192.168.10.")}"></div>
        <div class="form-group"><label>Operating System</label><input type="text" id="sf-os" value="${esc(srv?.os || "Ubuntu Server 24.04")}"></div>
        <div class="form-group"><label>Goobta server-ka</label><input type="text" id="sf-loc" value="${esc(srv?.location || "")}"></div>
        <div class="form-group"><label>RAM</label><input type="text" id="sf-ram" value="${esc(srv?.ram || "32 GB")}"></div>
        <div class="form-group"><label>Storage</label><input type="text" id="sf-sto" value="${esc(srv?.storage || "2 TB SSD")}"></div>
        <div class="form-group"><label>Processor</label><input type="text" id="sf-cpu" value="${esc(srv?.cpu || "Intel Xeon 8-Core")}"></div>
        <div class="form-group"><label>Qofka masuulka ka ah</label><select id="sf-owner">${owners.map(o => `<option ${srv?.owner === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Xaaladda server-ka</label><select id="sf-status">${SERVER_STATUSES.map(s => `<option ${srv?.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Taariikhda dayactirka</label><input type="date" id="sf-maint" value="${esc(srv?.lastMaintenance || todayISO())}"></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="sf-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );
    document.getElementById("sf-save").onclick = () => {
      const id = document.getElementById("sf-id").value.trim().toUpperCase();
      const name = document.getElementById("sf-name").value.trim();
      const ip = document.getElementById("sf-ip").value.trim();
      if (!id || !name || !ip) { toast(MSG.REQUIRED, "warning"); return; }
      if (!isEdit && db.servers.some(s => s.id.toUpperCase() === id)) { toast("Server ID-gan hore ayaa loo isticmaalay.", "danger"); return; }
      const payload = {
        name, ip,
        type: document.getElementById("sf-type").value.trim(),
        os: document.getElementById("sf-os").value.trim(),
        location: document.getElementById("sf-loc").value.trim(),
        ram: document.getElementById("sf-ram").value.trim(),
        storage: document.getElementById("sf-sto").value.trim(),
        cpu: document.getElementById("sf-cpu").value.trim(),
        owner: document.getElementById("sf-owner").value,
        status: document.getElementById("sf-status").value,
        lastMaintenance: document.getElementById("sf-maint").value
      };
      if (isEdit) {
        const old = srv.status;
        Object.assign(srv, payload);
        addLog(`Server-ka ${srv.id} ayaa la cusboonaysiiyay (${payload.status}).`);
        if (payload.status === "Aan shaqaynayn" && old !== "Aan shaqaynayn") {
          addNotification("Server aan shaqaynayn", `${name} (${srv.id}) wuxuu u beddelay Aan shaqaynayn.`, "danger", "servers");
        }
      } else {
        db.servers.unshift({ id, ...payload, registeredAt: todayISO() });
        addLog(`Server cusub ${id} (${name}) ayaa la diiwaangeliyay.`);
      }
      saveDB();
      closeModal();
      toast(MSG.SAVED, "success");
      renderServers();
    };
  }

  /* =================================================================
     5. NETWORK MANAGEMENT – MAAMULKA SHABAKADA
     ================================================================= */
  function renderNetworks() {
    const f = ui.networks;
    const canEdit = canManageRole(["Network Administrator"]);
    const filtered = db.networks.filter(n => {
      const txt = `${n.id} ${n.name} ${n.type} ${n.ip} ${n.router} ${n.switch} ${n.owner}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.type && n.type !== f.type) return false;
      if (f.status && n.status !== f.status) return false;
      return true;
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Shabakadaha</h2>
          <p>Maamul LAN, WAN, WLAN, IP subnets iyo diiwaanka ciladaha shabakadda (xog demo ah).</p>
        </div>
        <div class="section-actions">
          ${canEdit ? (f.tab === "faults"
            ? `<button type="button" class="btn btn-primary" id="btn-add-fault">${ICONS.plus} Diiwaangeli Cilad</button>`
            : `<button type="button" class="btn btn-primary" id="btn-add-net">${ICONS.plus} Ku dar Shabakad</button>`) : ""}
        </div>
      </div>

      <div class="tab-bar">
        <button type="button" class="tab-btn${f.tab === "list" ? " active" : ""}" data-net-tab="list">Shabakadaha (${db.networks.length})</button>
        <button type="button" class="tab-btn${f.tab === "faults" ? " active" : ""}" data-net-tab="faults">Diiwaanka Ciladaha (${db.networkFaults.length})</button>
        <button type="button" class="tab-btn${f.tab === "report" ? " active" : ""}" data-net-tab="report">Warbixinta Xaaladda</button>
      </div>

      ${f.tab === "list" ? `
      <div class="card">
        <div class="toolbar">
          <input type="search" id="net-q" placeholder="Raadi Network ID, magac, IP, router..." value="${esc(f.q)}">
          <select id="net-type"><option value="">Dhammaan Noocyada</option>${NETWORK_TYPES.map(t => `<option ${f.type === t ? "selected" : ""}>${t}</option>`).join("")}</select>
          <select id="net-status"><option value="">Dhammaan Xaaladaha</option>${NETWORK_STATUSES.map(s => `<option ${f.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Network ID</th><th>Magaca</th><th>Nooca</th><th>IP / Subnet</th><th>Gateway</th><th>Router / Switch</th><th>Goobta</th><th>Masuulka</th><th>Xaaladda</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(n => `
                <tr>
                  <td class="mono"><strong>${esc(n.id)}</strong></td>
                  <td><strong>${esc(n.name)}</strong></td>
                  <td>${badge(n.type, n.type === "WAN" ? "purple" : n.type === "WLAN" ? "info" : "blue", true)}</td>
                  <td class="mono">${esc(n.ip)}<div class="small-muted">${esc(n.subnet)}</div></td>
                  <td class="mono">${esc(n.gateway)}</td>
                  <td><small>${esc(n.router)}<br>${esc(n.switch)}</small></td>
                  <td>${esc(n.location)}</td>
                  <td>${esc(n.owner)}</td>
                  <td>${statusBadge(n.status)}</td>
                  <td><div class="actions-cell">
                    ${canEdit ? `<button type="button" class="icon-btn sm" data-edit-net="${esc(n.id)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn sm danger" data-del-net="${esc(n.id)}">${ICONS.trash}</button>` : "—"}
                  </div></td>
                </tr>`).join("") : `<tr><td colspan="10" class="empty-state">Shabakad lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>` : ""}

      ${f.tab === "faults" ? `
      <div class="card">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Fault ID</th><th>Shabakadda</th><th>Ciladda</th><th>Taariikhda</th><th>Qofka Soo Gudbiyay</th><th>Xaaladda</th><th>Faahfaahin</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${db.networkFaults.length ? db.networkFaults.map(fl => `
                <tr>
                  <td class="mono">${esc(fl.id)}</td>
                  <td class="mono">${esc(fl.networkId)}</td>
                  <td><strong>${esc(fl.title)}</strong></td>
                  <td>${esc(fl.date)}</td>
                  <td>${esc(fl.reportedBy)}</td>
                  <td>${statusBadge(fl.status)}</td>
                  <td>${esc(fl.notes)}</td>
                  <td>${canEdit ? `<button type="button" class="icon-btn sm danger" data-del-fault="${esc(fl.id)}">${ICONS.trash}</button>` : "—"}</td>
                </tr>`).join("") : `<tr><td colspan="8" class="empty-state">Cilad lama diiwaangelin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>` : ""}

      ${f.tab === "report" ? `
      <div class="kpi-grid">
        <div class="kpi-card" style="--accent-color:#10b981"><div><div class="kpi-label">Shabakado Shaqaynaya</div><div class="kpi-value">${db.networks.filter(n => n.status === "Shaqaynaya").length}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
        <div class="kpi-card" style="--accent-color:#3b82f6"><div><div class="kpi-label">LAN</div><div class="kpi-value">${db.networks.filter(n => n.type === "LAN").length}</div></div><div class="kpi-icon">${ICONS.networks}</div></div>
        <div class="kpi-card" style="--accent-color:#6366f1"><div><div class="kpi-label">WAN</div><div class="kpi-value">${db.networks.filter(n => n.type === "WAN").length}</div></div><div class="kpi-icon">${ICONS.networks}</div></div>
        <div class="kpi-card" style="--accent-color:#06b6d4"><div><div class="kpi-label">WLAN</div><div class="kpi-value">${db.networks.filter(n => n.type === "WLAN").length}</div></div><div class="kpi-icon">${ICONS.networks}</div></div>
      </div>` : ""}
    `;

    main.querySelectorAll("[data-net-tab]").forEach(b => b.onclick = () => { f.tab = b.dataset.netTab; renderNetworks(); });
    const qEl = document.getElementById("net-q");
    if (qEl) {
      qEl.oninput = e => { f.q = e.target.value; renderNetworks(); restoreFocus("net-q"); };
      document.getElementById("net-type").onchange = e => { f.type = e.target.value; renderNetworks(); };
      document.getElementById("net-status").onchange = e => { f.status = e.target.value; renderNetworks(); };
    }
    const addNet = document.getElementById("btn-add-net");
    if (addNet) addNet.onclick = () => openNetworkModal(null);
    const addFault = document.getElementById("btn-add-fault");
    if (addFault) addFault.onclick = openNetworkFaultModal;
    main.querySelectorAll("[data-edit-net]").forEach(b => b.onclick = () => openNetworkModal(db.networks.find(n => n.id === b.dataset.editNet)));
    main.querySelectorAll("[data-del-net]").forEach(b => b.onclick = () => {
      const n = db.networks.find(x => x.id === b.dataset.delNet);
      askConfirm(`Ma hubtaa inaad tirtirto shabakadda "${n.name}" (${n.id})?`, () => {
        db.networks = db.networks.filter(x => x.id !== n.id);
        addLog(`Shabakadda ${n.id} (${n.name}) ayaa la tirtiray.`);
        saveDB();
        toast("Shabakadda waa la tirtiray.", "success");
        renderNetworks();
      });
    });
    main.querySelectorAll("[data-del-fault]").forEach(b => b.onclick = () => {
      db.networkFaults = db.networkFaults.filter(x => x.id !== b.dataset.delFault);
      saveDB();
      toast("Diiwaanka ciladda waa la tirtiray.", "success");
      renderNetworks();
    });
  }

  function openNetworkModal(net) {
    const isEdit = Boolean(net);
    const owners = db.employees.map(e => e.name);
    openModal(
      isEdit ? `Wax ka beddel Shabakad: ${net.id}` : "Diiwaangeli Shabakad Cusub",
      `
      <div class="form-grid">
        <div class="form-group"><label>Network ID <span class="req">*</span></label><input type="text" id="nf-id" class="mono" value="${esc(net?.id || nextId(db.networks, "NET"))}" ${isEdit ? "disabled" : ""}></div>
        <div class="form-group"><label>Magaca shabakadda <span class="req">*</span></label><input type="text" id="nf-name" value="${esc(net?.name || "")}"></div>
        <div class="form-group"><label>Nooca</label><select id="nf-type">${NETWORK_TYPES.map(t => `<option ${net?.type === t ? "selected" : ""}>${t}</option>`).join("")}</select></div>
        <div class="form-group"><label>IP Address <span class="req">*</span></label><input type="text" id="nf-ip" class="mono" value="${esc(net?.ip || "192.168.30.0")}"></div>
        <div class="form-group"><label>Subnet Mask</label><input type="text" id="nf-sub" class="mono" value="${esc(net?.subnet || "255.255.255.0")}"></div>
        <div class="form-group"><label>Default Gateway</label><input type="text" id="nf-gw" class="mono" value="${esc(net?.gateway || "192.168.30.1")}"></div>
        <div class="form-group"><label>Router</label><input type="text" id="nf-rtr" value="${esc(net?.router || "")}"></div>
        <div class="form-group"><label>Switch</label><input type="text" id="nf-sw" value="${esc(net?.switch || "")}"></div>
        <div class="form-group"><label>Goobta</label><input type="text" id="nf-loc" value="${esc(net?.location || "")}"></div>
        <div class="form-group"><label>Masuulka</label><select id="nf-own">${owners.map(o => `<option ${net?.owner === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div class="form-group span-2"><label>Xaaladda</label><select id="nf-status">${NETWORK_STATUSES.map(s => `<option ${net?.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="nf-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );
    document.getElementById("nf-save").onclick = () => {
      const id = document.getElementById("nf-id").value.trim().toUpperCase();
      const name = document.getElementById("nf-name").value.trim();
      const ip = document.getElementById("nf-ip").value.trim();
      if (!id || !name || !ip) { toast(MSG.REQUIRED, "warning"); return; }
      if (!isEdit && db.networks.some(n => n.id.toUpperCase() === id)) { toast("Network ID-gan hore ayaa loo isticmaalay.", "danger"); return; }
      const payload = {
        name, ip,
        type: document.getElementById("nf-type").value,
        subnet: document.getElementById("nf-sub").value.trim(),
        gateway: document.getElementById("nf-gw").value.trim(),
        router: document.getElementById("nf-rtr").value.trim(),
        switch: document.getElementById("nf-sw").value.trim(),
        location: document.getElementById("nf-loc").value.trim(),
        owner: document.getElementById("nf-own").value,
        status: document.getElementById("nf-status").value
      };
      if (isEdit) { Object.assign(net, payload); addLog(`Shabakadda ${net.id} ayaa wax laga beddelay.`); }
      else { db.networks.unshift({ id, ...payload }); addLog(`Shabakad cusub ${id} (${name}) ayaa la diiwaangeliyay.`); }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderNetworks();
    };
  }

  function openNetworkFaultModal() {
    openModal(
      "Diiwaangeli Cilad Shabakad",
      `<div class="form-group"><label>Shabakadda</label><select id="fl-net">${db.networks.map(n => `<option value="${esc(n.id)}">${esc(n.id)} – ${esc(n.name)}</option>`).join("")}</select></div>
       <div class="form-group"><label>Cinwaanka Ciladda <span class="req">*</span></label><input type="text" id="fl-title"></div>
       <div class="form-group"><label>Xaaladda</label><select id="fl-status"><option>Sugaya</option><option>Socda</option><option>La xalliyay</option></select></div>
       <div class="form-group"><label>Faahfaahin</label><textarea id="fl-notes"></textarea></div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="fl-save">${ICONS.check} Kaydi</button>`,
      "modal-sm"
    );
    document.getElementById("fl-save").onclick = () => {
      const title = document.getElementById("fl-title").value.trim();
      if (!title) { toast(MSG.REQUIRED, "warning"); return; }
      db.networkFaults.unshift({
        id: nextId(db.networkFaults, "NFL"),
        networkId: document.getElementById("fl-net").value,
        title,
        date: todayISO(),
        status: document.getElementById("fl-status").value,
        reportedBy: currentUser.fullName,
        notes: document.getElementById("fl-notes").value.trim()
      });
      addLog(`Cilad shabakad cusub ayaa la diiwaangeliyay: ${title}.`);
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderNetworks();
    };
  }

  /* =================================================================
     6. IT SUPPORT – CODSIYADA CAAWIMAADDA
     ================================================================= */
  function renderTickets() {
    const f = ui.tickets;
    const isStaff = currentUser.role === "Staff / Other Users";
    const isTech = currentUser.role === "IT Technician";
    const canManage = canManageRole(["IT Manager", "Help Desk", "IT Technician"]);
    const base = isStaff
      ? db.tickets.filter(t => t.requester === currentUser.fullName)
      : isTech
        ? db.tickets.filter(t => t.assignee === currentUser.fullName || !t.assignee)
        : db.tickets;

    const filtered = base.filter(t => {
      const txt = `${t.id} ${t.requester} ${t.title} ${t.description} ${t.department} ${t.assignee}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.status && t.status !== f.status) return false;
      if (f.priority && t.priority !== f.priority) return false;
      if (f.type && t.type !== f.type) return false;
      if (f.dept && t.department !== f.dept) return false;
      return true;
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>IT Support – Codsiyada Caawimaadda</h2>
          <p>Diiwaangeli ciladaha IT-ga, u xilsaar farsamayaqaan, kuna cusboonaysii xaaladda codsiyada.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-tkt">${ICONS.plus} Codsi Cusub</button>
        </div>
      </div>

      <div class="kpi-grid compact">
        <div class="kpi-card" style="--accent-color:#3b82f6"><div><div class="kpi-label">Wadarta Codsiyada</div><div class="kpi-value">${base.length}</div></div><div class="kpi-icon">${ICONS.tickets}</div></div>
        <div class="kpi-card" style="--accent-color:#22d3ee"><div><div class="kpi-label">Cusub</div><div class="kpi-value">${base.filter(t => t.status === "Cusub").length}</div></div><div class="kpi-icon">${ICONS.plus}</div></div>
        <div class="kpi-card" style="--accent-color:#f59e0b;--icon-color:#f59e0b;--icon-bg:rgba(245,158,11,0.14)"><div><div class="kpi-label">Shaqo ka socoto</div><div class="kpi-value">${base.filter(t => ["Sugaya", "Shaqo ka socoto"].includes(t.status)).length}</div></div><div class="kpi-icon">${ICONS.maintenance}</div></div>
        <div class="kpi-card" style="--accent-color:#10b981;--icon-color:#10b981;--icon-bg:rgba(16,185,129,0.14)"><div><div class="kpi-label">La xalliyay / Xiran</div><div class="kpi-value">${base.filter(t => ["La xalliyay", "Xiran"].includes(t.status)).length}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="tkt-q" placeholder="Raadi Ticket ID, cinwaan, codsade..." value="${esc(f.q)}">
          <select id="tkt-status"><option value="">Dhammaan Xaaladaha</option>${TICKET_STATUSES.map(s => `<option ${f.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
          <select id="tkt-priority"><option value="">Dhammaan Mudnaanta</option>${TICKET_PRIORITIES.map(p => `<option ${f.priority === p ? "selected" : ""}>${p}</option>`).join("")}</select>
          <select id="tkt-type"><option value="">Dhammaan Noocyada</option>${TICKET_TYPES.map(t => `<option ${f.type === t ? "selected" : ""}>${t}</option>`).join("")}</select>
          <select id="tkt-dept"><option value="">Dhammaan Waaxaha</option>${db.departments.map(d => `<option ${f.dept === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Ticket ID</th><th>Codsadaha</th><th>Waaxda</th><th>Dhibaatada</th><th>Nooca</th><th>Mudnaanta</th><th>Farsamayaqaan</th><th>Taariikhda</th><th>Xaaladda</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(t => `
                <tr>
                  <td class="mono"><strong>${esc(t.id)}</strong></td>
                  <td>${esc(t.requester)}</td>
                  <td>${esc(t.department)}</td>
                  <td><strong>${esc(t.title)}</strong><div class="small-muted">${esc(t.description.slice(0, 58))}${t.description.length > 58 ? "…" : ""}</div></td>
                  <td>${esc(t.type)}</td>
                  <td>${priorityBadge(t.priority)}</td>
                  <td>${esc(t.assignee || "Lama xilsaarin")}</td>
                  <td>${esc(t.date)}</td>
                  <td>${statusBadge(t.status)}</td>
                  <td><div class="actions-cell">
                    ${canManage ? `<button type="button" class="icon-btn sm" data-edit-tkt="${esc(t.id)}" title="Wax ka beddel / Xilsaar / Xaalad">${ICONS.edit}</button>` : ""}
                    ${canManageRole(["IT Manager", "Help Desk"]) ? `<button type="button" class="icon-btn sm danger" data-del-tkt="${esc(t.id)}" title="Tirtir">${ICONS.trash}</button>` : ""}
                  </div></td>
                </tr>`).join("") : `<tr><td colspan="10" class="empty-state">Codsi IT Support ah lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-add-tkt").onclick = () => openTicketModal(null);
    document.getElementById("tkt-q").oninput = e => { f.q = e.target.value; renderTickets(); restoreFocus("tkt-q"); };
    document.getElementById("tkt-status").onchange = e => { f.status = e.target.value; renderTickets(); };
    document.getElementById("tkt-priority").onchange = e => { f.priority = e.target.value; renderTickets(); };
    document.getElementById("tkt-type").onchange = e => { f.type = e.target.value; renderTickets(); };
    document.getElementById("tkt-dept").onchange = e => { f.dept = e.target.value; renderTickets(); };
    main.querySelectorAll("[data-edit-tkt]").forEach(b => b.onclick = () => openTicketModal(db.tickets.find(t => t.id === b.dataset.editTkt)));
    main.querySelectorAll("[data-del-tkt]").forEach(b => b.onclick = () => {
      const t = db.tickets.find(x => x.id === b.dataset.delTkt);
      askConfirm(`Ma hubtaa inaad tirtirto codsiga ${t.id}?`, () => {
        db.tickets = db.tickets.filter(x => x.id !== t.id);
        addLog(`Ticket ${t.id} ayaa la tirtiray.`);
        saveDB(); updateNotifBadges(); toast("Codsiga waa la tirtiray.", "success"); renderTickets();
      });
    });
  }

  function openTicketModal(tkt) {
    const isEdit = Boolean(tkt);
    const techs = db.employees.map(e => e.name);
    openModal(
      isEdit ? `Cusboonaysii Codsi: ${tkt.id}` : "Diiwaangeli Codsi IT Support Cusub",
      `
      <div class="form-grid">
        <div class="form-group"><label>Magaca qofka codsaday <span class="req">*</span></label><input type="text" id="tf-req" value="${esc(tkt?.requester || currentUser.fullName)}"></div>
        <div class="form-group"><label>Waaxda</label><select id="tf-dept">${db.departments.map(d => `<option ${(tkt?.department || currentUser.department) === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select></div>
        <div class="form-group span-2"><label>Cinwaanka dhibaatada <span class="req">*</span></label><input type="text" id="tf-title" value="${esc(tkt?.title || "")}"></div>
        <div class="form-group"><label>Nooca dhibaatada</label><select id="tf-type">${TICKET_TYPES.map(t => `<option ${tkt?.type === t ? "selected" : ""}>${t}</option>`).join("")}</select></div>
        <div class="form-group"><label>Heerka mudnaanta</label><select id="tf-pri">${TICKET_PRIORITIES.map(p => `<option ${(tkt?.priority || "Dhexdhexaad") === p ? "selected" : ""}>${p}</option>`).join("")}</select></div>
        <div class="form-group"><label>Qofka loo xilsaaray</label><select id="tf-asg"><option value="">— Lama xilsaarin —</option>${techs.map(n => `<option ${tkt?.assignee === n ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Xaaladda codsiga</label><select id="tf-status">${TICKET_STATUSES.map(s => `<option ${(tkt?.status || "Cusub") === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
        <div class="form-group span-2"><label>Sharaxaadda dhibaatada <span class="req">*</span></label><textarea id="tf-desc">${esc(tkt?.description || "")}</textarea></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="tf-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );
    document.getElementById("tf-save").onclick = () => {
      const requester = document.getElementById("tf-req").value.trim();
      const title = document.getElementById("tf-title").value.trim();
      const description = document.getElementById("tf-desc").value.trim();
      if (!requester || !title || !description) { toast(MSG.REQUIRED, "warning"); return; }
      const payload = {
        requester, title, description,
        department: document.getElementById("tf-dept").value,
        type: document.getElementById("tf-type").value,
        priority: document.getElementById("tf-pri").value,
        assignee: document.getElementById("tf-asg").value,
        status: document.getElementById("tf-status").value
      };
      if (isEdit) {
        const prev = tkt.status;
        Object.assign(tkt, payload);
        if (payload.status === "La xalliyay" && prev !== "La xalliyay") {
          addLog(`Ticket ${tkt.id} waa la xalliyay.`);
        } else {
          addLog(`Ticket ${tkt.id} ayaa la cusboonaysiiyay (${payload.status}).`);
        }
      } else {
        const id = nextId(db.tickets, "TKT");
        db.tickets.unshift({ id, ...payload, date: todayISO() });
        addLog(`Ticket cusub ${id} ayaa la diiwaangeliyay: ${title}.`);
        addNotification(`Ticket cusub (${id})`, `${title} – ${payload.department} (${payload.priority}).`, payload.priority === "Degdeg" ? "danger" : "info", "tickets");
      }
      saveDB(); updateNotifBadges(); closeModal(); toast(MSG.SAVED, "success"); renderTickets();
    };
  }

  /* =================================================================
     7. MAAMULKA SHAQAALAHA IT-GA
     ================================================================= */
  function renderEmployees() {
    const f = ui.employees;
    const filtered = db.employees.filter(e => {
      const txt = `${e.id} ${e.name} ${e.position} ${e.specialty} ${e.email} ${e.department}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.status && e.status !== f.status) return false;
      if (f.dept && e.department !== f.dept) return false;
      return true;
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Shaqaalaha IT-ga</h2>
          <p>Diiwaanka shaqaalaha, imaanshaha, fasaxyada, hawlaha loo xilsaaray iyo qiimeynta.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-emp">${ICONS.userPlus} Ku dar Shaqaale</button>
        </div>
      </div>

      <div class="tab-bar">
        <button type="button" class="tab-btn${f.tab === "list" ? " active" : ""}" data-emp-tab="list">Shaqaalaha (${db.employees.length})</button>
        <button type="button" class="tab-btn${f.tab === "attendance" ? " active" : ""}" data-emp-tab="attendance">Imaanshaha & Fasaxyada</button>
        <button type="button" class="tab-btn${f.tab === "rating" ? " active" : ""}" data-emp-tab="rating">Qiimeynta Shaqaalaha</button>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="emp-q" placeholder="Raadi Employee ID, magac, xil, takhasus..." value="${esc(f.q)}">
          <select id="emp-status"><option value="">Dhammaan Xaaladaha</option><option ${f.status === "Firfircoon" ? "selected" : ""}>Firfircoon</option><option ${f.status === "Fasax" ? "selected" : ""}>Fasax</option><option ${f.status === "Shaqada ka tagay" ? "selected" : ""}>Shaqada ka tagay</option></select>
          <select id="emp-dept"><option value="">Dhammaan Waaxaha</option>${db.departments.map(d => `<option ${f.dept === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          ${f.tab === "list" ? `
          <table>
            <thead><tr><th>Employee ID</th><th>Magaca</th><th>Xilka / Takhasuska</th><th>Waaxda</th><th>Telefoon / Email</th><th>Hawlaha</th><th>Shaqo Bilaabista</th><th>Xaaladda</th><th>Ficillo</th></tr></thead>
            <tbody>${filtered.length ? filtered.map(e => `
              <tr>
                <td class="mono"><strong>${esc(e.id)}</strong></td>
                <td><strong>${esc(e.name)}</strong></td>
                <td>${esc(e.position)}<div class="small-muted">${esc(e.specialty)}</div></td>
                <td>${esc(e.department)}</td>
                <td>${esc(e.phone)}<div class="small-muted">${esc(e.email)}</div></td>
                <td><small>${esc(e.tasks)}</small></td>
                <td>${esc(e.startDate)}</td>
                <td>${statusBadge(e.status)}</td>
                <td><div class="actions-cell">
                  <button type="button" class="icon-btn sm" data-edit-emp="${esc(e.id)}">${ICONS.edit}</button>
                  <button type="button" class="icon-btn sm danger" data-del-emp="${esc(e.id)}">${ICONS.trash}</button>
                </div></td>
              </tr>`).join("") : `<tr><td colspan="9" class="empty-state">Shaqaale lama helin.</td></tr>`}</tbody>
          </table>` : ""}

          ${f.tab === "attendance" ? `
          <table>
            <thead><tr><th>ID</th><th>Magaca</th><th>Xilka</th><th>Imaanshaha</th><th>Fasaxyada</th><th>Beddel</th></tr></thead>
            <tbody>${filtered.map(e => `
              <tr>
                <td class="mono">${esc(e.id)}</td>
                <td><strong>${esc(e.name)}</strong></td>
                <td>${esc(e.position)}</td>
                <td>${statusBadge(e.attendance)}</td>
                <td>${esc(e.leaves)}</td>
                <td><button type="button" class="btn btn-secondary btn-sm" data-edit-emp="${esc(e.id)}">Cusboonaysii</button></td>
              </tr>`).join("")}</tbody>
          </table>` : ""}

          ${f.tab === "rating" ? `
          <table>
            <thead><tr><th>ID</th><th>Magaca</th><th>Takhasuska</th><th>Qiimeynta</th><th>Xaaladda</th></tr></thead>
            <tbody>${filtered.map(e => `
              <tr>
                <td class="mono">${esc(e.id)}</td>
                <td><strong>${esc(e.name)}</strong></td>
                <td>${esc(e.specialty)}</td>
                <td><span class="stars">${"★".repeat(Number(e.rating || 4))}${"☆".repeat(5 - Number(e.rating || 4))}</span> (${e.rating}/5)</td>
                <td>${statusBadge(e.status)}</td>
              </tr>`).join("")}</tbody>
          </table>` : ""}
        </div>
      </div>
    `;

    main.querySelectorAll("[data-emp-tab]").forEach(b => b.onclick = () => { f.tab = b.dataset.empTab; renderEmployees(); });
    document.getElementById("btn-add-emp").onclick = () => openEmployeeModal(null);
    document.getElementById("emp-q").oninput = e => { f.q = e.target.value; renderEmployees(); restoreFocus("emp-q"); };
    document.getElementById("emp-status").onchange = e => { f.status = e.target.value; renderEmployees(); };
    document.getElementById("emp-dept").onchange = e => { f.dept = e.target.value; renderEmployees(); };
    main.querySelectorAll("[data-edit-emp]").forEach(b => b.onclick = () => openEmployeeModal(db.employees.find(e => e.id === b.dataset.editEmp)));
    main.querySelectorAll("[data-del-emp]").forEach(b => b.onclick = () => {
      const e = db.employees.find(x => x.id === b.dataset.delEmp);
      askConfirm(`Ma hubtaa inaad tirtirto shaqaalaha "${e.name}"?`, () => {
        db.employees = db.employees.filter(x => x.id !== e.id);
        addLog(`Shaqaalaha ${e.id} (${e.name}) ayaa la tirtiray.`);
        saveDB(); toast("Shaqaalaha waa la tirtiray.", "success"); renderEmployees();
      });
    });
  }

  function openEmployeeModal(emp) {
    const isEdit = Boolean(emp);
    openModal(
      isEdit ? `Wax ka beddel Shaqaale: ${emp.id}` : "Diiwaangeli Shaqaale IT Cusub",
      `
      <div class="form-grid">
        <div class="form-group"><label>Magaca shaqaalaha <span class="req">*</span></label><input type="text" id="ef-name" value="${esc(emp?.name || "")}"></div>
        <div class="form-group"><label>Telefoonka</label><input type="text" id="ef-phone" value="${esc(emp?.phone || "")}"></div>
        <div class="form-group"><label>Email <span class="req">*</span></label><input type="email" id="ef-email" value="${esc(emp?.email || "")}"></div>
        <div class="form-group"><label>Waaxda</label><select id="ef-dept">${db.departments.map(d => `<option ${(emp?.department || "IT") === d.name ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Xilka</label><input type="text" id="ef-pos" value="${esc(emp?.position || "")}"></div>
        <div class="form-group"><label>Takhasuska</label><input type="text" id="ef-spec" value="${esc(emp?.specialty || "")}"></div>
        <div class="form-group"><label>Taariikhda shaqo bilaabista</label><input type="date" id="ef-start" value="${esc(emp?.startDate || todayISO())}"></div>
        <div class="form-group"><label>Xaaladda shaqaalaha</label><select id="ef-status"><option ${emp?.status === "Firfircoon" ? "selected" : ""}>Firfircoon</option><option ${emp?.status === "Fasax" ? "selected" : ""}>Fasax</option><option ${emp?.status === "Shaqada ka tagay" ? "selected" : ""}>Shaqada ka tagay</option></select></div>
        <div class="form-group"><label>Imaanshaha</label><select id="ef-att"><option ${emp?.attendance === "Jooga" ? "selected" : ""}>Jooga</option><option ${emp?.attendance === "Maqan" ? "selected" : ""}>Maqan</option><option ${emp?.attendance === "Fasax" ? "selected" : ""}>Fasax</option></select></div>
        <div class="form-group"><label>Qiimeynta (1–5)</label><input type="number" id="ef-rate" min="1" max="5" value="${esc(emp?.rating || 4)}"></div>
        <div class="form-group"><label>Fasaxyada</label><input type="text" id="ef-leaves" value="${esc(emp?.leaves || "10 maalmood hadhay")}"></div>
        <div class="form-group"><label>Hawlaha loo xilsaaray</label><input type="text" id="ef-tasks" value="${esc(emp?.tasks || "")}"></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="ef-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );
    document.getElementById("ef-save").onclick = () => {
      const name = document.getElementById("ef-name").value.trim();
      const email = document.getElementById("ef-email").value.trim();
      if (!name || !email) { toast(MSG.REQUIRED, "warning"); return; }
      const payload = {
        name, email,
        phone: document.getElementById("ef-phone").value.trim(),
        department: document.getElementById("ef-dept").value,
        position: document.getElementById("ef-pos").value.trim(),
        specialty: document.getElementById("ef-spec").value.trim(),
        startDate: document.getElementById("ef-start").value,
        status: document.getElementById("ef-status").value,
        attendance: document.getElementById("ef-att").value,
        rating: Math.max(1, Math.min(5, Number(document.getElementById("ef-rate").value) || 4)),
        leaves: document.getElementById("ef-leaves").value.trim(),
        tasks: document.getElementById("ef-tasks").value.trim()
      };
      if (isEdit) { Object.assign(emp, payload); addLog(`Xogta shaqaalaha ${emp.id} (${name}) ayaa wax laga beddelay.`); }
      else { const id = nextId(db.employees, "EMP"); db.employees.unshift({ id, ...payload }); addLog(`Shaqaale cusub ${id} (${name}) ayaa la diiwaangeliyay.`); }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderEmployees();
    };
  }

  /* =================================================================
     8. MAAMULKA DAYACTIRKA
     ================================================================= */
  function renderMaintenance() {
    const f = ui.maintenance;
    const filtered = db.maintenance.filter(m => {
      const txt = `${m.id} ${m.assetId} ${m.assetName} ${m.issue} ${m.tech}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.status && m.status !== f.status) return false;
      return true;
    });
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Dayactirka Qalabka</h2>
          <p>Diiwaangeli qalabka ciladaysan. Marka dayactirku dhammaado, si toos ah ayaad u cusboonaysiin kartaa xaaladda qalabka.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-mnt">${ICONS.plus} Diiwaangeli Dayactir</button>
        </div>
      </div>

      <div class="kpi-grid compact">
        <div class="kpi-card" style="--accent-color:#f59e0b"><div><div class="kpi-label">Sugaya / Socda</div><div class="kpi-value">${db.maintenance.filter(m => ["Sugaya", "Socda"].includes(m.status)).length}</div></div><div class="kpi-icon">${ICONS.maintenance}</div></div>
        <div class="kpi-card" style="--accent-color:#10b981;--icon-color:#10b981;--icon-bg:rgba(16,185,129,0.14)"><div><div class="kpi-label">Dhammaaday</div><div class="kpi-value">${db.maintenance.filter(m => m.status === "Dhammaaday").length}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
        <div class="kpi-card" style="--accent-color:#3b82f6"><div><div class="kpi-label">Kharashka Guud</div><div class="kpi-value">${money(db.maintenance.reduce((s, m) => s + Number(m.cost || 0), 0))}</div></div><div class="kpi-icon">${ICONS.finance}</div></div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="mnt-q" placeholder="Raadi ID, Asset ID, cilad, farsamayaqaan..." value="${esc(f.q)}">
          <select id="mnt-status"><option value="">Dhammaan Xaaladaha</option>${MAINT_STATUSES.map(s => `<option ${f.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Asset ID</th><th>Qalabka</th><th>Ciladda</th><th>Farsamayaqaan</th><th>Qaybaha la beddelay</th><th>Kharashka</th><th>Dayactirka Xiga</th><th>Xaaladda</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(m => `
                <tr>
                  <td class="mono">${esc(m.id)}</td>
                  <td class="mono"><strong>${esc(m.assetId)}</strong></td>
                  <td>${esc(m.assetName)}</td>
                  <td>${esc(m.issue)}</td>
                  <td>${esc(m.tech)}</td>
                  <td><small>${esc(m.parts || "—")}</small></td>
                  <td>${money(m.cost)}</td>
                  <td>${esc(m.nextDate)}</td>
                  <td>${statusBadge(m.status)}</td>
                  <td><div class="actions-cell">
                    ${m.status !== "Dhammaaday" ? `<button type="button" class="icon-btn sm" title="Dhammee & Cusboonaysii qalabka" data-done-mnt="${esc(m.id)}">${ICONS.check}</button>` : ""}
                    <button type="button" class="icon-btn sm" data-edit-mnt="${esc(m.id)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn sm danger" data-del-mnt="${esc(m.id)}">${ICONS.trash}</button>
                  </div></td>
                </tr>`).join("") : `<tr><td colspan="10" class="empty-state">Diiwaan dayactir lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-add-mnt").onclick = () => openMaintModal(null);
    document.getElementById("mnt-q").oninput = e => { f.q = e.target.value; renderMaintenance(); restoreFocus("mnt-q"); };
    document.getElementById("mnt-status").onchange = e => { f.status = e.target.value; renderMaintenance(); };
    main.querySelectorAll("[data-edit-mnt]").forEach(b => b.onclick = () => openMaintModal(db.maintenance.find(m => m.id === b.dataset.editMnt)));
    main.querySelectorAll("[data-done-mnt]").forEach(b => b.onclick = () => {
      const m = db.maintenance.find(x => x.id === b.dataset.doneMnt);
      askConfirm(`Ma hubtaa in dayactirka ${m.id} dhammaaday, qalabka ${m.assetId}-na loo beddelo "Shaqaynaya"?`, () => {
        m.status = "Dhammaaday";
        const asset = db.assets.find(a => a.id === m.assetId);
        if (asset) {
          asset.status = "Shaqaynaya";
          asset.history = asset.history || [];
          asset.history.unshift({ date: todayISO(), action: `Dayactirka ${m.id} waa la dhammeeyay → Shaqaynaya` });
        }
        addLog(`Dayactirka ${m.id} (${m.assetId}) ayaa la dhammeeyay.`);
        saveDB(); toast(MSG.SAVED, "success"); renderMaintenance();
      }, "Dhammee Dayactirka");
    });
    main.querySelectorAll("[data-del-mnt]").forEach(b => b.onclick = () => {
      const m = db.maintenance.find(x => x.id === b.dataset.delMnt);
      askConfirm(`Ma hubtaa inaad tirtirto diiwaanka ${m.id}?`, () => {
        db.maintenance = db.maintenance.filter(x => x.id !== m.id);
        saveDB(); toast("Diiwaanka waa la tirtiray.", "success"); renderMaintenance();
      });
    });
  }

  function openMaintModal(mnt) {
    const isEdit = Boolean(mnt);
    const techs = db.employees.map(e => e.name);
    openModal(
      isEdit ? `Wax ka beddel Dayactir: ${mnt.id}` : "Diiwaangeli Dayactir Cusub",
      `
      <div class="form-grid">
        <div class="form-group"><label>Qalabka (Asset ID) <span class="req">*</span></label><select id="mf-asset">${db.assets.map(a => `<option value="${esc(a.id)}" ${mnt?.assetId === a.id ? "selected" : ""}>${esc(a.id)} – ${esc(a.name)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Nooca ciladda <span class="req">*</span></label><input type="text" id="mf-issue" value="${esc(mnt?.issue || "")}"></div>
        <div class="form-group"><label>Taariikhda dayactirka</label><input type="date" id="mf-date" value="${esc(mnt?.date || todayISO())}"></div>
        <div class="form-group"><label>Farsamayaqaanka</label><select id="mf-tech">${techs.map(t => `<option ${mnt?.tech === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Kharashka ($)</label><input type="number" id="mf-cost" min="0" step="0.01" value="${esc(mnt?.cost ?? 0)}"></div>
        <div class="form-group"><label>Qaybaha la beddelay</label><input type="text" id="mf-parts" value="${esc(mnt?.parts || "")}"></div>
        <div class="form-group"><label>Xaaladda dayactirka</label><select id="mf-status">${MAINT_STATUSES.map(s => `<option ${mnt?.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
        <div class="form-group"><label>Taariikhda dayactirka xiga</label><input type="date" id="mf-next" value="${esc(mnt?.nextDate || offsetDateISO(120))}"></div>
        <div class="form-group span-2"><label>Faahfaahinta</label><textarea id="mf-notes">${esc(mnt?.notes || "")}</textarea></div>
        <div class="form-group span-2">
          <label class="checkbox-row">
            <input type="checkbox" id="mf-sync" checked>
            <span>Si toos ah u cusboonaysii xaaladda qalabka (Dhammaaday → Shaqaynaya, Sugaya/Socda → Dayactir ku jira)</span>
          </label>
        </div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="mf-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );
    document.getElementById("mf-save").onclick = () => {
      const assetId = document.getElementById("mf-asset").value;
      const issue = document.getElementById("mf-issue").value.trim();
      if (!assetId || !issue) { toast(MSG.REQUIRED, "warning"); return; }
      const asset = db.assets.find(a => a.id === assetId);
      const status = document.getElementById("mf-status").value;
      const payload = {
        assetId, assetName: asset?.name || assetId, issue,
        date: document.getElementById("mf-date").value,
        tech: document.getElementById("mf-tech").value,
        cost: Number(document.getElementById("mf-cost").value) || 0,
        parts: document.getElementById("mf-parts").value.trim(),
        status,
        nextDate: document.getElementById("mf-next").value,
        notes: document.getElementById("mf-notes").value.trim()
      };
      const id = isEdit ? mnt.id : nextId(db.maintenance, "MNT");
      if (isEdit) { Object.assign(mnt, payload); addLog(`Dayactirka ${id} ayaa la cusboonaysiiyay (${status}).`); }
      else { db.maintenance.unshift({ id, ...payload }); addLog(`Dayactir cusub ${id} (${assetId}) ayaa la diiwaangeliyay.`); }
      if (document.getElementById("mf-sync").checked && asset) {
        if (status === "Dhammaaday") asset.status = "Shaqaynaya";
        else if (status === "Sugaya" || status === "Socda") asset.status = "Dayactir ku jira";
        else if (status === "Aan la dayactiri karin") asset.status = "Hawlgab ah";
        asset.history = asset.history || [];
        asset.history.unshift({ date: todayISO(), action: `Dayactir (${id}): ${status} → Qalabka: ${asset.status}` });
      }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderMaintenance();
    };
  }

  /* =================================================================
     9. SOFTWARE & LICENSE MANAGEMENT
     ================================================================= */
  function renderSoftware() {
    const f = ui.software;
    const withStatus = db.software.map(s => ({ ...s, calcStatus: softwareStatus(s), daysLeft: daysBetween(s.expiryDate) }));
    const expiring = withStatus.filter(s => s.calcStatus === "Dhacaya 30 maalmood gudahood");
    const expired = withStatus.filter(s => s.calcStatus === "Dhacay");
    const filtered = withStatus.filter(s => {
      const txt = `${s.id} ${s.name} ${s.version} ${s.type} ${s.owner}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.status && s.calcStatus !== f.status) return false;
      return true;
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Software-yada & Rukhsadaha</h2>
          <p>Diiwaanka demo-ga ee software-yada iyo digniinaha tooska ah ee rukhsadaha dhacaya.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-sw">${ICONS.plus} Ku dar Software</button>
        </div>
      </div>

      ${expired.length ? `<div class="alert alert-danger">${ICONS.alert}<div><strong>Rukhsado Dhacay (${expired.length}):</strong> ${expired.map(s => esc(s.name)).join(", ")}</div></div>` : ""}
      ${expiring.length ? `<div class="alert alert-warning">${ICONS.alert}<div><strong>Dhacaya 30 Maalmood Gudahood (${expiring.length}):</strong> ${expiring.map(s => `${esc(s.name)} (${s.daysLeft} maalmood)`).join(", ")}</div></div>` : ""}

      <div class="kpi-grid compact">
        <div class="kpi-card" style="--accent-color:#10b981;--icon-color:#10b981;--icon-bg:rgba(16,185,129,0.14)"><div><div class="kpi-label">Firfircoon</div><div class="kpi-value">${withStatus.filter(s => s.calcStatus === "Firfircoon").length}</div></div><div class="kpi-icon">${ICONS.check}</div></div>
        <div class="kpi-card" style="--accent-color:#f59e0b;--icon-color:#f59e0b;--icon-bg:rgba(245,158,11,0.14)"><div><div class="kpi-label">Dhacaya ≤30 maalmood</div><div class="kpi-value">${expiring.length}</div></div><div class="kpi-icon">${ICONS.alert}</div></div>
        <div class="kpi-card" style="--accent-color:#ef4444;--icon-color:#ef4444;--icon-bg:rgba(239,68,68,0.14)"><div><div class="kpi-label">Dhacay</div><div class="kpi-value">${expired.length}</div></div><div class="kpi-icon">${ICONS.alert}</div></div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="sw-q" placeholder="Raadi software, nooc, masuul..." value="${esc(f.q)}">
          <select id="sw-status">
            <option value="">Dhammaan Xaaladaha</option>
            <option ${f.status === "Firfircoon" ? "selected" : ""}>Firfircoon</option>
            <option ${f.status === "Dhacaya 30 maalmood gudahood" ? "selected" : ""}>Dhacaya 30 maalmood gudahood</option>
            <option ${f.status === "Dhacay" ? "selected" : ""}>Dhacay</option>
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Magaca</th><th>Version</th><th>Nooca</th><th>Qalabka lagu rakibay</th><th>Rukhsado</th><th>Dhicitaanka</th><th>Qiimaha</th><th>Masuulka</th><th>Xaaladda</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(s => `
                <tr>
                  <td class="mono">${esc(s.id)}</td>
                  <td><strong>${esc(s.name)}</strong></td>
                  <td class="mono">${esc(s.version)}</td>
                  <td>${esc(s.type)}</td>
                  <td><small>${esc(s.installedOn)}</small></td>
                  <td class="text-center">${s.licenses}</td>
                  <td>${esc(s.expiryDate)}<div class="small-muted">${s.daysLeft < 0 ? `${Math.abs(s.daysLeft)} maalmood kahor` : `${s.daysLeft} maalmood hadhay`}</div></td>
                  <td>${money(s.cost)}</td>
                  <td>${esc(s.owner)}</td>
                  <td>${statusBadge(s.calcStatus)}</td>
                  <td><div class="actions-cell">
                    <button type="button" class="icon-btn sm" data-edit-sw="${esc(s.id)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn sm danger" data-del-sw="${esc(s.id)}">${ICONS.trash}</button>
                  </div></td>
                </tr>`).join("") : `<tr><td colspan="11" class="empty-state">Software lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-add-sw").onclick = () => openSoftwareModal(null);
    document.getElementById("sw-q").oninput = e => { f.q = e.target.value; renderSoftware(); restoreFocus("sw-q"); };
    document.getElementById("sw-status").onchange = e => { f.status = e.target.value; renderSoftware(); };
    main.querySelectorAll("[data-edit-sw]").forEach(b => b.onclick = () => openSoftwareModal(db.software.find(s => s.id === b.dataset.editSw)));
    main.querySelectorAll("[data-del-sw]").forEach(b => b.onclick = () => {
      const s = db.software.find(x => x.id === b.dataset.delSw);
      askConfirm(`Ma hubtaa inaad tirtirto software-ka "${s.name}"?`, () => {
        db.software = db.software.filter(x => x.id !== s.id);
        addLog(`Software-ka ${s.id} (${s.name}) ayaa la tirtiray.`);
        saveDB(); toast("Software-ka waa la tirtiray.", "success"); renderSoftware();
      });
    });
  }

  function openSoftwareModal(sw) {
    const isEdit = Boolean(sw);
    const owners = [...new Set([...db.employees.map(e => e.name), ...db.users.map(u => u.fullName)])];
    openModal(
      isEdit ? `Wax ka beddel Software: ${sw.id}` : "Diiwaangeli Software Cusub",
      `
      <div class="form-grid">
        <div class="form-group"><label>Magaca software-ka <span class="req">*</span></label><input type="text" id="swf-name" value="${esc(sw?.name || "")}"></div>
        <div class="form-group"><label>Version</label><input type="text" id="swf-ver" value="${esc(sw?.version || "1.0")}"></div>
        <div class="form-group"><label>Nooca software-ka</label><input type="text" id="swf-type" value="${esc(sw?.type || "Application")}"></div>
        <div class="form-group"><label>Tirada rukhsadaha</label><input type="number" id="swf-lic" min="1" value="${esc(sw?.licenses || 1)}"></div>
        <div class="form-group span-2"><label>Qalabka lagu rakibay</label><input type="text" id="swf-inst" value="${esc(sw?.installedOn || "")}"></div>
        <div class="form-group"><label>Taariikhda la iibsaday</label><input type="date" id="swf-buy" value="${esc(sw?.purchaseDate || todayISO())}"></div>
        <div class="form-group"><label>Taariikhda dhicitaanka <span class="req">*</span></label><input type="date" id="swf-exp" value="${esc(sw?.expiryDate || offsetDateISO(365))}"></div>
        <div class="form-group"><label>Qiimaha ($)</label><input type="number" id="swf-cost" min="0" step="0.01" value="${esc(sw?.cost ?? 0)}"></div>
        <div class="form-group"><label>Qofka masuulka ka ah</label><select id="swf-own">${owners.map(o => `<option ${sw?.owner === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="swf-save">${ICONS.check} Kaydi</button>`,
      "modal-lg"
    );
    document.getElementById("swf-save").onclick = () => {
      const name = document.getElementById("swf-name").value.trim();
      const expiryDate = document.getElementById("swf-exp").value;
      if (!name || !expiryDate) { toast(MSG.REQUIRED, "warning"); return; }
      const payload = {
        name, expiryDate,
        version: document.getElementById("swf-ver").value.trim(),
        type: document.getElementById("swf-type").value.trim(),
        licenses: Number(document.getElementById("swf-lic").value) || 1,
        installedOn: document.getElementById("swf-inst").value.trim(),
        purchaseDate: document.getElementById("swf-buy").value,
        cost: Number(document.getElementById("swf-cost").value) || 0,
        owner: document.getElementById("swf-own").value
      };
      if (isEdit) { Object.assign(sw, payload); addLog(`Software-ka ${sw.id} (${name}) ayaa la cusboonaysiiyay.`); }
      else { const id = nextId(db.software, "SW"); db.software.unshift({ id, ...payload }); addLog(`Software cusub ${id} (${name}) ayaa la diiwaangeliyay.`); }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderSoftware();
    };
  }

  /* =================================================================
     10. WAАXYAHA IYO GOOBTAHA
     ================================================================= */
  function renderDepartments() {
    const f = ui.departments;
    const filtered = db.departments.filter(d => `${d.id} ${d.name} ${d.head} ${d.location}`.toLowerCase().includes(f.q.toLowerCase()));
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maamulka Waaxaha & Goobaha</h2>
          <p>Tirada shaqaalaha iyo qalabka waax kasta si toos ah ayaa looga xisaabiyaa xogta nidaamka.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-dep">${ICONS.plus} Ku dar Waax Cusub</button>
        </div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="dep-q" placeholder="Raadi waax, madax, goob..." value="${esc(f.q)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Department ID</th><th>Magaca Waaxda</th><th>Madaxa Waaxda</th><th>Goobta</th><th>Shaqaalaha / Users</th><th>Qalabka</th><th>Xaaladda</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(d => {
                const staffCnt = new Set([
                  ...db.users.filter(u => u.department === d.name).map(u => u.fullName),
                  ...db.employees.filter(e => e.department === d.name).map(e => e.name)
                ]).size;
                const assetCnt = db.assets.filter(a => a.department === d.name).length;
                return `
                <tr>
                  <td class="mono"><strong>${esc(d.id)}</strong></td>
                  <td><strong>${esc(d.name)}</strong></td>
                  <td>${esc(d.head)}</td>
                  <td>${esc(d.location)}</td>
                  <td>${badge(`${staffCnt} qof`, "blue", true)}</td>
                  <td>${badge(`${assetCnt} qalab`, "info", true)}</td>
                  <td>${statusBadge(d.status)}</td>
                  <td><div class="actions-cell">
                    <button type="button" class="icon-btn sm" data-edit-dep="${esc(d.id)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn sm danger" data-del-dep="${esc(d.id)}">${ICONS.trash}</button>
                  </div></td>
                </tr>`;
              }).join("") : `<tr><td colspan="8" class="empty-state">Waax lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById("btn-add-dep").onclick = () => openDeptModal(null);
    document.getElementById("dep-q").oninput = e => { f.q = e.target.value; renderDepartments(); restoreFocus("dep-q"); };
    main.querySelectorAll("[data-edit-dep]").forEach(b => b.onclick = () => openDeptModal(db.departments.find(d => d.id === b.dataset.editDep)));
    main.querySelectorAll("[data-del-dep]").forEach(b => b.onclick = () => {
      const d = db.departments.find(x => x.id === b.dataset.delDep);
      askConfirm(`Ma hubtaa inaad tirtirto waaxda "${d.name}"?`, () => {
        db.departments = db.departments.filter(x => x.id !== d.id);
        addLog(`Waaxda ${d.id} (${d.name}) ayaa la tirtiray.`);
        saveDB(); toast("Waaxda waa la tirtiray.", "success"); renderDepartments();
      });
    });
  }

  function openDeptModal(dep) {
    const isEdit = Boolean(dep);
    openModal(
      isEdit ? `Wax ka beddel Waax: ${dep.id}` : "Diiwaangeli Waax Cusub",
      `
      <div class="form-group"><label>Magaca waaxda <span class="req">*</span></label><input type="text" id="df-name" value="${esc(dep?.name || "")}"></div>
      <div class="form-group"><label>Madaxa waaxda</label><input type="text" id="df-head" value="${esc(dep?.head || "")}"></div>
      <div class="form-group"><label>Goobta</label><input type="text" id="df-loc" value="${esc(dep?.location || "")}"></div>
      <div class="form-group"><label>Xaaladda</label><select id="df-status"><option ${dep?.status === "Firfircoon" ? "selected" : ""}>Firfircoon</option><option ${dep?.status === "Xiran" ? "selected" : ""}>Xiran</option></select></div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="df-save">${ICONS.check} Kaydi</button>`,
      "modal-sm"
    );
    document.getElementById("df-save").onclick = () => {
      const name = document.getElementById("df-name").value.trim();
      if (!name) { toast(MSG.REQUIRED, "warning"); return; }
      const payload = {
        name,
        head: document.getElementById("df-head").value.trim(),
        location: document.getElementById("df-loc").value.trim(),
        status: document.getElementById("df-status").value
      };
      if (isEdit) {
        const oldName = dep.name;
        Object.assign(dep, payload);
        if (oldName !== name) {
          db.assets.forEach(a => { if (a.department === oldName) a.department = name; });
          db.users.forEach(u => { if (u.department === oldName) u.department = name; });
          db.employees.forEach(e => { if (e.department === oldName) e.department = name; });
          db.tickets.forEach(t => { if (t.department === oldName) t.department = name; });
        }
        addLog(`Waaxda ${dep.id} (${name}) ayaa la cusboonaysiiyay.`);
      } else {
        const id = nextId(db.departments, "DEP");
        db.departments.push({ id, ...payload });
        addLog(`Waax cusub ${id} (${name}) ayaa la diiwaangeliyay.`);
      }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderDepartments();
    };
  }

  /* =================================================================
     11. IT FINANCE – MAAMULKA KHARASHAADKA IT-GA
     ================================================================= */
  function renderFinance() {
    const f = ui.finance;
    const now = new Date();
    const curMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const curYearPrefix = String(now.getFullYear());
    const monthTotal = db.expenses.filter(e => e.date.startsWith(curMonthPrefix)).reduce((s, e) => s + Number(e.amount || 0), 0);
    const yearTotal = db.expenses.filter(e => e.date.startsWith(curYearPrefix)).reduce((s, e) => s + Number(e.amount || 0), 0);
    const remaining = Number(db.budget || 0) - yearTotal;
    const pctUsed = db.budget > 0 ? Math.min(100, Math.round((yearTotal / db.budget) * 100)) : 0;

    const filtered = db.expenses.filter(e => {
      const txt = `${e.id} ${e.name} ${e.category} ${e.recordedBy} ${e.notes}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.category && e.category !== f.category) return false;
      if (f.from && e.date < f.from) return false;
      if (f.to && e.date > f.to) return false;
      return true;
    });

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Maaliyadda & Kharashaadka IT-ga</h2>
          <p>La soco miisaaniyadda, kharashaadka billaha/sannadlaha ah iyo qaybaha lacagta ugu badan lagu bixiyay.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-edit-budget">${ICONS.edit} Beddel Miisaaniyadda</button>
          <button type="button" class="btn btn-primary" id="btn-add-exp">${ICONS.plus} Ku dar Kharash</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card" style="--accent-color:#22d3ee"><div><div class="kpi-label">Miisaaniyadda IT-ga</div><div class="kpi-value">${money(db.budget)}</div><div class="kpi-sub">${pctUsed}% la isticmaalay</div></div><div class="kpi-icon">${ICONS.finance}</div></div>
        <div class="kpi-card" style="--accent-color:#3b82f6"><div><div class="kpi-label">Kharashka Bishan</div><div class="kpi-value">${money(monthTotal)}</div><div class="kpi-sub">${curMonthPrefix}</div></div><div class="kpi-icon">${ICONS.reports}</div></div>
        <div class="kpi-card" style="--accent-color:#f59e0b;--icon-color:#f59e0b;--icon-bg:rgba(245,158,11,0.14)"><div><div class="kpi-label">Kharashka Sannadkan</div><div class="kpi-value">${money(yearTotal)}</div><div class="kpi-sub">${curYearPrefix}</div></div><div class="kpi-icon">${ICONS.finance}</div></div>
        <div class="kpi-card" style="--accent-color:${remaining >= 0 ? "#10b981" : "#ef4444"};--icon-color:${remaining >= 0 ? "#10b981" : "#ef4444"};--icon-bg:${remaining >= 0 ? "rgba(16,185,129,0.14)" : "rgba(239,68,68,0.14)"}"><div><div class="kpi-label">Hadhaaga Miisaaniyadda</div><div class="kpi-value">${money(remaining)}</div><div class="progress-bar mt-1"><span style="width:${pctUsed}%"></span></div></div><div class="kpi-icon">${ICONS.check}</div></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h3>${ICONS.finance} Kharashaadka Billaha ah</h3></div>
          <div class="card-body"><canvas id="fin-month-chart" style="width:100%;height:230px;"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><h3>${ICONS.reports} Qaybaha Kharashka Ugu Badan</h3></div>
          <div class="card-body"><div class="chart-wrap"><canvas id="fin-cat-chart"></canvas><div id="fin-cat-legend" class="chart-legend"></div></div></div>
        </div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="exp-q" placeholder="Raadi ID, magaca kharashka..." value="${esc(f.q)}">
          <select id="exp-cat"><option value="">Dhammaan Qaybaha</option>${EXPENSE_CATEGORIES.map(c => `<option ${f.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
          <input type="date" id="exp-from" value="${esc(f.from)}">
          <input type="date" id="exp-to" value="${esc(f.to)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Expense ID</th><th>Magaca Kharashka</th><th>Qaybta</th><th>Lacagta</th><th>Taariikhda</th><th>Qofka Diiwaangeliyay</th><th>Faahfaahin</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(e => `
                <tr>
                  <td class="mono">${esc(e.id)}</td>
                  <td><strong>${esc(e.name)}</strong></td>
                  <td>${badge(e.category, "blue", true)}</td>
                  <td><strong>${money(e.amount)}</strong></td>
                  <td>${esc(e.date)}</td>
                  <td>${esc(e.recordedBy)}</td>
                  <td><small>${esc(e.notes || "—")}</small></td>
                  <td><div class="actions-cell">
                    <button type="button" class="icon-btn sm" data-edit-exp="${esc(e.id)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn sm danger" data-del-exp="${esc(e.id)}">${ICONS.trash}</button>
                  </div></td>
                </tr>`).join("") : `<tr><td colspan="8" class="empty-state">Kharash lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-add-exp").onclick = () => openExpenseModal(null);
    document.getElementById("btn-edit-budget").onclick = () => {
      openModal("Beddel Miisaaniyadda IT-ga",
        `<div class="form-group"><label>Miisaaniyadda Sannadlaha ah ($) <span class="req">*</span></label><input type="number" id="bdg-val" min="0" step="100" value="${db.budget}"></div>`,
        `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button><button type="button" class="btn btn-primary" id="bdg-save">${ICONS.check} Kaydi</button>`,
        "modal-sm");
      document.getElementById("bdg-save").onclick = () => {
        const v = Number(document.getElementById("bdg-val").value);
        if (isNaN(v) || v < 0) { toast(MSG.INVALID, "danger"); return; }
        db.budget = v;
        addLog(`Miisaaniyadda IT-ga waxaa laga dhigay ${money(v)}.`);
        saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderFinance();
      };
    };
    document.getElementById("exp-q").oninput = e => { f.q = e.target.value; renderFinance(); restoreFocus("exp-q"); };
    document.getElementById("exp-cat").onchange = e => { f.category = e.target.value; renderFinance(); };
    document.getElementById("exp-from").onchange = e => { f.from = e.target.value; renderFinance(); };
    document.getElementById("exp-to").onchange = e => { f.to = e.target.value; renderFinance(); };
    main.querySelectorAll("[data-edit-exp]").forEach(b => b.onclick = () => openExpenseModal(db.expenses.find(e => e.id === b.dataset.editExp)));
    main.querySelectorAll("[data-del-exp]").forEach(b => b.onclick = () => {
      const e = db.expenses.find(x => x.id === b.dataset.delExp);
      askConfirm(`Ma hubtaa inaad tirtirto kharashka "${e.name}"?`, () => {
        db.expenses = db.expenses.filter(x => x.id !== e.id);
        addLog(`Kharashka ${e.id} (${money(e.amount)}) ayaa la tirtiray.`);
        saveDB(); toast("Kharashka waa la tirtiray.", "success"); renderFinance();
      });
    });

    // Draw monthly chart
    const monthMap = {};
    for (const e of db.expenses) {
      const m = (e.date || "").slice(0, 7);
      if (m) monthMap[m] = (monthMap[m] || 0) + Number(e.amount || 0);
    }
    const monthItems = Object.keys(monthMap).sort().slice(-6).map(m => ({ label: m, value: Math.round(monthMap[m]), color: "#22d3ee", color2: "#2563eb" }));
    drawBarChart(document.getElementById("fin-month-chart"), monthItems, v => `$${v}`);

    const palette = ["#22d3ee", "#3b82f6", "#6366f1", "#10b981", "#f59e0b", "#ef4444"];
    const catItems = EXPENSE_CATEGORIES.map((c, idx) => ({
      label: c,
      value: Math.round(db.expenses.filter(e => e.category === c).reduce((s, e) => s + Number(e.amount || 0), 0)),
      color: palette[idx % palette.length]
    })).filter(i => i.value > 0);
    drawDonutChart(document.getElementById("fin-cat-chart"), document.getElementById("fin-cat-legend"), catItems);
  }

  function openExpenseModal(exp) {
    const isEdit = Boolean(exp);
    openModal(
      isEdit ? `Wax ka beddel Kharash: ${exp.id}` : "Diiwaangeli Kharash Cusub",
      `
      <div class="form-grid">
        <div class="form-group span-2"><label>Magaca kharashka <span class="req">*</span></label><input type="text" id="xf-name" value="${esc(exp?.name || "")}"></div>
        <div class="form-group"><label>Qaybta</label><select id="xf-cat">${EXPENSE_CATEGORIES.map(c => `<option ${exp?.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Lacagta ($) <span class="req">*</span></label><input type="number" id="xf-amt" min="0" step="0.01" value="${esc(exp?.amount ?? "")}"></div>
        <div class="form-group"><label>Taariikhda</label><input type="date" id="xf-date" value="${esc(exp?.date || todayISO())}"></div>
        <div class="form-group"><label>Qofka diiwaangeliyay</label><input type="text" id="xf-by" value="${esc(exp?.recordedBy || currentUser.fullName)}"></div>
        <div class="form-group span-2"><label>Faahfaahin</label><textarea id="xf-notes">${esc(exp?.notes || "")}</textarea></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="xf-save">${ICONS.check} Kaydi</button>`
    );
    document.getElementById("xf-save").onclick = () => {
      const name = document.getElementById("xf-name").value.trim();
      const amount = Number(document.getElementById("xf-amt").value);
      if (!name || isNaN(amount) || amount <= 0) { toast(MSG.REQUIRED, "warning"); return; }
      const payload = {
        name, amount,
        category: document.getElementById("xf-cat").value,
        date: document.getElementById("xf-date").value || todayISO(),
        recordedBy: document.getElementById("xf-by").value.trim() || currentUser.fullName,
        notes: document.getElementById("xf-notes").value.trim()
      };
      if (isEdit) { Object.assign(exp, payload); addLog(`Kharashka ${exp.id} ayaa la cusboonaysiiyay.`); }
      else { const id = nextId(db.expenses, "EXP"); db.expenses.unshift({ id, ...payload }); addLog(`Kharash cusub ${id} (${money(amount)}) ayaa la diiwaangeliyay.`); }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderFinance();
    };
  }

  /* =================================================================
     12. BACKUP RECORDS – DIIWAANKA KAYDINTA XOGTA
     ================================================================= */
  function renderBackups() {
    const f = ui.backups;
    const filtered = db.backups.filter(b => {
      const txt = `${b.id} ${b.name} ${b.system} ${b.type} ${b.owner}`.toLowerCase();
      if (f.q && !txt.includes(f.q.toLowerCase())) return false;
      if (f.status && b.status !== f.status) return false;
      return true;
    });
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Diiwaanka Kaydinta Xogta (Backups)</h2>
          <p>Diiwaangeli oo raadi hawlaha kaydinta xogta ee server-yada iyo nidaamyada.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-primary" id="btn-add-bkp">${ICONS.plus} Ku dar Diiwaan Backup</button>
        </div>
      </div>

      <div class="alert alert-info">
        ${ICONS.info}
        <div><strong>Diiwaan Demo ah:</strong> Qaybtani waxay diiwaangelisaa macluumaad tijaabo ah oo keliya. Ma samaynayso kaydin dhab ah oo server ama database dibadeed ah.</div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="bkp-q" placeholder="Raadi Backup ID, magac, server..." value="${esc(f.q)}">
          <select id="bkp-status"><option value="">Dhammaan Xaaladaha</option>${BACKUP_STATUSES.map(s => `<option ${f.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Backup ID</th><th>Magaca Kaydinta</th><th>Server / System</th><th>Nooca</th><th>Taariikhda</th><th>Masuulka</th><th>Xaaladda</th><th>Faahfaahin</th><th>Ficillo</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(b => `
                <tr>
                  <td class="mono">${esc(b.id)}</td>
                  <td><strong>${esc(b.name)}</strong></td>
                  <td class="mono">${esc(b.system)}</td>
                  <td>${esc(b.type)}</td>
                  <td>${esc(b.date)}</td>
                  <td>${esc(b.owner)}</td>
                  <td>${statusBadge(b.status)}</td>
                  <td><small>${esc(b.notes)}</small></td>
                  <td><div class="actions-cell">
                    <button type="button" class="icon-btn sm" data-edit-bkp="${esc(b.id)}">${ICONS.edit}</button>
                    <button type="button" class="icon-btn sm danger" data-del-bkp="${esc(b.id)}">${ICONS.trash}</button>
                  </div></td>
                </tr>`).join("") : `<tr><td colspan="9" class="empty-state">Diiwaan backup lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("btn-add-bkp").onclick = () => openBackupModal(null);
    document.getElementById("bkp-q").oninput = e => { f.q = e.target.value; renderBackups(); restoreFocus("bkp-q"); };
    document.getElementById("bkp-status").onchange = e => { f.status = e.target.value; renderBackups(); };
    main.querySelectorAll("[data-edit-bkp]").forEach(b => b.onclick = () => openBackupModal(db.backups.find(x => x.id === b.dataset.editBkp)));
    main.querySelectorAll("[data-del-bkp]").forEach(b => b.onclick = () => {
      const x = db.backups.find(i => i.id === b.dataset.delBkp);
      askConfirm(`Ma hubtaa inaad tirtirto diiwaanka backup ${x.id}?`, () => {
        db.backups = db.backups.filter(i => i.id !== x.id);
        saveDB(); toast("Diiwaanka waa la tirtiray.", "success"); renderBackups();
      });
    });
  }

  function openBackupModal(bkp) {
    const isEdit = Boolean(bkp);
    const systems = db.servers.map(s => s.name.split(" ")[0]);
    const owners = db.employees.map(e => e.name);
    openModal(
      isEdit ? `Wax ka beddel Backup: ${bkp.id}` : "Diiwaangeli Backup Cusub (Demo)",
      `
      <div class="form-grid">
        <div class="form-group span-2"><label>Magaca kaydinta <span class="req">*</span></label><input type="text" id="bf-name" value="${esc(bkp?.name || "")}"></div>
        <div class="form-group"><label>Server-ka / System-ka</label><input type="text" id="bf-sys" list="sys-list" value="${esc(bkp?.system || "")}"><datalist id="sys-list">${systems.map(s => `<option value="${esc(s)}">`).join("")}</datalist></div>
        <div class="form-group"><label>Nooca kaydinta</label><select id="bf-type">${BACKUP_TYPES.map(t => `<option ${bkp?.type === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
        <div class="form-group"><label>Taariikhda</label><input type="date" id="bf-date" value="${esc(bkp?.date || todayISO())}"></div>
        <div class="form-group"><label>Masuulka</label><select id="bf-own">${owners.map(o => `<option ${bkp?.owner === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div class="form-group span-2"><label>Xaaladda</label><select id="bf-status">${BACKUP_STATUSES.map(s => `<option ${bkp?.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
        <div class="form-group span-2"><label>Faahfaahin</label><textarea id="bf-notes">${esc(bkp?.notes || "")}</textarea></div>
      </div>`,
      `<button type="button" class="btn btn-secondary" onclick="window.__sapCloseModal()">Jooji</button>
       <button type="button" class="btn btn-primary" id="bf-save">${ICONS.check} Kaydi</button>`
    );
    document.getElementById("bf-save").onclick = () => {
      const name = document.getElementById("bf-name").value.trim();
      if (!name) { toast(MSG.REQUIRED, "warning"); return; }
      const payload = {
        name,
        system: document.getElementById("bf-sys").value.trim() || "SAP-DB-01",
        type: document.getElementById("bf-type").value,
        date: document.getElementById("bf-date").value || todayISO(),
        owner: document.getElementById("bf-own").value,
        status: document.getElementById("bf-status").value,
        notes: document.getElementById("bf-notes").value.trim()
      };
      if (isEdit) { Object.assign(bkp, payload); addLog(`Diiwaanka backup ${bkp.id} ayaa la cusboonaysiiyay.`); }
      else { const id = nextId(db.backups, "BKP"); db.backups.unshift({ id, ...payload }); addLog(`Diiwaan backup cusub ${id} ayaa la diiwaangeliyay.`); }
      saveDB(); closeModal(); toast(MSG.SAVED, "success"); renderBackups();
    };
  }

  /* =================================================================
     13. QR CODE – AQOONSIGA QALABKA & LOOKUP
     ================================================================= */
  function renderAssetIdView() {
    const selectedId = ui.assetLookup.id || (db.assets[0]?.id || "");
    const asset = db.assets.find(a => a.id.toUpperCase() === selectedId.toUpperCase());

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Aqoonsiga Qalabka & QR Code</h2>
          <p>Qalab kasta wuxuu leeyahay Asset ID gaar ah iyo QR Code dhab ah oo lagu abuuray Vanilla JavaScript (ISO/IEC 18004).</p>
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-body">
          <div class="flex flex-wrap gap-2 items-center">
            <input type="text" id="qr-lookup-input" class="form-control mono" style="max-width:260px;" placeholder="Geli Asset ID (tusaale AST-001)" value="${esc(selectedId)}">
            <select id="qr-lookup-select" class="form-control" style="max-width:300px;">
              ${db.assets.map(a => `<option value="${esc(a.id)}" ${asset && asset.id === a.id ? "selected" : ""}>${esc(a.id)} – ${esc(a.name)}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-primary" id="qr-search-btn">Raadi Qalabka</button>
          </div>
        </div>
      </div>

      ${asset ? `
      <div class="qr-showcase">
        <div class="qr-card-preview" id="qr-print-card">
          <div class="qr-head">SysAdmin Pro • Aqoonsi</div>
          <canvas id="qr-main-canvas"></canvas>
          <div class="qr-card-id">${esc(asset.id)}</div>
          <div class="qr-card-name">${esc(asset.name)}</div>
          <div class="qr-card-sub">${esc(asset.department)} • ${esc(asset.serial || "SN: N/A")}</div>
          <div class="flex gap-2 justify-between mt-3 no-print">
            <button type="button" class="btn btn-secondary btn-sm" id="qr-download-btn" style="flex:1;">${ICONS.download} Soo Deji PNG</button>
            <button type="button" class="btn btn-primary btn-sm" id="qr-print-btn" style="flex:1;">${ICONS.print} Daabac</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>${ICONS.assets} Macluumaadka Qalabka: ${esc(asset.id)}</h3>
            ${statusBadge(asset.status)}
          </div>
          <div class="card-body">
            <div class="detail-list">
              <div class="detail-box"><small>Magaca</small><strong>${esc(asset.name)}</strong></div>
              <div class="detail-box"><small>Nooca</small><strong>${esc(asset.type)}</strong></div>
              <div class="detail-box"><small>Brand / Model</small><strong>${esc(asset.brand)} ${esc(asset.model)}</strong></div>
              <div class="detail-box"><small>Serial Number</small><strong class="mono">${esc(asset.serial)}</strong></div>
              <div class="detail-box"><small>Waaxda</small><strong>${esc(asset.department)}</strong></div>
              <div class="detail-box"><small>Goobta</small><strong>${esc(asset.location)}</strong></div>
              <div class="detail-box"><small>Qofka Loo Xilsaaray</small><strong>${esc(asset.assignee || "Lama xilsaarin")}</strong></div>
              <div class="detail-box"><small>Qiimaha & Taariikhda</small><strong>${money(asset.price)} • ${esc(asset.purchaseDate)}</strong></div>
            </div>
            <p class="small-muted mt-3"><strong>Fiiro:</strong> QR Code-kani wuxuu hayaa qoraalka aqoonsiga qalabka (<code>SYSADMIN|${esc(asset.id)}|${esc(asset.serial || "NA")}</code>). Waa la iskaan karaa camera-da taleefanka, laakiin boggani ma laha kamarad QR scanner toos ah.</p>
          </div>
        </div>
      </div>` : `<div class="card empty-state">Asset ID "${esc(selectedId)}" lama helin. Fadlan hubi aqoonsiga aad gelisay.</div>`}
    `;

    const doLookup = val => { ui.assetLookup.id = val.trim().toUpperCase(); renderAssetIdView(); };
    document.getElementById("qr-search-btn").onclick = () => doLookup(document.getElementById("qr-lookup-input").value);
    document.getElementById("qr-lookup-select").onchange = e => doLookup(e.target.value);
    document.getElementById("qr-lookup-input").onkeydown = e => { if (e.key === "Enter") doLookup(e.target.value); };

    if (asset) {
      const qrCanvas = document.getElementById("qr-main-canvas");
      QR.drawToCanvas(qrCanvas, `SYSADMIN|${asset.id}|${asset.serial || "NA"}`, 6);
      document.getElementById("qr-download-btn").onclick = () => {
        const a = document.createElement("a");
        a.href = qrCanvas.toDataURL("image/png");
        a.download = `QR-${asset.id}.png`;
        a.click();
        toast(`QR Code-ka ${asset.id} waa la soo dejiyay.`, "success");
      };
      document.getElementById("qr-print-btn").onclick = () => window.print();
    }
  }

  /* =================================================================
     14. REPORTS – WARBIXINNAHA (10 NOOC + BILLE/SANNADLE + CSV + PRINT)
     ================================================================= */
  const REPORT_TYPES = [
    { id: "users", label: "Warbixinta isticmaalayaasha" },
    { id: "assets", label: "Warbixinta qalabka IT-ga" },
    { id: "servers", label: "Warbixinta server-yada" },
    { id: "networks", label: "Warbixinta shabakadaha" },
    { id: "tickets", label: "Warbixinta codsiyada IT Support" },
    { id: "maintenance", label: "Warbixinta dayactirka" },
    { id: "employees", label: "Warbixinta shaqaalaha" },
    { id: "software", label: "Warbixinta software-yada" },
    { id: "expenses", label: "Warbixinta kharashaadka" },
    { id: "logs", label: "Warbixinta hawlaha system-ka" }
  ];

  function getReportData(type) {
    switch (type) {
      case "users":
        return { headers: ["User ID", "Magaca", "Username", "Email", "Waaxda", "Xilka", "Xaaladda", "Taariikhda"], dateIdx: 7, rows: db.users.map(u => [u.id, u.fullName, u.username, u.email, u.department, u.role, u.status, u.createdAt]) };
      case "assets":
        return { headers: ["Asset ID", "Magaca", "Nooca", "Brand", "Serial", "Waaxda", "Qofka", "Qiimaha", "Xaaladda", "Taariikhda"], dateIdx: 9, rows: db.assets.map(a => [a.id, a.name, a.type, a.brand, a.serial, a.department, a.assignee || "—", a.price, a.status, a.purchaseDate]) };
      case "servers":
        return { headers: ["Server ID", "Magaca", "Nooca", "IP", "OS", "RAM", "Masuulka", "Xaaladda", "Taariikhda"], dateIdx: 8, rows: db.servers.map(s => [s.id, s.name, s.type, s.ip, s.os, s.ram, s.owner, s.status, s.registeredAt]) };
      case "networks":
        return { headers: ["Network ID", "Magaca", "Nooca", "IP", "Gateway", "Router", "Goobta", "Masuulka", "Xaaladda"], dateIdx: -1, rows: db.networks.map(n => [n.id, n.name, n.type, n.ip, n.gateway, n.router, n.location, n.owner, n.status]) };
      case "tickets":
        return { headers: ["Ticket ID", "Codsadaha", "Waaxda", "Dhibaatada", "Nooca", "Mudnaanta", "Farsamayaqaan", "Xaaladda", "Taariikhda"], dateIdx: 8, rows: db.tickets.map(t => [t.id, t.requester, t.department, t.title, t.type, t.priority, t.assignee || "—", t.status, t.date]) };
      case "maintenance":
        return { headers: ["ID", "Asset ID", "Qalabka", "Ciladda", "Farsamayaqaan", "Kharashka", "Xaaladda", "Taariikhda"], dateIdx: 7, rows: db.maintenance.map(m => [m.id, m.assetId, m.assetName, m.issue, m.tech, m.cost, m.status, m.date]) };
      case "employees":
        return { headers: ["ID", "Magaca", "Xilka", "Takhasuska", "Waaxda", "Imaanshaha", "Qiimeynta", "Xaaladda", "Taariikhda"], dateIdx: 8, rows: db.employees.map(e => [e.id, e.name, e.position, e.specialty, e.department, e.attendance, `${e.rating}/5`, e.status, e.startDate]) };
      case "software":
        return { headers: ["ID", "Magaca", "Version", "Nooca", "Rukhsado", "Qiimaha", "Dhicitaanka", "Xaaladda"], dateIdx: 6, rows: db.software.map(s => [s.id, s.name, s.version, s.type, s.licenses, s.cost, s.expiryDate, softwareStatus(s)]) };
      case "expenses":
        return { headers: ["Expense ID", "Magaca", "Qaybta", "Lacagta", "Diiwaangeliyaha", "Faahfaahin", "Taariikhda"], dateIdx: 6, rows: db.expenses.map(e => [e.id, e.name, e.category, e.amount, e.recordedBy, e.notes, e.date]) };
      case "logs":
      default:
        return { headers: ["Activity ID", "User", "Xilka", "Hawsha", "Taariikhda", "Saacadda"], dateIdx: 4, rows: db.logs.map(l => [l.id, l.user, l.role, l.action, l.date, l.time]) };
    }
  }

  function renderReports() {
    const f = ui.reports;
    const rep = getReportData(f.type);
    const now = new Date();
    const curMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const curYear = String(now.getFullYear());

    const rows = rep.rows.filter(r => {
      if (f.q && !r.join(" ").toLowerCase().includes(f.q.toLowerCase())) return false;
      if (rep.dateIdx >= 0) {
        const d = String(r[rep.dateIdx] || "");
        if (f.period === "monthly" && !d.startsWith(curMonth)) return false;
        if (f.period === "annual" && !d.startsWith(curYear)) return false;
        if (f.from && d < f.from) return false;
        if (f.to && d > f.to) return false;
      }
      return true;
    });

    const label = REPORT_TYPES.find(t => t.id === f.type)?.label || "Warbixin";
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header no-print">
        <div>
          <h2>Warbixinnada Dhammeystiran</h2>
          <p>Xulo nooca warbixinta, kala saar taariikhda, daabac ama soo saar fayl CSV ah.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-secondary" id="rep-print">${ICONS.print} Daabac</button>
          <button type="button" class="btn btn-primary" id="rep-csv">${ICONS.download} Soo saar CSV</button>
        </div>
      </div>

      <div class="print-only">
        <h2>SysAdmin Pro – ${esc(label)}</h2>
        <p>Taariikhda la soo saaray: ${todayISO()} ${nowTime()} • Tirada diiwaannada: ${rows.length}</p>
      </div>

      <div class="card">
        <div class="toolbar no-print">
          <select id="rep-type">${REPORT_TYPES.map(t => `<option value="${t.id}" ${f.type === t.id ? "selected" : ""}>${esc(t.label)}</option>`).join("")}</select>
          <select id="rep-period">
            <option value="all" ${f.period === "all" ? "selected" : ""}>Dhammaan Xilliyada</option>
            <option value="monthly" ${f.period === "monthly" ? "selected" : ""}>Warbixinta Billaha (${curMonth})</option>
            <option value="annual" ${f.period === "annual" ? "selected" : ""}>Warbixinta Sannadlaha (${curYear})</option>
          </select>
          <input type="date" id="rep-from" value="${esc(f.from)}" title="Laga bilaabo">
          <input type="date" id="rep-to" value="${esc(f.to)}" title="Ilaa">
          <input type="search" id="rep-q" placeholder="Raadi xogta warbixinta..." value="${esc(f.q)}">
        </div>
        <div class="card-header">
          <h3>${ICONS.reports} ${esc(label)}</h3>
          <span class="badge badge-info badge-plain">${rows.length} Diiwaan</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr>${rep.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${rows.length ? rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${rep.headers.length}" class="empty-state">Xog u dhiganta shuruudahan lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("rep-type").onchange = e => { f.type = e.target.value; renderReports(); };
    document.getElementById("rep-period").onchange = e => { f.period = e.target.value; renderReports(); };
    document.getElementById("rep-from").onchange = e => { f.from = e.target.value; renderReports(); };
    document.getElementById("rep-to").onchange = e => { f.to = e.target.value; renderReports(); };
    document.getElementById("rep-q").oninput = e => { f.q = e.target.value; renderReports(); restoreFocus("rep-q"); };
    document.getElementById("rep-print").onclick = () => window.print();
    document.getElementById("rep-csv").onclick = () => exportCSV(`sysadmin-pro-${f.type}-${todayISO()}.csv`, rep.headers, rows);
  }

  /* =================================================================
     15. ACTIVITY LOG – TAARIIKHDA HAWLAHA
     ================================================================= */
  function renderLogs() {
    const f = ui.logs;
    const filtered = db.logs.filter(l => {
      if (f.q && !`${l.id} ${l.user} ${l.role} ${l.action}`.toLowerCase().includes(f.q.toLowerCase())) return false;
      if (f.role && l.role !== f.role) return false;
      if (f.date && l.date !== f.date) return false;
      return true;
    });
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Taariikhda Hawlaha (Activity Log)</h2>
          <p>Diiwaanka dhammaan hawlaha muhiimka ah ee system-ka. Password-yada iyo xogta sirta ah laguma qoro halkan.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-export-logs">${ICONS.download} Soo saar CSV</button>
        </div>
      </div>

      <div class="card">
        <div class="toolbar">
          <input type="search" id="log-q" placeholder="Raadi hawl, user, ID..." value="${esc(f.q)}">
          <select id="log-role"><option value="">Dhammaan Xilalka</option>${ROLES.map(r => `<option ${f.role === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select>
          <input type="date" id="log-date" value="${esc(f.date)}">
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Activity ID</th><th>Magaca User-ka</th><th>Xilka</th><th>Hawsha La Qabtay</th><th>Taariikhda</th><th>Saacadda</th></tr></thead>
            <tbody>
              ${filtered.length ? filtered.map(l => `
                <tr>
                  <td class="mono">${esc(l.id)}</td>
                  <td><strong>${esc(l.user)}</strong></td>
                  <td>${badge(l.role, "blue", true)}</td>
                  <td>${esc(l.action)}</td>
                  <td>${esc(l.date)}</td>
                  <td class="mono">${esc(l.time)}</td>
                </tr>`).join("") : `<tr><td colspan="6" class="empty-state">Diiwaan lama helin.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById("log-q").oninput = e => { f.q = e.target.value; renderLogs(); restoreFocus("log-q"); };
    document.getElementById("log-role").onchange = e => { f.role = e.target.value; renderLogs(); };
    document.getElementById("log-date").onchange = e => { f.date = e.target.value; renderLogs(); };
    document.getElementById("btn-export-logs").onclick = () => exportCSV("activity-logs.csv", ["ID", "User", "Xilka", "Hawsha", "Taariikhda", "Saacadda"], filtered.map(l => [l.id, l.user, l.role, l.action, l.date, l.time]));
  }

  /* =================================================================
     16. NOTIFICATIONS – OGEYSIISYADA
     ================================================================= */
  function renderNotifications() {
    const f = ui.notifications;
    const filtered = db.notifications.filter(n => {
      if (f.filter === "unread") return !n.read;
      if (f.filter === "read") return n.read;
      return true;
    });
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Ogeysiisyada & Digniinaha</h2>
          <p>Digniinaha tickets-ka cusub, qalabka ciladaysan, server-yada, rukhsadaha dhacaya iyo accounts-ka xiran.</p>
        </div>
        <div class="section-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="ntf-read-all">${ICONS.check} Dhammaan u calaamadi la akhriyay</button>
        </div>
      </div>

      <div class="tab-bar">
        <button type="button" class="tab-btn${f.filter === "all" ? " active" : ""}" data-nf="all">Dhammaan (${db.notifications.length})</button>
        <button type="button" class="tab-btn${f.filter === "unread" ? " active" : ""}" data-nf="unread">Aan la akhrin (${unreadCount()})</button>
        <button type="button" class="tab-btn${f.filter === "read" ? " active" : ""}" data-nf="read">La akhriyay (${db.notifications.filter(n => n.read).length})</button>
      </div>

      <div class="card">
        <div class="feed-list">
          ${filtered.length ? filtered.map(n => `
            <div class="feed-item${n.read ? "" : " unread"}">
              <div class="feed-icon ${n.type === "danger" ? "danger" : n.type === "warning" ? "warn" : ""}">${ICONS.notifications}</div>
              <div class="feed-content">
                <strong>${esc(n.title)} ${n.read ? "" : badge("Cusub", "info", true)}</strong>
                <p>${esc(n.message)}</p>
                <div class="feed-meta">${esc(n.date)}</div>
              </div>
              <div class="actions-cell">
                ${n.link && canAccess(n.link) ? `<button type="button" class="btn btn-ghost btn-sm" data-ntf-go="${esc(n.link)}">Fur</button>` : ""}
                ${!n.read ? `<button type="button" class="btn btn-secondary btn-sm" data-ntf-read="${esc(n.id)}">La akhriyay</button>` : ""}
                <button type="button" class="icon-btn sm danger" data-ntf-del="${esc(n.id)}" title="Tirtir">${ICONS.trash}</button>
              </div>
            </div>`).join("") : `<div class="empty-state">${ICONS.notifications}<p>Ma jiraan ogeysiisyo la muujiyo.</p></div>`}
        </div>
      </div>
    `;
    main.querySelectorAll("[data-nf]").forEach(b => b.onclick = () => { f.filter = b.dataset.nf; renderNotifications(); });
    document.getElementById("ntf-read-all").onclick = () => {
      db.notifications.forEach(n => { n.read = true; });
      saveDB(); updateNotifBadges(); toast("Dhammaan ogeysiisyada waxaa loo calaamadeeyay la akhriyay.", "success"); renderNotifications();
    };
    main.querySelectorAll("[data-ntf-read]").forEach(b => b.onclick = () => {
      const n = db.notifications.find(x => x.id === b.dataset.ntfRead);
      if (n) n.read = true;
      saveDB(); updateNotifBadges(); renderNotifications();
    });
    main.querySelectorAll("[data-ntf-go]").forEach(b => b.onclick = () => navigate(b.dataset.ntfGo));
    main.querySelectorAll("[data-ntf-del]").forEach(b => b.onclick = () => {
      db.notifications = db.notifications.filter(x => x.id !== b.dataset.ntfDel);
      saveDB(); updateNotifBadges(); renderNotifications();
    });
  }

  /* =================================================================
     17. CHATBOT DEMO – KAALIYAHA DEMO-GA
     ================================================================= */
  function chatbotReply(qRaw) {
    const q = qRaw.toLowerCase();
    const st = computeStats();
    if (q.includes("user") || q.includes("isticmaale")) {
      return "Si aad user cusub u diiwaangeliso:\n1. Fur qaybta 'Maamulka Isticmaalayaasha' (Admin oo keliya).\n2. Guji badhanka 'Ku dar User Cusub'.\n3. Buuxi magaca, username-ka, email-ka, waaxda iyo xilka.\n4. Password-ka bilowga ah waa 4774 (ama 123 Other Users).\n5. Guji 'Kaydi'.";
    }
    if (q.includes("qalab") || q.includes("asset") || q.includes("kombiyuutar")) {
      return `Si aad qalab cusub ugu darto:\n1. Gal qaybta 'Qalabka IT-ga'.\n2. Guji 'Ku dar Qalab Cusub'.\n3. Hubi in Asset ID-gu gaar yahay.\n4. Dooro nooca, waaxda, qiimaha iyo xaaladda.\n\nHadda waxaa nidaamka ku diiwaangashan ${st.totalAssets} qalab IT ah (${st.totalComputers} kombiyuutar).`;
    }
    if (q.includes("ticket") || q.includes("codsi") || q.includes("support") || q.includes("cilad")) {
      return `Si aad ticket/codsi cusub u samayso:\n1. Tag qaybta 'IT Support'.\n2. Guji 'Codsi Cusub'.\n3. Geli cinwaanka, sharaxaadda, nooca dhibaatada iyo heerka mudnaanta.\n4. Kaydi si kooxda IT-gu u aragto.\n\nHadda waxaa jira ${st.openTickets} codsi oo aan weli la xallin (wadarta ${st.totalTickets}).`;
    }
    if (q.includes("warbixin") || q.includes("report") || q.includes("csv") || q.includes("daabac")) {
      return "Si aad warbixin u aragto:\n1. Fur qaybta 'Warbixinnada'.\n2. Ka dooro 10-ka nooc ee warbixinno.\n3. Xulo muddo (Bille ama Sannadle) ama taariikh gaar ah.\n4. Guji 'Daabac' ama 'Soo saar CSV'.";
    }
    if (q.includes("password") || q.includes("furaha") || q.includes("sirta")) {
      return "Si aad password-kaaga u beddesho:\n1. Fur qaybta 'Dejinta'.\n2. Qaybta 'Beddel Password-ka', geli password-kii hore iyo kan cusub.\n3. Guji 'Beddel Password-ka'.\nSystem Admin-kuna wuxuu ka dib u dejin karaa Maamulka Isticmaalayaasha.";
    }
    if (q.includes("dayactir") || q.includes("maintenance")) {
      return `Si aad dayactir u diiwaangeliso:\n1. Tag qaybta 'Dayactirka'.\n2. Guji 'Diiwaangeli Dayactir'.\n3. Dooro Asset ID-ga, qor ciladda, kharashka iyo farsamayaqaanka.\n4. Marka aad u beddesho 'Dhammaaday', xaaladda qalabku si toos ah ayay ugu noqonaysaa 'Shaqaynaya'.\n\nHadda ${st.maintAssets} qalab ayaa dayactir ku jira.`;
    }
    if (q.includes("server")) {
      return `Hadda waxaa diiwaangashan ${st.totalServers} server oo demo ah:\n• Shaqaynaya: ${st.runningServers}\n• Aan shaqaynayn: ${st.downServers}\nSi aad u maamusho, fur qaybta 'Server-yada'.`;
    }
    if (q.includes("qr")) {
      return "Tag qaybta 'Aqoonsiga Qalabka' si aad u aragto QR Code-ka gaarka ah ee qalab kasta, aad u raadiso Asset ID, aadna u daabacdo ama u soo dejiso PNG.";
    }
    if (q.includes("qayb") || q.includes("sharax") || q.includes("maxaa") || q.includes("salaam") || q.includes("asc")) {
      return "Salaam! Anigu waxaan ahay Kaaliyaha Demo-ga ee SysAdmin Pro (jawaabo horay loo diyaariyay, AI API dhab ah kuma xirna).\n\nWaxaan kaa caawin karaa:\n• Sharaxaadda qaybaha system-ka\n• Sida user cusub loo diiwaangeliyo\n• Sida qalab cusub loogu daro\n• Sida ticket loo sameeyo\n• Sida warbixin loo arko\n• Sida password loo beddelo\n• Sida dayactir loo diiwaangeliyo";
    }
    return "Waan ka xumahay, su'aashaas ma helin jawaab horay loo diyaariyay. Fadlan isku day ereyada: user, qalab, ticket, warbixin, password, dayactir, server, ama QR.";
  }

  function renderChatbot() {
    if (!chatHistory.length) {
      chatHistory.push({
        from: "bot",
        text: `Salaam ${currentUser.fullName}! Waxaan ahay Kaaliyaha Demo-ga ee SysAdmin Pro. Waxaan ku shaqeeyaa jawaabo horay loo diyaariyay oo ku salaysan ereyada su'aashaada.`,
        time: nowTime()
      });
    }
    const quickQuestions = [
      "Sharax qaybaha system-ka",
      "Sidee user cusub loo diiwaangeliyaa?",
      "Sidee qalab cusub loogu daraa?",
      "Sidee ticket loo sameeyaa?",
      "Sidee warbixin loo arkaa?",
      "Sidee password loo beddelaa?",
      "Sidee dayactir loo diiwaangeliyaa?",
      "Immisa server ayaa shaqaynaya?"
    ];
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Kaaliyaha Demo-ga</h2>
          <p>Caawiye Af-Soomaali ah oo ku salaysan jawaabo horay loo diyaariyay.</p>
        </div>
        <div class="section-actions">
          ${badge("Kaaliyaha Demo-ga (AI API kuma xirna)", "warning", true)}
        </div>
      </div>

      <div class="chat-layout">
        <div class="card chat-window">
          <div id="chat-messages" class="chat-messages">
            ${chatHistory.map(m => `<div class="chat-bubble ${m.from}">${esc(m.text)}<small>${esc(m.time)}</small></div>`).join("")}
          </div>
          <form id="chat-form" class="chat-input-bar">
            <input type="text" id="chat-input" placeholder="Ku qor su'aashaada halkan..." autocomplete="off">
            <button type="submit" class="btn btn-primary">${ICONS.send} Dir</button>
          </form>
        </div>

        <div class="card">
          <div class="card-header"><h3>Su'aalo Degdeg ah</h3></div>
          <div class="card-body">
            <div class="quick-q-list">
              ${quickQuestions.map(q => `<button type="button" class="quick-q-btn" data-qq="${esc(q)}">${esc(q)}</button>`).join("")}
            </div>
            <button type="button" class="btn btn-ghost btn-sm btn-block mt-3" id="chat-clear">Nadiifi Sheekada</button>
          </div>
        </div>
      </div>
    `;

    const msgBox = document.getElementById("chat-messages");
    msgBox.scrollTop = msgBox.scrollHeight;

    const sendQ = txt => {
      const q = txt.trim();
      if (!q) return;
      chatHistory.push({ from: "user", text: q, time: nowTime() });
      chatHistory.push({ from: "bot", text: chatbotReply(q), time: nowTime() });
      renderChatbot();
    };
    document.getElementById("chat-form").onsubmit = e => {
      e.preventDefault();
      sendQ(document.getElementById("chat-input").value);
    };
    main.querySelectorAll("[data-qq]").forEach(b => b.onclick = () => sendQ(b.dataset.qq));
    document.getElementById("chat-clear").onclick = () => { chatHistory = []; renderChatbot(); };
  }

  /* =================================================================
     18. SETTINGS – DEJINTA
     ================================================================= */
  function renderSettings() {
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Dejinta Nidaamka</h2>
          <p>Maamul muuqaalka shaashadda, password-kaaga, iyo oggolaanshaha qaybaha (Admin).</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h3>${ICONS.key} Beddel Password-kaaga</h3></div>
          <div class="card-body">
            <form id="change-pw-form">
              <div class="form-group">
                <label>Password-kii Hore <span class="req">*</span></label>
                <div class="pw-wrap"><input type="password" id="cp-old" required><button type="button" class="toggle-pw-btn" data-target="cp-old">${ICONS.eye}</button></div>
              </div>
              <div class="form-group">
                <label>Password-ka Cusub <span class="req">*</span></label>
                <div class="pw-wrap"><input type="password" id="cp-new" required><button type="button" class="toggle-pw-btn" data-target="cp-new">${ICONS.eye}</button></div>
              </div>
              <div class="form-group">
                <label>Xaqiiji Password-ka Cusub <span class="req">*</span></label>
                <div class="pw-wrap"><input type="password" id="cp-conf" required><button type="button" class="toggle-pw-btn" data-target="cp-conf">${ICONS.eye}</button></div>
              </div>
              <button type="submit" class="btn btn-primary">${ICONS.check} Beddel Password-ka</button>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>${ICONS.settings} Muuqaalka & Xogta</h3></div>
          <div class="card-body">
            <div class="detail-box mb-3">
              <small>Midabka Shaashadda (Theme)</small>
              <div class="flex items-center justify-between mt-1">
                <strong>${theme === "dark" ? "Dark Mode (Habeen)" : "Light Mode (Maalin)"}</strong>
                <button type="button" class="btn btn-secondary btn-sm" id="st-theme-btn">Beddel Mode-ka</button>
              </div>
            </div>
            <div class="detail-box mb-3">
              <small>User-ka Hadda Galay</small>
              <strong>${esc(currentUser.fullName)} (${esc(currentUser.username)})</strong>
              <div class="small-muted">${esc(currentUser.role)} • ${esc(currentUser.department)}</div>
            </div>
            ${isAdmin() ? `
            <div class="flex flex-wrap gap-2 mt-3">
              <button type="button" class="btn btn-secondary btn-sm" id="st-export-json">${ICONS.download} Soo Deji Backup JSON</button>
              <button type="button" class="btn btn-danger btn-sm" id="st-reset-demo">${ICONS.rotateCcw} Dib u Celi Xogta Demo-ga</button>
            </div>` : ""}
          </div>
        </div>
      </div>

      ${isAdmin() ? `
      <div class="card mb-3">
        <div class="card-header"><h3>${ICONS.shield} Oggolaanshaha Guud ee "Staff / Other Users"</h3></div>
        <div class="card-body">
          <p class="small-muted mb-2">Xulo qaybaha ay si caadi ah u gali karaan isticmaalayaasha Staff / Other Users (haddii aan oggolaansho gaar ah user-ka loo dejin).</p>
          <div class="perm-grid">
            ${NAV_ITEMS.filter(n => n.id !== "settings").map(n => `
              <label class="perm-item">
                <input type="checkbox" class="st-other-perm" value="${n.id}" ${db.otherUserPermissions.includes(n.id) ? "checked" : ""}>
                <span>${esc(n.label)}</span>
              </label>`).join("")}
          </div>
          <button type="button" class="btn btn-primary mt-3" id="st-save-perms">${ICONS.check} Kaydi Oggolaanshaha</button>
        </div>
      </div>` : ""}

      <div class="alert alert-warning">
        ${ICONS.alert}
        <div><strong>Digniinta Amniga (Demo Waxbarasho):</strong> Nidaamkani waa project waxbarasho oo isticmaala HTML5, CSS3, Vanilla JavaScript iyo <code>localStorage</code> oo keliya. Login-ka iyo oggolaanshaha browser-ku ma aha amni ku filan nidaam dhab ah.</div>
      </div>
    `;

    bindPasswordToggles(main);
    document.getElementById("st-theme-btn").onclick = toggleTheme;
    document.getElementById("change-pw-form").onsubmit = e => {
      e.preventDefault();
      const oldPw = document.getElementById("cp-old").value;
      const newPw = document.getElementById("cp-new").value;
      const conf = document.getElementById("cp-conf").value;
      if (!oldPw || !newPw || !conf) { toast(MSG.REQUIRED, "warning"); return; }
      if (oldPw !== currentUser.password) { toast("Password-kii hore waa khalad.", "danger"); return; }
      if (newPw.length < 3 || newPw !== conf) { toast(MSG.INVALID, "danger"); return; }
      const u = db.users.find(x => x.id === currentUser.id);
      if (u) { u.password = newPw; currentUser = u; }
      addLog(`User-ka (${currentUser.username}) ayaa beddelay password-kiisa.`);
      saveDB();
      e.target.reset();
      toast(MSG.SAVED, "success");
    };

    if (isAdmin()) {
      document.getElementById("st-save-perms").onclick = () => {
        db.otherUserPermissions = Array.from(document.querySelectorAll(".st-other-perm:checked")).map(c => c.value);
        addLog("Oggolaanshaha guud ee Staff / Other Users ayaa la cusboonaysiiyay.");
        saveDB();
        toast(MSG.SAVED, "success");
      };
      document.getElementById("st-export-json").onclick = () => {
        const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `sysadmin-pro-demo-${todayISO()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast("Xogta JSON waa la soo dejiyay.", "success");
      };
      document.getElementById("st-reset-demo").onclick = () => {
        askConfirm("Ma hubtaa inaad tirtirto isbeddelladii oo dhan, dibna ugu celiso xogtii tijaabada ee bilowga?", () => {
          db = buildSeedData();
          saveDB();
          currentUser = db.users[0];
          localStorage.setItem(SESSION_KEY, currentUser.id);
          toast("Xogta demo-ga dib ayaa loo celiyay.", "success");
          showApp();
        }, "Dib u Celi Xogta Demo-ga");
      };
    }
  }

  /* =================================================================
     UTILITY: RESTORE INPUT FOCUS AFTER LIVE FILTER RE-RENDER
     ================================================================= */
  function restoreFocus(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.focus();
    const len = el.value.length;
    try { el.setSelectionRange(len, len); } catch (_) { /* ignore */ }
  }

  /* =================================================================
     BOOTSTRAP & EVENT WIRING
     ================================================================= */
  function init() {
    db = loadDB();
    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(savedTheme);

    // Expose safe modal closer for inline footer buttons
    window.__sapCloseModal = closeModal;

    // Login form & demo chips
    document.getElementById("login-form").addEventListener("submit", handleLogin);
    bindPasswordToggles(document);
    document.querySelectorAll("[data-demo-user]").forEach(btn => {
      btn.onclick = () => {
        const u = btn.dataset.demoUser;
        document.getElementById("login-username").value = u;
        document.getElementById("login-password").value = u === "staff1" ? "123" : "4774";
      };
    });
    document.getElementById("login-theme-toggle").onclick = toggleTheme;
    document.getElementById("theme-toggle-btn").onclick = toggleTheme;

    // Logout buttons
    document.getElementById("sidebar-logout-btn").onclick = handleLogout;
    document.getElementById("topbar-logout-btn").onclick = handleLogout;

    // Topbar notif button
    document.getElementById("topbar-notif-btn").onclick = () => navigate("notifications");

    // Sidebar toggle (desktop collapse & mobile drawer)
    const shell = document.getElementById("app-shell");
    document.getElementById("sidebar-toggle-btn").onclick = () => {
      if (window.innerWidth <= 960) shell.classList.toggle("sidebar-open");
      else shell.classList.toggle("sidebar-collapsed");
    };
    document.getElementById("sidebar-close-btn").onclick = () => shell.classList.remove("sidebar-open");
    document.getElementById("sidebar-backdrop").onclick = () => shell.classList.remove("sidebar-open");

    // Modal & confirm close
    document.getElementById("modal-close-btn").onclick = closeModal;
    document.getElementById("modal-overlay").onclick = e => { if (e.target.id === "modal-overlay") closeModal(); };
    document.getElementById("confirm-close-btn").onclick = closeConfirm;
    document.getElementById("confirm-cancel-btn").onclick = closeConfirm;
    document.getElementById("confirm-ok-btn").onclick = () => {
      const cb = confirmCallback;
      closeConfirm();
      if (typeof cb === "function") cb();
    };
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { closeModal(); closeConfirm(); }
    });

    setupGlobalSearch();

    // Resize redraw charts nicely
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (currentUser && (currentView === "dashboard" || currentView === "finance")) {
          renderCurrentView();
        }
      }, 180);
    });

    // Restore session if active user exists
    const sessId = localStorage.getItem(SESSION_KEY);
    const savedUser = sessId ? db.users.find(u => u.id === sessId && u.status === "Firfircoon") : null;
    if (savedUser) {
      currentUser = savedUser;
      showApp();
    } else {
      showLogin();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
