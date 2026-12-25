const STATUSES = ["Backlog", "To Do", "In Progress", "In Review", "Done"];
const SORT_OPTIONS = [
  { value: "default", key: "NEW", label: "Latest" },
  { value: "due", key: "DUE", label: "Due date" },
  { value: "priority", key: "PRI", label: "Priority" },
];
const PRIORITY_OPTIONS = [
  { value: "High", key: "P1", label: "High" },
  { value: "Medium", key: "P2", label: "Medium" },
  { value: "Low", key: "P3", label: "Low" },
];
const EDIT_PRIORITY_OPTIONS = [{ value: "", key: "—", label: "None" }, ...PRIORITY_OPTIONS];

const els = {
  topbar: document.querySelector(".topbar"),
  boardGlideWrap: document.querySelector("#page-board .glide-tabs-wrap"),
  bootLoader: document.getElementById("boot-loader"),
  loginView: document.getElementById("login-view"),
  authError: document.getElementById("auth-error"),
  shellView: document.getElementById("shell-view"),
  ptrIndicator: document.getElementById("ptr-indicator"),
  ptrSvg: document.getElementById("ptr-svg"),
  ptrText: document.getElementById("ptr-text"),
  projectPickerBtn: document.getElementById("project-picker-btn"),
  projTriggerKey: document.getElementById("proj-trigger-key"),
  projTriggerName: document.getElementById("proj-trigger-name"),
  globalRefreshBtn: document.getElementById("global-refresh-btn"),
  refreshIcon: document.getElementById("refresh-icon"),
  pages: {
    home: document.getElementById("page-home"),
    dashboard: document.getElementById("page-dashboard"),
    board: document.getElementById("page-board"),
    stories: document.getElementById("page-stories"),
    profile: document.getElementById("page-profile"),
  },
  dashContent: document.getElementById("dashboard-content"),
  heroCard: document.getElementById("hero-card"),
  heroEyebrowLabel: document.getElementById("hero-eyebrow-label"),
  heroScopeDots: document.getElementById("hero-scope-dots"),
  heroSticker: document.getElementById("hero-sticker"),
  heroLiveSync: document.getElementById("hero-live-sync"),
  heroReviewNum: document.getElementById("hero-review-num"),
  heroUnit: document.getElementById("hero-unit"),
  heroProgressFill: document.getElementById("hero-progress-fill"),
  heroDoneRatio: document.getElementById("hero-done-ratio"),
  heroAiWaitingPill: document.getElementById("hero-ai-waiting-pill"),
  heroOverduePill: document.getElementById("hero-overdue-pill"),
  kpiGrid: document.getElementById("kpi-grid"),
  kpiReview: document.getElementById("kpi-review"),
  kpiProgress: document.getElementById("kpi-progress"),
  kpiOverdue: document.getElementById("kpi-overdue"),
  kpiDone: document.getElementById("kpi-done"),
  focusScopeToggle: document.getElementById("focus-scope-toggle"),
  focusScopeGlide: document.getElementById("focus-scope-glide"),
  scopeCntMine: document.getElementById("scope-cnt-mine"),
  scopeCntAll: document.getElementById("scope-cnt-all"),
  focusReviewHeading: document.getElementById("focus-review-heading"),
  jumpInReview: document.getElementById("jump-in-review"),
  homeReviewList: document.getElementById("home-review-list"),
  homeOverdueWrap: document.getElementById("home-overdue-wrap"),
  jumpOverdue: document.getElementById("jump-overdue"),
  homeOverdueList: document.getElementById("home-overdue-list"),
  boardColsNav: document.getElementById("board-columns-nav"),
  boardGlide: document.getElementById("board-glide"),
  boardList: document.getElementById("board-list"),
  searchInput: document.getElementById("search-input"),
  filterChips: document.getElementById("filter-chips"),
  feedMeta: document.getElementById("feed-meta"),
  mineOnlyToggle: document.getElementById("mine-only-toggle"),
  sortPickerBtn: document.getElementById("sort-picker-btn"),
  sortPickerLabel: document.getElementById("sort-picker-label"),
  storiesList: document.getElementById("stories-list"),
  profileAvatar: document.getElementById("profile-avatar"),
  profileName: document.getElementById("profile-name"),
  profileEmail: document.getElementById("profile-email"),
  statReported: document.getElementById("stat-reported"),
  statAssigned: document.getElementById("stat-assigned"),
  statReviewMe: document.getElementById("stat-review-me"),
  themePicker: document.getElementById("theme-picker"),
  projectProfilesList: document.getElementById("project-profiles-list"),
  forceSyncBtn: document.getElementById("force-sync-btn"),
  logoutBtn: document.getElementById("logout-btn"),
  fabCreate: document.getElementById("fab-create"),
  bottomNav: document.getElementById("bottom-nav"),
  navGlide: document.getElementById("nav-glide"),
  navItems: document.querySelectorAll(".nav-item"),
  detailView: document.getElementById("detail-view"),
  drawerDragZone: document.getElementById("drawer-drag-zone"),
  backBtn: document.getElementById("back-btn"),
  detailKey: document.getElementById("detail-key"),
  detailAiBadge: document.getElementById("detail-ai-badge"),
  detailRefreshBtn: document.getElementById("detail-refresh-btn"),
  detailSubtabs: document.getElementById("detail-subtabs"),
  detailGlide: document.getElementById("detail-glide"),
  tabCommentCnt: document.getElementById("tab-comment-cnt"),
  tabHistoryCnt: document.getElementById("tab-history-cnt"),
  detailScroll: document.getElementById("detail-scroll"),
  detailContent: document.getElementById("detail-content"),
  composerDock: document.getElementById("composer-dock"),
  quickReplies: document.getElementById("quick-replies"),
  commentForm: document.getElementById("comment-form"),
  commentInput: document.getElementById("comment-input"),
  commentSubmit: document.getElementById("comment-submit"),
  createModal: document.getElementById("create-modal"),
  createSheet: document.getElementById("create-sheet"),
  createDragZone: document.getElementById("create-drag-zone"),
  closeCreateBtn: document.getElementById("close-create-btn"),
  createForm: document.getElementById("create-form"),
  createTypeSeg: document.getElementById("create-type-seg"),
  createProjectBtn: document.getElementById("create-project-btn"),
  createProjectLabel: document.getElementById("create-project-label"),
  createPriorityBtn: document.getElementById("create-priority-btn"),
  createPriorityLabel: document.getElementById("create-priority-label"),
  createTitle: document.getElementById("create-title"),
  createModule: document.getElementById("create-module"),
  createDue: document.getElementById("create-due"),
  createDesc: document.getElementById("create-desc"),
  createSubmit: document.getElementById("create-submit"),
  pickerModal: document.getElementById("picker-modal"),
  pickerSheet: document.getElementById("picker-sheet"),
  pickerDragZone: document.getElementById("picker-drag-zone"),
  pickerTitle: document.getElementById("picker-title"),
  closePickerBtn: document.getElementById("close-picker-btn"),
  pickerSearchWrap: document.getElementById("picker-search-wrap"),
  pickerSearch: document.getElementById("picker-search"),
  pickerList: document.getElementById("picker-list"),
  triageModal: document.getElementById("triage-modal"),
  triageSheet: document.getElementById("triage-sheet"),
  triageDragZone: document.getElementById("triage-drag-zone"),
  closeTriageBtn: document.getElementById("close-triage-btn"),
  triageKey: document.getElementById("triage-key"),
  triageAiBadge: document.getElementById("triage-ai-badge"),
  triageTitle: document.getElementById("triage-title"),
  triageStatusList: document.getElementById("triage-status-list"),
  triagePriorityList: document.getElementById("triage-priority-list"),
  triageReplyBtn: document.getElementById("triage-reply-btn"),
  triageOpenBtn: document.getElementById("triage-open-btn"),
  projProfileModal: document.getElementById("proj-profile-modal"),
  projProfileSheet: document.getElementById("proj-profile-sheet"),
  projProfileDragZone: document.getElementById("proj-profile-drag-zone"),
  closeProjProfileBtn: document.getElementById("close-proj-profile-btn"),
  projProfKey: document.getElementById("proj-prof-key"),
  projProfName: document.getElementById("proj-prof-name"),
  projProfPreview: document.getElementById("proj-prof-preview"),
  projProfColorLabel: document.getElementById("proj-prof-color-label"),
  projProfColors: document.getElementById("proj-prof-colors"),
  projProfLogoLabel: document.getElementById("proj-prof-logo-label"),
  projProfLogos: document.getElementById("proj-prof-logos"),
  projLogoFile: document.getElementById("proj-logo-file"),
  projProfResetBtn: document.getElementById("proj-prof-reset-btn"),
  projProfDoneBtn: document.getElementById("proj-prof-done-btn"),
  toast: document.getElementById("toast"),
};

const PRIORITY_BADGES = { High: "P1", Medium: "P2", Low: "P3" };
const CACHE_TTL_STORIES = 20_000;
const CACHE_TTL_META = 120_000;
const REFRESH_COOLDOWN_MS = 1500;
const PROJECT_PROFILES_KEY = "s0_project_profiles";

const PROJECT_COLORS = [
  { id: "", label: "Auto", hex: "" },
  { id: "coral", label: "Coral", hex: "#ff5a36" },
  { id: "blue", label: "Cobalt", hex: "#3b82f6" },
  { id: "emerald", label: "Emerald", hex: "#10b981" },
  { id: "amber", label: "Amber", hex: "#f59e0b" },
  { id: "violet", label: "Violet", hex: "#8b5cf6" },
  { id: "teal", label: "Teal", hex: "#14b8a6" },
  { id: "rose", label: "Rose", hex: "#f43f5e" },
  { id: "indigo", label: "Indigo", hex: "#6366f1" },
  { id: "cyan", label: "Cyan", hex: "#06b6d4" },
  { id: "lime", label: "Lime", hex: "#84cc16" },
];

const PROJECT_LOGOS = [
  { id: "key", label: "Key code" },
  {
    id: "pill",
    label: "Pharma",
    svg: '<g transform="rotate(42 12 12)"><rect x="7.5" y="3.5" width="9" height="17" rx="4.5"/><line x1="7.5" y1="12" x2="16.5" y2="12"/><path d="M7.5 12h9v2.5a4.5 4.5 0 0 1-9 0z" fill="currentColor" opacity="0.24" stroke="none"/></g>',
  },
  {
    id: "flask",
    label: "Lab",
    svg: '<path d="M9 3h6"/><path d="M10 3v5.4L5.2 17.5A2 2 0 0 0 7 20.5h10a2 2 0 0 0 1.8-3L14 8.4V3"/><path d="M7.2 15.5h9.6"/>',
  },
  {
    id: "factory",
    label: "Plant",
    svg: '<path d="M3 20h18"/><path d="M4 20V10l5 3V10l5 3V8l6 3v9"/><rect x="7" y="16" width="2" height="2" fill="currentColor" stroke="none"/><rect x="11" y="16" width="2" height="2" fill="currentColor" stroke="none"/><rect x="15" y="16" width="2" height="2" fill="currentColor" stroke="none"/>',
  },
  {
    id: "box",
    label: "Warehouse",
    svg: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/>',
  },
  {
    id: "layers",
    label: "ERP",
    svg: '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  },
  {
    id: "shield",
    label: "QA",
    svg: '<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  },
  {
    id: "bolt",
    label: "API",
    svg: '<polygon points="13 2 4.5 13 11 13 10 22 19.5 10.5 13 10.5" fill="currentColor" opacity="0.22"/><polygon points="13 2 4.5 13 11 13 10 22 19.5 10.5 13 10.5"/>',
  },
  {
    id: "micro",
    label: "Bio",
    svg: '<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/>',
  },
  {
    id: "doc",
    label: "Docs",
    svg: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><line x1="10" y1="13" x2="16" y2="13"/><line x1="10" y1="17" x2="14" y2="17"/>',
  },
  {
    id: "truck",
    label: "Dispatch",
    svg: '<rect x="2" y="7" width="12" height="9" rx="1.5"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  },
  {
    id: "gear",
    label: "Config",
    svg: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  },
  {
    id: "rocket",
    label: "Launch",
    svg: '<path d="M5 13c-1.5 1.5-2 4.5-2 4.5s3-.5 4.5-2l2 2c2.5-1 5-3.5 6.5-6.5l3-6.5-6.5 3c-3 1.5-5.5 4-6.5 6.5z"/><circle cx="14.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/>',
  },
  {
    id: "globe",
    label: "Portal",
    svg: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="3.5" y1="9" x2="20.5" y2="9"/><line x1="3.5" y1="15" x2="20.5" y2="15"/>',
  },
  {
    id: "briefcase",
    label: "Ops",
    svg: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/><path d="M3 12.5h18"/>',
  },
  {
    id: "leaf",
    label: "Leaf",
    svg: '<path d="M19 5c-7 0-13 4-13 11 0 1.5.5 2.5 1.2 3.2C8.5 20 10 20 11.5 20c7 0 8.5-7 7.5-15z"/><path d="M7 19c2-4 5.5-7 10-9"/>',
  },
];

function loadStoredProjectProfiles() {
  try {
    const raw = localStorage.getItem(PROJECT_PROFILES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

const clientCache = new Map();
const clientInFlight = new Map();
const storyDetailCache = new Map();
const dashboardInFlight = new Map();
const lastForcedRefreshByProject = new Map();

let dashboardSeq = 0;
let storiesFeedAbortController = null;
let detailRefreshInFlight = null;
let lastDetailRefreshAt = 0;
let lastDetailRefreshKey = null;

const state = {
  user: null,
  projects: [],
  projectId: localStorage.getItem("s0_project") || "all",
  tab: localStorage.getItem("s0_tab") || "home",
  focusScope: localStorage.getItem("s0_focus_scope") === "all" ? "all" : "mine",
  boardCol: localStorage.getItem("s0_board_col") || "In Review",
  filter: localStorage.getItem("s0_filter") || "open",
  onlyMine: localStorage.getItem("s0_only_mine") === "true",
  sort: localStorage.getItem("s0_sort") || "default",
  query: "",
  theme: localStorage.getItem("s0_theme") === "light" ? "light" : "dark",
  allProjectStories: [],
  allReviewFallback: null,
  allReviewFallbackProjectId: null,
  myOpenStories: [],
  myDoneTotal: 0,
  snapshotProjectId: null,
  isCompleteProjectSnapshot: false,
  storiesFeedRaw: [],
  storiesFeed: [],
  currentStoryKey: null,
  currentStoryData: null,
  triageStoryKey: null,
  editingProjectId: null,
  projectProfiles: loadStoredProjectProfiles(),
  detailSubtab: "overview",
  createType: "Story",
  createProjectId: "",
  createPriority: "Medium",
};

let lastSwipeAt = 0;
let isNavDragging = false;
let navDragEndedAt = 0;
let isScopeDragging = false;
let scopeDragEndedAt = 0;
let aiWaitingJumpMine = false;

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initials(name) {
  const parts = String(name || "U").trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase() || "U";
}

function statusIcon(status) {
  if (status === "Done") {
    return `<svg viewBox="0 0 16 16" class="st-icon"><circle cx="8" cy="8" r="6.5" fill="#10b981"/><path d="M5.2 8.2l1.9 1.9 3.7-3.8" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (status === "In Review") {
    return `<svg viewBox="0 0 16 16" class="st-icon"><circle cx="8" cy="8" r="6.2" fill="none" stroke="#f59e0b" stroke-width="1.5"/><circle cx="8" cy="8" r="3" fill="#f59e0b"/></svg>`;
  }
  if (status === "In Progress") {
    return `<svg viewBox="0 0 16 16" class="st-icon"><circle cx="8" cy="8" r="6.2" fill="none" stroke="#3b82f6" stroke-width="1.5"/><path d="M8 1.8A6.2 6.2 0 0 1 14.2 8H8z" fill="#3b82f6"/></svg>`;
  }
  if (status === "To Do") {
    return `<svg viewBox="0 0 16 16" class="st-icon"><circle cx="8" cy="8" r="6.2" fill="none" stroke="#a1a1aa" stroke-width="1.5"/></svg>`;
  }
  return `<svg viewBox="0 0 16 16" class="st-icon"><circle cx="8" cy="8" r="6.2" fill="none" stroke="#71717a" stroke-width="1.5" stroke-dasharray="2.5 2"/></svg>`;
}

function emptyStickerSvg() {
  return `<svg class="empty-sticker" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="7" y="9" width="34" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3"/>
    <path d="M17.5 24.5l4.2 4.2 8.8-9.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function renderEmptyState(message = "Nothing here", actionHtml = "") {
  return `<div class="empty-state">${emptyStickerSvg()}<div>${esc(message)}</div>${actionHtml}</div>`;
}

function renderSkeletonStrips(targetEl, count = 4) {
  if (!targetEl) return;
  targetEl.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-strip" aria-hidden="true">
        <div class="skel-ava"></div>
        <div class="skeleton-col">
          <div class="skel-line w-55"></div>
          <div class="skel-line w-92"></div>
          <div class="skel-line w-25"></div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderSkeletonDetail() {
  return `
    <div class="skeleton-detail" aria-hidden="true">
      <div class="skel-line w-92" style="height:20px"></div>
      <div class="skel-line w-55" style="height:20px"></div>
      <div class="skel-bar"></div>
      <div class="skel-line w-80"></div>
      <div class="skel-line w-92"></div>
      <div class="skel-line w-55"></div>
    </div>
  `;
}

const SAFE_HTML_TAGS = new Set([
  "P", "BR", "DIV", "SPAN", "UL", "OL", "LI", "H1", "H2", "H3", "H4", "H5", "H6",
  "STRONG", "B", "EM", "I", "U", "S", "DEL", "CODE", "PRE", "BLOCKQUOTE", "HR",
  "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "A",
]);
const BLOCK_HTML_RE = /<\/?(?:p|br|div|ul|ol|li|h[1-6]|strong|b|em|i|u|s|del|code|pre|blockquote|table|thead|tbody|tr|th|td|a|hr)\b[^>]*>/i;
const STRUCTURAL_HTML_RE = /<\/?(?:ul|ol|li|table|pre|blockquote|h[1-6])\b/i;

function isSafeUrl(url) {
  const s = String(url || "").trim();
  return /^(?:https?:\/\/|mailto:|\/)/i.test(s);
}

function inlineMd(text) {
  const tokens = [];
  const stash = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\u0000TOK${idx}\u0000`;
  };

  let s = String(text ?? "");
  s = s.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${esc(code)}</code>`));
  s = s.replace(/\[([^\]\n]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    if (!isSafeUrl(url)) return label;
    return stash(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`);
  });

  s = esc(s)
    .replace(/(^|[\s(>])(https?:\/\/[^\s<)]+)/g, (m, lead, rawUrl) => {
      const cleanUrl = rawUrl.replace(/[.,;:!?]+$/, "");
      const trail = rawUrl.slice(cleanUrl.length);
      return `${lead}<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer">${cleanUrl}</a>${trail}`;
    })
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\w])__([^\n_][\s\S]*?[^\s_]|[^\s_])__(?=[^\w]|$)/g, "$1<strong>$2</strong>")
    .replace(/~~(.+?)~~/g, "<del>$1</del>")
    .replace(/(^|[^\w*])\*([^\s*\n][^*\n]*?[^\s*\n]|[^\s*\n])\*(?=[^\w*]|$)/g, "$1<em>$2</em>")
    .replace(/(^|[^\w_])_([^\s_\n][^_\n]*?[^\s_\n]|[^\s_\n])_(?=[^\w_]|$)/g, "$1<em>$2</em>");

  return s.replace(/\u0000TOK(\d+)\u0000/g, (_, i) => tokens[Number(i)] || "");
}

function sanitizeHtmlTree(node, inPre = false) {
  if (node.nodeType === Node.TEXT_NODE) {
    const val = node.nodeValue || "";
    return inPre ? esc(val) : inlineMd(val);
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return "";
  const tag = node.tagName.toUpperCase();
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "IFRAME" || tag === "OBJECT" || tag === "SVG") {
    return "";
  }
  const childInPre = inPre || tag === "PRE" || tag === "CODE";
  const inner = Array.from(node.childNodes)
    .map((c) => sanitizeHtmlTree(c, childInPre))
    .join("");
  if (!SAFE_HTML_TAGS.has(tag)) return inner;
  if (tag === "BR" || tag === "HR") return `<${tag.toLowerCase()}>`;
  if (tag === "A") {
    const href = node.getAttribute("href") || "";
    if (!isSafeUrl(href)) return inner;
    return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner || esc(href)}</a>`;
  }
  const lower = tag.toLowerCase();
  return `<${lower}>${inner}</${lower}>`;
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => inlineMd(c.trim()));
}

function htmlParagraphsToLines(htmlText) {
  const doc = new DOMParser().parseFromString(htmlText, "text/html");
  doc.querySelectorAll("script,style").forEach((el) => el.remove());
  doc.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
  doc.querySelectorAll("p,div,h1,h2,h3,h4,h5,h6").forEach((el) => {
    el.append("\n");
  });
  return doc.body.textContent || "";
}

function renderMarkdown(md) {
  if (!md || !String(md).trim()) return "<p class='muted'>No description.</p>";
  let src = String(md).replace(/\r\n?/g, "\n");

  if (BLOCK_HTML_RE.test(src)) {
    if (STRUCTURAL_HTML_RE.test(src)) {
      const doc = new DOMParser().parseFromString(src, "text/html");
      const html = sanitizeHtmlTree(doc.body, false).trim();
      if (html) return html;
    } else {
      src = htmlParagraphsToLines(src);
    }
  }

  const lines = src.split("\n");
  const out = [];
  const listStack = [];
  let inCode = false;
  let codeLines = [];
  let quoteLines = [];

  const closeListsTo = (targetDepth = 0) => {
    while (listStack.length > targetDepth) {
      const top = listStack.pop();
      if (top.liOpen) out.push("</li>");
      out.push(`</${top.type}>`);
    }
  };

  const flushQuote = () => {
    if (!quoteLines.length) return;
    out.push(`<blockquote class="md-quote">${quoteLines.map((l) => inlineMd(l)).join("<br>")}</blockquote>`);
    quoteLines = [];
  };

  const pushListItem = (type, indent, html, isChecklist = false, startNum = 1) => {
    while (listStack.length && indent < listStack[listStack.length - 1].indent) {
      const top = listStack.pop();
      if (top.liOpen) out.push("</li>");
      out.push(`</${top.type}>`);
    }
    const top = listStack[listStack.length - 1];
    if (!top || indent > top.indent) {
      const cls = isChecklist ? ' class="md-checklist"' : "";
      const startAttr = type === "ol" && startNum > 1 ? ` start="${startNum}"` : "";
      out.push(`<${type}${cls}${startAttr}>`);
      listStack.push({ type, indent, isChecklist, liOpen: false });
    } else if (top.type !== type || top.isChecklist !== isChecklist) {
      closeListsTo(listStack.length - 1);
      const cls = isChecklist ? ' class="md-checklist"' : "";
      const startAttr = type === "ol" && startNum > 1 ? ` start="${startNum}"` : "";
      out.push(`<${type}${cls}${startAttr}>`);
      listStack.push({ type, indent, isChecklist, liOpen: false });
    }
    const cur = listStack[listStack.length - 1];
    if (cur.liOpen) out.push("</li>");
    out.push(html);
    cur.liOpen = true;
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (trimmed.startsWith("```")) {
      flushQuote();
      closeListsTo(0);
      if (inCode) {
        out.push(`<pre class="md-pre"><code>${esc(codeLines.join("\n"))}</code></pre>`);
        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeLines.push(raw);
      continue;
    }

    if (!trimmed) {
      flushQuote();
      closeListsTo(0);
      continue;
    }

    if (trimmed.startsWith(">")) {
      closeListsTo(0);
      quoteLines.push(trimmed.replace(/^>\s?/, ""));
      continue;
    }
    flushQuote();

    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      closeListsTo(0);
      out.push('<hr class="md-hr">');
      continue;
    }

    const headMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headMatch) {
      closeListsTo(0);
      const tag = headMatch[1].length <= 2 ? "h3" : "h4";
      const cls = headMatch[1].length <= 2 ? "md-h" : "md-subhead";
      out.push(`<${tag} class="${cls}">${inlineMd(headMatch[2])}</${tag}>`);
      continue;
    }

    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(lines[i + 1].trim())
    ) {
      closeListsTo(0);
      const heads = parseTableRow(trimmed);
      i += 1;
      const bodyRows = [];
      while (i + 1 < lines.length && lines[i + 1].trim().includes("|")) {
        i += 1;
        bodyRows.push(parseTableRow(lines[i]));
      }
      out.push(
        `<div class="md-table-wrap"><table class="md-table"><thead><tr>${heads
          .map((h) => `<th>${h}</th>`)
          .join("")}</tr></thead><tbody>${bodyRows
          .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`
      );
      continue;
    }

    const indent = raw.match(/^\s*/)[0].replace(/\t/g, "  ").length;

    const checkMatch = raw.match(/^\s*(?:[-*+•◦▪]\s*)?\[([ xX])\]\s+(.+)$/);
    if (checkMatch) {
      const done = checkMatch[1].toLowerCase() === "x";
      const body = checkMatch[2];
      pushListItem(
        "ul",
        indent,
        `<li class="md-task ${done ? "is-done" : ""}"><span class="md-chk">${done ? "☑" : "☐"}</span><span>${inlineMd(body)}</span>`,
        true
      );
      continue;
    }

    const ulMatch = raw.match(/^\s*[-•◦▪*+]\s+(.+)$/);
    if (ulMatch) {
      pushListItem("ul", indent, `<li>${inlineMd(ulMatch[1])}`, false);
      continue;
    }

    const olMatch = raw.match(/^\s*(\d+)[.)]\s+(.+)$/);
    if (olMatch) {
      pushListItem("ol", indent, `<li>${inlineMd(olMatch[2])}`, false, Number(olMatch[1]));
      continue;
    }

    closeListsTo(0);

    const boldHeadMatch = trimmed.match(/^\*\*([^*\n]+?)\*\*$/);
    if (boldHeadMatch && !boldHeadMatch[1].includes("**")) {
      out.push(`<h4 class="md-section">${inlineMd(boldHeadMatch[1])}</h4>`);
      continue;
    }

    if (/^\d+\.\d+(?:\.\d+)?\s+.+$/.test(trimmed)) {
      out.push(`<h4 class="md-subhead">${inlineMd(trimmed)}</h4>`);
      continue;
    }

    const kvMatch = trimmed.match(
      /^(Requirement Story|Detailed Description|Detailed Issue|Steps to Reproduce|Expected Behavior(?:\s*\([^)]+\))?|Current Behavior|Priority|Issue|Suggestion|Note):\s*(.*)$/
    );
    if (kvMatch) {
      const [, label, rest] = kvMatch;
      if (!rest.trim()) {
        out.push(`<h4 class="md-section">${esc(label)}</h4>`);
      } else {
        out.push(`<p class="md-kv"><span class="md-label">${esc(label)}</span><span>${inlineMd(rest)}</span></p>`);
      }
      continue;
    }

    out.push(`<p>${inlineMd(trimmed)}</p>`);
  }

  if (inCode && codeLines.length) {
    out.push(`<pre class="md-pre"><code>${esc(codeLines.join("\n"))}</code></pre>`);
  }
  flushQuote();
  closeListsTo(0);
  return out.join("");
}

function showToast(msg, tone = "info") {
  const cleanMsg = String(msg || "");
  const resolvedTone =
    tone === "info" && /^failed|error|invalid|unable/i.test(cleanMsg) ? "error" : tone;
  const icon = resolvedTone === "ok" ? "✓" : resolvedTone === "error" ? "!" : "✦";
  els.toast.className = `toast tone-${resolvedTone} hidden`;
  els.toast.innerHTML = `<span class="toast-ico">${icon}</span><span>${esc(cleanMsg)}</span>`;
  void els.toast.offsetWidth;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.add("hidden"), 2400);
}

function haptic(ms = 12) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(ms);
    } catch {
      // ignore
    }
  }
}

function animateNumber(el, targetValue, duration = 380) {
  if (!el) return;
  if (el._numRaf) {
    cancelAnimationFrame(el._numRaf);
    el._numRaf = 0;
  }
  const end = Math.max(0, Number(targetValue) || 0);
  const hadVal = el.dataset.val !== undefined;
  const start = Math.max(0, Number(hadVal ? el.dataset.val : el.textContent) || 0);
  el.dataset.val = String(end);
  if (start === end || reducedMotionQuery?.matches) {
    el.textContent = String(end);
    return;
  }
  if (hadVal) {
    el.classList.remove("num-bumped");
    void el.offsetWidth;
    el.classList.add("num-bumped");
  }
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(start + (end - start) * eased));
    if (p < 1) {
      el._numRaf = requestAnimationFrame(step);
    } else {
      el._numRaf = 0;
    }
  };
  el._numRaf = requestAnimationFrame(step);
}

let heroRatioRaf = 0;
let lastHeroRatio = { done: 0, pct: 0 };

function animateHeroRatio(doneCount, totalCount, donePct) {
  const el = els.heroDoneRatio;
  if (!el) return;
  if (heroRatioRaf) {
    cancelAnimationFrame(heroRatioRaf);
    heroRatioRaf = 0;
  }
  if (!totalCount) {
    lastHeroRatio = { done: 0, pct: 0 };
    el.textContent = "No stories yet";
    return;
  }
  if (reducedMotionQuery?.matches || (lastHeroRatio.done === doneCount && lastHeroRatio.pct === donePct)) {
    lastHeroRatio = { done: doneCount, pct: donePct };
    el.textContent = `${doneCount} of ${totalCount} done (${donePct}%)`;
    return;
  }
  const startDone = lastHeroRatio.done;
  const startPct = lastHeroRatio.pct;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / 420);
    const eased = 1 - Math.pow(1 - p, 3);
    const curDone = Math.round(startDone + (doneCount - startDone) * eased);
    const curPct = Math.round(startPct + (donePct - startPct) * eased);
    el.textContent = `${curDone} of ${totalCount} done (${curPct}%)`;
    if (p < 1) {
      heroRatioRaf = requestAnimationFrame(step);
    } else {
      heroRatioRaf = 0;
      lastHeroRatio = { done: doneCount, pct: donePct };
    }
  };
  heroRatioRaf = requestAnimationFrame(step);
}

let lastSyncedAt = 0;

function updateSyncAgeLabel() {
  if (!els.heroLiveSync) return;
  if (!lastSyncedAt) {
    els.heroLiveSync.textContent = "Live";
    return;
  }
  const sec = Math.max(0, Math.floor((Date.now() - lastSyncedAt) / 1000));
  if (sec < 45) els.heroLiveSync.textContent = "Just synced";
  else if (sec < 3600) els.heroLiveSync.textContent = `${Math.floor(sec / 60)}m ago`;
  else els.heroLiveSync.textContent = `${Math.floor(sec / 3600)}h ago`;
}

function positionGlide(container, indicator, activeEl) {
  if (!container || !indicator || !activeEl) return;
  const w = activeEl.offsetWidth;
  if (!w) return;
  indicator.style.width = `${w}px`;
  indicator.style.transform = `translateX(${activeEl.offsetLeft}px)`;
}

function positionAllGlides() {
  if (!isNavDragging) {
    const activeNav = els.bottomNav?.querySelector(".nav-item.active");
    if (activeNav) positionGlide(els.bottomNav, els.navGlide, activeNav);
  }

  if (!isScopeDragging && els.pages?.home && !els.pages.home.classList.contains("hidden")) {
    const activeScopeBtn = els.focusScopeToggle?.querySelector(".scope-opt.active");
    if (activeScopeBtn) positionGlide(els.focusScopeToggle, els.focusScopeGlide, activeScopeBtn);
  }

  const activeBoardTab = els.boardColsNav?.querySelector(".g-tab.active");
  if (activeBoardTab) positionGlide(els.boardColsNav, els.boardGlide, activeBoardTab);

  if (!els.detailView.classList.contains("hidden")) {
    const activeSub = els.detailSubtabs?.querySelector(".g-tab.active");
    if (activeSub) positionGlide(els.detailSubtabs, els.detailGlide, activeSub);
  }
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("s0_theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "light" ? "#f6f7f9" : "#0a0a0c");
  for (const btn of els.themePicker.querySelectorAll(".seg-opt")) {
    btn.classList.toggle("active", btn.dataset.theme === theme);
  }
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    clientCache.clear();
    storyDetailCache.clear();
    showLogin("Session expired. Please sign in again.");
    throw new Error("Unauthorized");
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function apiGetCached(path, { ttlMs = CACHE_TTL_STORIES, fresh = false, signal } = {}) {
  if (signal?.aborted) {
    return Promise.reject(new DOMException("Aborted", "AbortError"));
  }

  if (!fresh) {
    const cached = clientCache.get(path);
    if (cached && Date.now() - cached.ts < ttlMs) {
      return Promise.resolve(cached.data);
    }
  }

  const inFlightKey = fresh ? `${path}::fresh` : path;
  let entry = clientInFlight.get(inFlightKey);
  if (entry && entry.controller.signal.aborted) {
    clientInFlight.delete(inFlightKey);
    entry = null;
  }

  if (!entry) {
    const controller = new AbortController();
    const fetchUrl = fresh
      ? `${path}${path.includes("?") ? "&" : "?"}fresh=1`
      : path;
    entry = { controller, subscribers: 0, promise: null };
    entry.promise = (async () => {
      try {
        const res = await fetch(fetchUrl, {
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) {
          clientCache.clear();
          storyDetailCache.clear();
          showLogin("Session expired. Please sign in again.");
          throw new Error("Unauthorized");
        }
        if (!res.ok) {
          throw new Error(data.error || `Request failed (${res.status})`);
        }
        clientCache.set(path, { data, ts: Date.now() });
        return data;
      } finally {
        if (clientInFlight.get(inFlightKey) === entry) {
          clientInFlight.delete(inFlightKey);
        }
      }
    })();
    clientInFlight.set(inFlightKey, entry);
  }

  entry.subscribers += 1;

  return new Promise((resolve, reject) => {
    let settled = false;

    const onAbort = () => {
      if (settled) return;
      settled = true;
      entry.subscribers = Math.max(0, entry.subscribers - 1);
      if (entry.subscribers === 0) {
        if (clientInFlight.get(inFlightKey) === entry) {
          clientInFlight.delete(inFlightKey);
        }
        entry.controller.abort();
      }
      reject(new DOMException("Aborted", "AbortError"));
    };

    if (signal) {
      signal.addEventListener("abort", onAbort, { once: true });
    }

    entry.promise.then(
      (data) => {
        if (signal) signal.removeEventListener("abort", onAbort);
        if (settled) return;
        settled = true;
        entry.subscribers = Math.max(0, entry.subscribers - 1);
        resolve(data);
      },
      (err) => {
        if (signal) signal.removeEventListener("abort", onAbort);
        if (settled) return;
        settled = true;
        entry.subscribers = Math.max(0, entry.subscribers - 1);
        reject(err);
      }
    );
  });
}

function invalidateStoryListCaches() {
  for (const key of clientCache.keys()) {
    if (key.startsWith("/api/stories")) {
      clientCache.delete(key);
    }
  }
}

function showLogin(errorMsg = "") {
  els.bootLoader?.classList.add("hidden");
  els.loginView.classList.remove("hidden");
  els.shellView.classList.add("hidden");
  els.detailView.classList.add("hidden");
  els.createModal.classList.add("hidden");
  els.triageModal?.classList.add("hidden");
  els.pickerModal?.classList.add("hidden");
  els.projProfileModal?.classList.add("hidden");
  state.triageStoryKey = null;
  state.editingProjectId = null;
  if (errorMsg) {
    els.authError.textContent = errorMsg;
    els.authError.classList.remove("hidden");
  } else {
    els.authError.classList.add("hidden");
  }
}

function updateTopbarHeight() {
  if (!els.topbar || els.shellView?.classList.contains("hidden")) return;
  const h = Math.round(els.topbar.getBoundingClientRect().height);
  if (h > 0) {
    document.documentElement.style.setProperty("--topbar-h", `${h}px`);
  }
}

function syncBoardActiveTab() {
  let activeTab = null;
  for (const tab of els.boardColsNav.querySelectorAll(".g-tab")) {
    const isMatch = tab.dataset.col === state.boardCol;
    tab.classList.toggle("active", isMatch);
    if (isMatch) activeTab = tab;
  }
  return activeTab;
}

function switchTab(tab, { skipFetch = false } = {}) {
  if (!els.pages[tab]) tab = "home";
  state.tab = tab;
  localStorage.setItem("s0_tab", tab);

  for (const [k, page] of Object.entries(els.pages)) {
    page.classList.toggle("hidden", k !== tab);
    page.classList.toggle("active", k === tab);
  }
  for (const item of els.navItems) {
    item.classList.toggle("active", item.dataset.tab === tab);
  }

  if (tab === "board") syncBoardActiveTab();

  if (!skipFetch) {
    if (tab === "dashboard") renderDashboard({ animate: true });
    if (tab === "stories") renderStoriesFeed();
    if (tab === "board") renderBoard();
    if (tab === "profile") loadProfileStats();
  }

  updateTopbarHeight();
  updateEdgeAnimations();
  requestAnimationFrame(() => {
    positionAllGlides();
    updateEdgeAnimations();
  });
}

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const edgeStyleCache = new WeakMap();
const reducedMotionQuery =
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
let edgeRafId = 0;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function getViewportEdges() {
  const topbarRect = els.topbar ? els.topbar.getBoundingClientRect() : null;
  let topEdge = topbarRect ? Math.max(0, topbarRect.bottom) : 0;
  if (state.tab === "board" && els.boardGlideWrap) {
    const bgRect = els.boardGlideWrap.getBoundingClientRect();
    topEdge = Math.max(0, topEdge, bgRect.bottom);
  }

  const navRect = els.bottomNav ? els.bottomNav.getBoundingClientRect() : null;
  const bottomNavVisible = Boolean(
    navRect && navRect.height > 0 && !els.shellView?.classList.contains("hidden")
  );
  const bottomEdge = bottomNavVisible
    ? Math.min(window.innerHeight, navRect.top + navRect.height * 0.72)
    : window.innerHeight - 10;

  return { topEdge, bottomEdge };
}

function updateEdgeAnimations() {
  edgeRafId = 0;
  if (els.shellView?.classList.contains("hidden")) return;
  const activePage = els.pages[state.tab];
  if (!activePage || activePage.classList.contains("hidden")) return;

  const wraps = Array.from(activePage.querySelectorAll(".swipe-wrap"));
  if (!wraps.length) return;

  const reduceMotion = Boolean(reducedMotionQuery?.matches);
  if (reduceMotion) {
    for (const wrap of wraps) {
      const prev = edgeStyleCache.get(wrap);
      if (!prev || prev.txStr !== "" || prev.opStr !== "") {
        wrap.style.transform = "";
        wrap.style.opacity = "";
        edgeStyleCache.set(wrap, { txStr: "", opStr: "" });
      }
    }
    return;
  }

  const { topEdge, bottomEdge } = getViewportEdges();
  const maxShift = Math.min(220, Math.round(window.innerWidth * 0.55));
  const rects = wraps.map((wrap) => wrap.getBoundingClientRect());

  for (let i = 0; i < wraps.length; i++) {
    const wrap = wraps[i];
    if (wrap.classList.contains("row-celebrating") || wrap.classList.contains("row-vanishing")) {
      continue;
    }
    const rect = rects[i];
    const h = Math.max(rect.height, 1);

    const topOut = clamp((topEdge - rect.top) / h, 0, 1);
    const bottomOut = clamp((rect.bottom - bottomEdge) / h, 0, 1);
    const edgeRatio = Math.max(topOut, bottomOut);
    const tx = smoothstep(edgeRatio) * maxShift;
    const opacity = clamp(1 - 0.75 * Math.pow(edgeRatio, 1.35), 0.25, 1);

    const txStr = tx < 0.1 ? "" : `translate3d(${tx.toFixed(2)}px, 0, 0)`;
    const opStr = edgeRatio === 0 ? "" : opacity.toFixed(3);

    const prev = edgeStyleCache.get(wrap);
    if (!prev || prev.txStr !== txStr) wrap.style.transform = txStr;
    if (!prev || prev.opStr !== opStr) wrap.style.opacity = opStr;
    if (!prev || prev.txStr !== txStr || prev.opStr !== opStr) {
      edgeStyleCache.set(wrap, { txStr, opStr });
    }
  }
}

function scheduleEdgeAnimation() {
  if (edgeRafId) return;
  edgeRafId = requestAnimationFrame(updateEdgeAnimations);
}

const STATUS_CLASS_MAP = {
  "In Review": "st-review",
  "In Progress": "st-progress",
  Done: "st-done",
  "To Do": "st-todo",
  Backlog: "st-backlog",
};

function projectKeyOf(story) {
  if (story?.project?.key) return String(story.project.key).trim();
  const num = String(story?.number || "");
  const dash = num.indexOf("-");
  if (dash > 0) return num.slice(0, dash).trim();
  if (story?.project?.name) return initials(story.project.name);
  return "PRJ";
}

function formatAvatarKey(story) {
  const clean = projectKeyOf(story).replace(/[^a-z0-9\-_ ]/gi, "").trim().toUpperCase();
  return formatShortProjectCode(clean);
}

function formatShortProjectCode(code) {
  const clean = String(code || "").replace(/[^a-z0-9\-_ ]/gi, "").trim().toUpperCase();
  if (!clean) return "PRJ";
  if (clean.length <= 4) return clean;
  const parts = clean.split(/[-_\s]+/).filter(Boolean);
  if (parts.length >= 2) {
    return parts.map((p) => p[0]).join("").slice(0, 3);
  }
  return clean.slice(0, 3);
}

function saveProjectProfiles() {
  try {
    localStorage.setItem(PROJECT_PROFILES_KEY, JSON.stringify(state.projectProfiles));
    return true;
  } catch {
    showToast("Storage full — try a smaller photo", "error");
    return false;
  }
}

function findProjectRecord(projectRef, story = null) {
  const refId = projectRef && typeof projectRef === "object" ? projectRef.id : projectRef;
  if (refId != null && refId !== "") {
    const byId = state.projects.find((p) => String(p.id) === String(refId));
    if (byId) return byId;
  }
  const keyUpper = (
    (projectRef && typeof projectRef === "object" ? projectRef.key : "") ||
    (story ? projectKeyOf(story) : "")
  )
    .trim()
    .toUpperCase();
  if (keyUpper) {
    const byKey = state.projects.find((p) => String(p.key || "").trim().toUpperCase() === keyUpper);
    if (byKey) return byKey;
  }
  return null;
}

function getProjectProfile(projectRef, story = null) {
  const proj = findProjectRecord(projectRef, story);
  const idKey = proj?.id != null ? String(proj.id) : story?.project?.id != null ? String(story.project.id) : "";
  const code = proj?.key || (story ? projectKeyOf(story) : typeof projectRef === "string" ? projectRef : "PRJ");
  const codeUpper = String(code || "").trim().toUpperCase();

  let pref = (idKey && state.projectProfiles[idKey]) || null;
  if (!pref && codeUpper) {
    pref =
      state.projectProfiles[codeUpper] ||
      Object.values(state.projectProfiles).find((v) => String(v?.key || "").toUpperCase() === codeUpper) ||
      null;
  }

  const color = typeof pref?.color === "string" ? pref.color.trim() : "";
  const colorObj = PROJECT_COLORS.find((c) => c.hex.toLowerCase() === color.toLowerCase());
  const colorLabel = !color ? "Auto" : colorObj ? colorObj.label : color.toUpperCase();

  const customImage = typeof pref?.customImage === "string" && pref.customImage.startsWith("data:image/") ? pref.customImage : "";
  let logo = typeof pref?.logo === "string" ? pref.logo : "key";
  if (logo === "image" && !customImage) logo = "key";
  const logoObj = PROJECT_LOGOS.find((l) => l.id === logo);
  const logoLabel = logo === "image" && customImage ? "Photo" : logoObj ? logoObj.label : "Key code";

  return {
    id: idKey || codeUpper,
    key: code,
    shortKey: formatShortProjectCode(code),
    name: proj?.name || story?.project?.name || code || "Project",
    color,
    colorLabel,
    logo,
    logoLabel,
    customImage,
  };
}

function projectLogoSvg(logoId, cls = "msg-ava-svg") {
  const found = PROJECT_LOGOS.find((l) => l.id === logoId);
  if (!found?.svg) return "";
  return `<svg viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${found.svg}</svg>`;
}

function renderProjectAvatarInner(profile, { svgClass = "msg-ava-svg", imgClass = "msg-ava-img", keyClass = "msg-ava-key" } = {}) {
  if (profile.logo === "image" && profile.customImage) {
    return `<span class="msg-ava-clip"><img class="${imgClass}" src="${esc(profile.customImage)}" alt="" /></span>`;
  }
  const svg = profile.logo && profile.logo !== "key" ? projectLogoSvg(profile.logo, svgClass) : "";
  if (svg) {
    return `<span class="msg-ava-clip">${svg}</span>`;
  }
  const shortKey = profile.shortKey || "PRJ";
  const lenCls = shortKey.length >= 4 ? `${keyClass} len-4` : keyClass;
  return `<span class="msg-ava-clip"><span class="${lenCls}">${esc(shortKey)}</span></span>`;
}

function projectAvatarClasses(profile) {
  const cls = [];
  if (profile.color) cls.push("has-proj-color");
  if (profile.logo === "image" && profile.customImage) cls.push("has-proj-img");
  return cls.join(" ");
}

function projectAvatarStyleAttr(profile) {
  return profile.color ? ` style="--proj-color:${esc(profile.color)}"` : "";
}

function statusThemeClass(status) {
  return STATUS_CLASS_MAP[status] || "st-backlog";
}

function formatDueDays(dueDateStr, isOverdue, status) {
  const isDone = status === "Done";
  if (!dueDateStr) {
    return { text: isDone ? "Done" : "No due", tone: isDone ? "ok" : "muted" };
  }
  const match = String(dueDateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) {
    return { text: String(dueDateStr), tone: isOverdue && !isDone ? "danger" : "muted" };
  }
  const due = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((due.getTime() - today.getTime()) / 86400000);
  const shortDate = due.toLocaleDateString(undefined, { day: "numeric", month: "short" });

  if (isDone) return { text: shortDate, tone: "ok" };
  if (diffDays < 0 || isOverdue) {
    const late = Math.max(1, Math.abs(diffDays));
    return { text: `${shortDate} · ${late}d overdue`, tone: "danger" };
  }
  if (diffDays === 0) return { text: `${shortDate} · Today`, tone: "warn" };
  if (diffDays === 1) return { text: `${shortDate} · 1d left`, tone: "warn" };
  return { text: `${shortDate} · ${diffDays}d left`, tone: "muted" };
}

function formatInsightSnippet(story) {
  let raw = String(story?.title || "").trim();
  if (!raw && story?.descriptionPreview) {
    raw = String(story.descriptionPreview).replace(/[*`#]/g, "").trim();
  }
  const strippedTag = raw.replace(/^\[[^\]]+\]\s*/, "").trim();
  if (strippedTag.length >= 12) raw = strippedTag;
  const mod = String(story?.module || "").trim();
  if (mod) {
    const escapedMod = mod.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const withoutMod = raw.replace(new RegExp(`^${escapedMod}\\s*[:\\-–]\\s*`, "i"), "").trim();
    if (withoutMod.length >= 12) raw = withoutMod;
  }
  return raw || "Open to view story notes...";
}

const AI_SPARKLE_SVG =
  '<svg viewBox="0 0 16 16" class="ai-ico" aria-hidden="true"><path d="M8 1.5l1.45 4.05L13.5 7 9.45 8.45 8 12.5 6.55 8.45 2.5 7l4.05-1.45z" fill="currentColor"/></svg>';
const AI_CHECK_SVG =
  '<svg viewBox="0 0 16 16" class="ai-ico" aria-hidden="true"><path d="M6.4 1.6 7.5 4.4 10.3 5.5 7.5 6.6 6.4 9.4 5.3 6.6 2.5 5.5 5.3 4.4z" fill="currentColor"/><path d="M8.5 11.4l1.9 1.9 3.6-3.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function formatAiApprovalMeta(aiApproval) {
  const raw = String(aiApproval || "").trim();
  if (!raw) return null;
  const low = raw.toLowerCase();
  if (low === "approved" || low.includes("approved for")) {
    return { key: "approved", label: "AI Approved", tone: "ok", icon: AI_CHECK_SVG };
  }
  if (low === "waiting" || low === "pending" || low === "not approved") {
    return { key: "waiting", label: "AI Waiting", tone: "warn", icon: AI_SPARKLE_SVG };
  }
  if (low.includes("reject") || low.includes("declin")) {
    return { key: "rejected", label: "AI Rejected", tone: "danger", icon: AI_SPARKLE_SVG };
  }
  return { key: low, label: `AI: ${raw}`, tone: "info", icon: AI_SPARKLE_SVG };
}

function renderAiBadgeHtml(aiApproval, cls = "ai-tag") {
  const meta = formatAiApprovalMeta(aiApproval);
  if (!meta) return "";
  return `<span class="${cls} ai-${meta.tone}" data-ai-state="${esc(meta.key)}">${meta.icon}<span>${esc(meta.label)}</span></span>`;
}

function syncAiBadgeEl(el, aiApproval, baseCls = "ai-tag") {
  if (!el) return;
  const meta = formatAiApprovalMeta(aiApproval);
  if (!meta) {
    el.className = `${baseCls} hidden`;
    el.removeAttribute("data-ai-state");
    el.innerHTML = "";
    return;
  }
  el.className = `${baseCls} ai-${meta.tone}`;
  el.dataset.aiState = meta.key;
  el.innerHTML = `${meta.icon}<span>${esc(meta.label)}</span>`;
}

function renderStoryStrips(
  stories,
  targetEl,
  limit = 100,
  emptyMsg = "All caught up",
  emptyActionHtml = ""
) {
  const slice = stories.slice(0, limit);
  if (!slice.length) {
    targetEl.innerHTML = renderEmptyState(emptyMsg, emptyActionHtml);
    return;
  }

  const isFocusAll = targetEl === els.homeReviewList && state.focusScope === "all";

  targetEl.innerHTML = slice
    .map((s) => {
      const isDone = s.status === "Done";
      const projProfile = getProjectProfile(s.project, s);
      const avaCls = projectAvatarClasses(projProfile);
      const avaStyle = projectAvatarStyleAttr(projProfile);
      const stCls = statusThemeClass(s.status);
      const moduleLabel = s.module || s.project?.name || "General";
      const dueInfo = formatDueDays(s.dueDate, s.overdue, s.status);
      const snippet = formatInsightSnippet(s);
      const asg = s.assignee?.name || "Unassigned";
      const aiHtml = renderAiBadgeHtml(s.aiApproval, "msg-ai-tag");
      const repFirst = isFocusAll && s.reporter?.name && !isCreatedByMe(s)
        ? s.reporter.name.trim().split(/\s+/)[0]
        : "";
      const metaItems = [
        `<span class="msg-asg">${esc(asg)}</span>`,
        s.priority ? `<span class="msg-pri pri-${esc(s.priority)}">${esc(s.priority)}</span>` : "",
        s.type === "Issue" ? '<span class="msg-type-tag">Issue</span>' : "",
        aiHtml,
        repFirst ? `<span class="msg-rep-tag">by ${esc(repFirst)}</span>` : "",
      ].filter(Boolean);
      return `
        <div class="swipe-wrap ${stCls}">
          <div class="swipe-bg">
            <span class="swipe-bg-left">${isDone ? "↻ Reopen" : "✓ Done"}</span>
            <span class="swipe-bg-right">💬 Reply</span>
          </div>
          <div class="story-strip ${stCls}" data-key="${esc(s.number)}" data-status="${esc(s.status || "")}">
            <button type="button" class="msg-ava ${avaCls} pressable" ${avaStyle} data-triage-key="${esc(s.number)}" aria-label="Quick triage ${esc(s.number)}">
              ${renderProjectAvatarInner(projProfile)}
              <span class="msg-ava-badge">${statusIcon(s.status)}</span>
            </button>
            <div class="msg-body">
              <div class="msg-row-top">
                <div class="msg-module-wrap">
                  <span class="msg-module">${esc(moduleLabel)}</span>
                  <span class="mono-key">${esc(s.number)}</span>
                </div>
                <span class="msg-due tone-${dueInfo.tone}">${esc(dueInfo.text)}</span>
              </div>
              <p class="msg-snippet">${esc(snippet)}</p>
              <div class="msg-row-meta">${metaItems.join('<span class="msg-dot">·</span>')}</div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
  updateEdgeAnimations();
  scheduleEdgeAnimation();
}

function getProjectPickerOptions(includeAll = true) {
  const list = state.projects.map((p) => ({
    value: String(p.id),
    key: p.key || "PRJ",
    label: p.name || p.key || String(p.id),
    project: p,
  }));
  return includeAll ? [{ value: "all", key: "ALL", label: "All Projects" }, ...list] : list;
}

function updateProjectTriggers() {
  const activeProj = state.projects.find((p) => String(p.id) === String(state.projectId));
  if (els.projTriggerKey) {
    if (!activeProj) {
      els.projTriggerKey.textContent = "ALL";
      els.projTriggerKey.classList.remove("has-proj-color", "has-proj-logo");
      els.projTriggerKey.style.removeProperty("--proj-color");
    } else {
      const prof = getProjectProfile(activeProj);
      els.projTriggerKey.classList.toggle("has-proj-color", Boolean(prof.color));
      if (prof.color) {
        els.projTriggerKey.style.setProperty("--proj-color", prof.color);
      } else {
        els.projTriggerKey.style.removeProperty("--proj-color");
      }
      if (prof.logo === "image" && prof.customImage) {
        els.projTriggerKey.innerHTML = `<img class="proj-trigger-img" src="${esc(prof.customImage)}" alt="" /><span>${esc(prof.shortKey)}</span>`;
      } else if (prof.logo && prof.logo !== "key") {
        els.projTriggerKey.innerHTML = `${projectLogoSvg(prof.logo, "proj-trigger-svg")}<span>${esc(prof.shortKey)}</span>`;
      } else {
        els.projTriggerKey.textContent = activeProj.key || "PRJ";
      }
    }
  }
  if (els.projTriggerName) els.projTriggerName.textContent = activeProj ? activeProj.name : "All Projects";
}

function updateCreateFieldLabels() {
  const proj = state.projects.find((p) => String(p.id) === String(state.createProjectId)) || state.projects[0];
  if (proj) {
    state.createProjectId = String(proj.id);
    els.createProjectLabel.textContent = `${proj.key} — ${proj.name}`;
  } else {
    els.createProjectLabel.textContent = "No project";
  }
  els.createPriorityLabel.textContent = state.createPriority || "Medium";
}

function updateSortTrigger() {
  const found = SORT_OPTIONS.find((o) => o.value === state.sort) || SORT_OPTIONS[0];
  if (els.sortPickerLabel) els.sortPickerLabel.textContent = `Sort: ${found.label}`;
}

async function loadProjects() {
  const res = await apiGetCached("/api/projects", { ttlMs: CACHE_TTL_META });
  const projects = Array.isArray(res) ? res : res.projects || [];
  state.projects = projects;

  const valid = projects.some((p) => String(p.id) === String(state.projectId));
  if (!valid) {
    state.projectId = "all";
  }
  if (!projects.some((p) => String(p.id) === String(state.createProjectId)) && projects[0]) {
    state.createProjectId = String(projects[0].id);
  }
  updateProjectTriggers();
  updateCreateFieldLabels();
  renderProjectProfilesSection();
}

function isCreatedByMe(story) {
  if (!story?.reporter || !state.user) return false;
  if (state.user.id != null && story.reporter.id != null) {
    return Number(story.reporter.id) === Number(state.user.id);
  }
  if (state.user.name && story.reporter.name) {
    return story.reporter.name.trim().toLowerCase() === state.user.name.trim().toLowerCase();
  }
  return false;
}

function isAssignedToMe(story) {
  if (!story?.assignee || !state.user) return false;
  if (state.user.id != null && story.assignee.id != null) {
    return Number(story.assignee.id) === Number(state.user.id);
  }
  if (state.user.name && story.assignee.name) {
    return story.assignee.name.trim().toLowerCase() === state.user.name.trim().toLowerCase();
  }
  return false;
}

function getAllReviewItems() {
  if (
    !state.isCompleteProjectSnapshot &&
    Array.isArray(state.allReviewFallback) &&
    state.allReviewFallbackProjectId === state.projectId
  ) {
    return state.allReviewFallback.filter((s) => s.status === "In Review");
  }
  return state.allProjectStories.filter((s) => s.status === "In Review");
}

function syncFocusScopeControls() {
  const isAll = state.focusScope === "all";
  let activeOpt = null;
  if (els.focusScopeToggle) {
    for (const btn of els.focusScopeToggle.querySelectorAll(".scope-opt")) {
      const match = btn.dataset.scope === state.focusScope;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-selected", match ? "true" : "false");
      if (match) activeOpt = btn;
    }
  }
  if (els.heroScopeDots) {
    for (const dot of els.heroScopeDots.querySelectorAll(".scope-dot")) {
      dot.classList.toggle("active", dot.dataset.scopeDot === state.focusScope);
    }
  }
  els.heroCard?.classList.toggle("scope-all", isAll);
  if (els.heroEyebrowLabel) {
    els.heroEyebrowLabel.textContent = isAll ? "ALL IN REVIEW" : "READY FOR YOU";
  }
  if (els.focusReviewHeading) {
    els.focusReviewHeading.textContent = isAll ? "All in review" : "Waiting on you";
  }
  requestAnimationFrame(() => {
    if (!isScopeDragging && activeOpt) {
      positionGlide(els.focusScopeToggle, els.focusScopeGlide, activeOpt);
    }
  });
}

async function ensureAllReviewFallback({ projectId = state.projectId, fresh = false } = {}) {
  const params = new URLSearchParams({ status: "In Review", includeDone: "false", limit: "100" });
  if (projectId !== "all") params.set("projectId", projectId);
  try {
    const data = await apiGetCached(`/api/stories?${params.toString()}`, {
      ttlMs: CACHE_TTL_STORIES,
      fresh,
    });
    if (projectId !== state.projectId) return;
    state.allReviewFallback = (Array.isArray(data) ? data : data.stories || []).map((s) => ({ ...s }));
    state.allReviewFallbackProjectId = projectId;
  } catch {
    // ignore fallback fetch error; keep existing project snapshot
  }
}

async function setFocusScope(nextScope, { animate = false } = {}) {
  const resolved = nextScope === "all" ? "all" : "mine";
  if (state.focusScope === resolved) {
    syncFocusScopeControls();
    return;
  }
  const dir = resolved === "all" ? "next" : "prev";
  state.focusScope = resolved;
  localStorage.setItem("s0_focus_scope", resolved);
  syncFocusScopeControls();

  if (
    resolved === "all" &&
    !state.isCompleteProjectSnapshot &&
    state.allReviewFallbackProjectId !== state.projectId
  ) {
    await ensureAllReviewFallback();
  }

  updateHeroAndCounts();

  if (animate && els.homeReviewList && !reducedMotionQuery?.matches) {
    els.homeReviewList.classList.remove("swap-next", "swap-prev");
    void els.homeReviewList.offsetWidth;
    els.homeReviewList.classList.add(dir === "next" ? "swap-next" : "swap-prev");
    clearTimeout(setFocusScope.animTimer);
    setFocusScope.animTimer = setTimeout(() => {
      els.homeReviewList?.classList.remove("swap-next", "swap-prev");
    }, 280);
  }
}

function updateHeroCountsOnly() {
  const boardCounts = { "In Review": 0, "In Progress": 0, "To Do": 0, Backlog: 0, Done: 0 };
  let allOverdueCount = 0;
  let allAiWaitingCount = 0;
  for (const s of state.allProjectStories) {
    boardCounts[s.status] = (boardCounts[s.status] || 0) + 1;
    if (s.overdue && s.status !== "Done") allOverdueCount++;
    if (s.status !== "Done" && formatAiApprovalMeta(s.aiApproval)?.key === "waiting") {
      allAiWaitingCount++;
    }
  }
  for (const st of STATUSES) {
    const badge = els.boardColsNav.querySelector(`[data-cnt="${CSS.escape(st)}"]`);
    if (badge) animateNumber(badge, boardCounts[st] || 0, 320);
  }

  const myCounts = { "In Review": 0, "In Progress": 0, "To Do": 0, Backlog: 0 };
  let myOverdueCount = 0;
  let myAiWaitingCount = 0;
  for (const s of state.myOpenStories) {
    myCounts[s.status] = (myCounts[s.status] || 0) + 1;
    if (s.overdue) myOverdueCount++;
    if (formatAiApprovalMeta(s.aiApproval)?.key === "waiting") myAiWaitingCount++;
  }

  const myReviewItems = state.myOpenStories.filter((s) => s.status === "In Review");
  const allReviewItems = getAllReviewItems();
  const isAllScope = state.focusScope === "all";
  const activeReviewItems = isAllScope ? allReviewItems : myReviewItems;
  const myOverdueItems = state.myOpenStories.filter((s) => s.overdue);

  const canUseAllProgress = isAllScope && state.isCompleteProjectSnapshot;
  const myDoneCount = Math.max(0, Number(state.myDoneTotal) || 0);
  const doneCount = canUseAllProgress ? boardCounts.Done : myDoneCount;
  const totalCount = canUseAllProgress
    ? state.allProjectStories.length
    : state.myOpenStories.length + myDoneCount;
  const donePct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  syncFocusScopeControls();
  animateNumber(els.scopeCntMine, myReviewItems.length, 280);
  animateNumber(els.scopeCntAll, allReviewItems.length, 280);

  animateNumber(els.heroReviewNum, activeReviewItems.length);
  const unitEl = els.heroUnit || els.heroCard?.querySelector(".hero-unit");
  if (unitEl) {
    if (isAllScope) {
      unitEl.textContent = activeReviewItems.length === 1 ? "story in review across board" : "stories in review across board";
    } else {
      unitEl.textContent = activeReviewItems.length === 1 ? "story waiting for review" : "stories waiting for review";
    }
  }

  els.heroProgressFill.style.width = `${donePct}%`;
  animateHeroRatio(doneCount, totalCount, donePct);

  const shownOverdue = canUseAllProgress ? allOverdueCount : myOverdueCount;
  els.heroOverduePill.textContent = `${shownOverdue} overdue`;
  els.heroOverduePill.classList.toggle("hidden", shownOverdue === 0);

  const shownAiWaiting = isAllScope
    ? allAiWaitingCount
    : myAiWaitingCount > 0
      ? myAiWaitingCount
      : allAiWaitingCount;
  aiWaitingJumpMine = !isAllScope && myAiWaitingCount > 0;
  if (els.heroAiWaitingPill) {
    els.heroAiWaitingPill.textContent = `${shownAiWaiting} AI waiting`;
    els.heroAiWaitingPill.classList.toggle("hidden", shownAiWaiting === 0);
  }

  animateNumber(els.kpiReview, isAllScope ? allReviewItems.length : myCounts["In Review"], 320);
  animateNumber(els.kpiProgress, canUseAllProgress ? boardCounts["In Progress"] : myCounts["In Progress"], 320);
  animateNumber(els.kpiOverdue, shownOverdue, 320);
  animateNumber(els.kpiDone, doneCount, 380);

  return { myReviewItems, allReviewItems, activeReviewItems, myOverdueItems };
}

function updateHeroAndCounts(skipListEls = null) {
  const { activeReviewItems, myOverdueItems } = updateHeroCountsOnly();
  const isAllScope = state.focusScope === "all";

  if (!skipListEls?.has(els.homeReviewList)) {
    renderStoryStrips(
      activeReviewItems,
      els.homeReviewList,
      isAllScope ? 100 : 20,
      isAllScope ? "Nothing in review right now" : "Nothing waiting for your review"
    );
  }

  if (!skipListEls?.has(els.homeOverdueList)) {
    els.homeOverdueWrap.classList.toggle("hidden", myOverdueItems.length === 0);
    renderStoryStrips(myOverdueItems, els.homeOverdueList, 10, "No overdue items");
  }
}

async function refreshDashboardData({ projectId = state.projectId, fresh = false } = {}) {
  if (fresh) {
    const now = Date.now();
    const lastForced = lastForcedRefreshByProject.get(projectId) || 0;
    if (now - lastForced < REFRESH_COOLDOWN_MS) {
      showToast("Already up to date");
      if (dashboardInFlight.has(projectId)) {
        return dashboardInFlight.get(projectId);
      }
      return;
    }
    lastForcedRefreshByProject.set(projectId, now);
  }

  if (dashboardInFlight.has(projectId)) {
    return dashboardInFlight.get(projectId);
  }

  const seq = ++dashboardSeq;
  els.refreshIcon.classList.add("spinning");

  const boardParams = new URLSearchParams({ includeDone: "true", limit: "200" });
  if (projectId !== "all") {
    boardParams.set("projectId", projectId);
  }

  const run = (async () => {
    try {
      const boardData = await apiGetCached(`/api/stories?${boardParams.toString()}`, {
        ttlMs: CACHE_TTL_STORIES,
        fresh,
      });
      const allStories = (Array.isArray(boardData) ? boardData : boardData.stories || []).map((s) => ({ ...s }));
      const isComplete =
        typeof boardData?.total === "number" && allStories.length >= boardData.total;

      let myOpenStories = [];
      let myDoneTotal = 0;

      if (isComplete) {
        myOpenStories = allStories.filter((s) => isCreatedByMe(s) && s.status !== "Done");
        myDoneTotal = allStories.filter((s) => isCreatedByMe(s) && s.status === "Done").length;
      } else {
        const myOpenParams = new URLSearchParams({ reporter: "me", includeDone: "false", limit: "200" });
        const myDoneParams = new URLSearchParams({
          reporter: "me",
          status: "Done",
          includeDone: "true",
          limit: "1",
        });
        if (projectId !== "all") {
          myOpenParams.set("projectId", projectId);
          myDoneParams.set("projectId", projectId);
        }
        const [myOpenData, myDoneData] = await Promise.all([
          apiGetCached(`/api/stories?${myOpenParams.toString()}`, { ttlMs: CACHE_TTL_STORIES, fresh }),
          apiGetCached(`/api/stories?${myDoneParams.toString()}`, { ttlMs: CACHE_TTL_STORIES, fresh }),
        ]);
        myOpenStories = (Array.isArray(myOpenData) ? myOpenData : myOpenData.stories || []).map((s) => ({
          ...s,
        }));
        const doneArr = Array.isArray(myDoneData) ? myDoneData : myDoneData.stories || [];
        myDoneTotal = myDoneData?.total ?? doneArr.length;
      }

      if (seq !== dashboardSeq || projectId !== state.projectId) {
        return;
      }

      state.allProjectStories = allStories;
      state.myOpenStories = myOpenStories;
      state.myDoneTotal = myDoneTotal;
      state.snapshotProjectId = projectId;
      state.isCompleteProjectSnapshot = isComplete;
      if (isComplete) {
        state.allReviewFallback = null;
        state.allReviewFallbackProjectId = null;
      } else if (state.focusScope === "all") {
        await ensureAllReviewFallback({ projectId, fresh });
      }
      lastSyncedAt = Date.now();
      updateSyncAgeLabel();

      updateHeroAndCounts();

      if (state.tab === "dashboard") renderDashboard({ animate: true });
      if (state.tab === "board") renderBoard();
      if (state.tab === "stories") await renderStoriesFeed();
      if (state.tab === "profile") await loadProfileStats();
    } catch (err) {
      if (err.message !== "Unauthorized" && err.name !== "AbortError") {
        showToast(err.message);
      }
    } finally {
      dashboardInFlight.delete(projectId);
      if (seq === dashboardSeq) {
        els.refreshIcon.classList.remove("spinning");
      }
    }
  })();

  dashboardInFlight.set(projectId, run);
  return run;
}

const expandedDashboardReporters = new Set();

function prefersReducedMotion() {
  return Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function renderDashboardSkeleton() {
  if (!els.dashContent) return;
  els.dashContent.innerHTML = `
    <div class="dash-card">
      <div class="skel-line w-40"></div>
      <div class="skel-bar"></div>
      <div class="skel-line w-70"></div>
    </div>
    <div class="dash-card">
      <div class="skel-line w-55"></div>
      <div class="skel-bar"></div>
    </div>
  `;
}

function parseDueDayDelta(dueDateStr) {
  const match = String(dueDateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const due = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((due.getTime() - today.getTime()) / 86400000);
}

function computeDashboardStats(stories) {
  const list = Array.isArray(stories) ? stories : [];
  const statusCounts = {
    Done: 0,
    "In Review": 0,
    "In Progress": 0,
    "To Do": 0,
    Backlog: 0,
  };
  const priorityCounts = { High: 0, Medium: 0, Low: 0 };
  let typeStories = 0;
  let typeIssues = 0;
  let aiApproved = 0;
  let aiWaiting = 0;
  let overdueCount = 0;
  let stale7d = 0;
  let late3to6d = 0;
  let freshLate1to2d = 0;
  let dueSoon = 0;
  let unscheduled = 0;
  const staleItems = [];
  const reporterMap = new Map();
  const assigneeMap = new Map();

  for (const s of list) {
    const st = s.status || "Backlog";
    statusCounts[st] = (statusCounts[st] || 0) + 1;
    const isDone = st === "Done";

    if (s.type === "Issue") typeIssues++;
    else typeStories++;

    if (s.priority && Object.prototype.hasOwnProperty.call(priorityCounts, s.priority)) {
      priorityCounts[s.priority]++;
    }

    const aiMeta = formatAiApprovalMeta(s.aiApproval);
    if (aiMeta?.key === "approved") aiApproved++;
    else if (aiMeta?.key === "waiting") aiWaiting++;

    const diffDays = parseDueDayDelta(s.dueDate);
    const isLate = !isDone && (Boolean(s.overdue) || (diffDays !== null && diffDays < 0));
    let lateDays = 0;
    if (isLate) {
      lateDays = diffDays !== null && diffDays < 0 ? Math.abs(diffDays) : 1;
      overdueCount++;
      if (lateDays >= 7) stale7d++;
      else if (lateDays >= 3) late3to6d++;
      else freshLate1to2d++;
      staleItems.push({ story: s, lateDays });
    } else if (!isDone) {
      if (!s.dueDate) unscheduled++;
      else if (diffDays !== null && diffDays >= 0 && diffDays <= 2) dueSoon++;
    }

    const repName = s.reporter?.name || "Unknown";
    if (!reporterMap.has(repName)) {
      reporterMap.set(repName, {
        name: repName,
        total: 0,
        done: 0,
        inReview: 0,
        active: 0,
        overdue: 0,
        aiApproved: 0,
        issues: 0,
        keys: [],
      });
    }
    const rep = reporterMap.get(repName);
    rep.total++;
    if (isDone) rep.done++;
    else if (st === "In Review") rep.inReview++;
    else if (st === "In Progress") rep.active++;
    if (isLate) rep.overdue++;
    if (aiMeta?.key === "approved") rep.aiApproved++;
    if (s.type === "Issue") rep.issues++;
    if (!isDone && s.number) {
      rep.keys.push({ number: s.number, late: isLate });
    }

    const asgName = s.assignee?.name || "Unassigned";
    if (!assigneeMap.has(asgName)) {
      assigneeMap.set(asgName, {
        name: asgName,
        total: 0,
        open: 0,
        done: 0,
        inReview: 0,
        overdue: 0,
      });
    }
    const asg = assigneeMap.get(asgName);
    asg.total++;
    if (isDone) asg.done++;
    else asg.open++;
    if (st === "In Review") asg.inReview++;
    if (isLate) asg.overdue++;
  }

  const total = list.length;
  const doneCount = statusCounts.Done;
  const openCount = total - doneCount;
  const completionPct = total ? Math.round((doneCount / total) * 100) : 0;
  const onTimeCount = total - overdueCount;
  const onTimePct = total ? Math.round((onTimeCount / total) * 100) : 0;
  const successKpi = total ? Math.round(completionPct * 0.6 + onTimePct * 0.4) : 0;
  const grade =
    successKpi >= 80 ? "A" : successKpi >= 60 ? "B" : successKpi >= 40 ? "C" : "D";
  const gradeTone =
    grade === "A" ? "a" : grade === "B" ? "b" : grade === "C" ? "c" : "d";

  const priRank = { High: 0, Medium: 1, Low: 2 };
  staleItems.sort((a, b) => {
    if (b.lateDays !== a.lateDays) return b.lateDays - a.lateDays;
    return (priRank[a.story.priority] ?? 3) - (priRank[b.story.priority] ?? 3);
  });

  const reporters = Array.from(reporterMap.values())
    .map((r) => {
      const doneRate = r.total ? Math.round((r.done / r.total) * 100) : 0;
      const onTimeRate = r.total ? Math.round(((r.total - r.overdue) / r.total) * 100) : 0;
      const rating = r.total
        ? +(1.5 + 2.0 * (r.done / r.total) + 1.5 * ((r.total - r.overdue) / r.total)).toFixed(1)
        : 0;
      const tone = rating >= 4.0 ? "high" : rating >= 3.0 ? "mid" : "low";
      r.keys.sort((a, b) => Number(b.late) - Number(a.late));
      return { ...r, doneRate, onTimeRate, rating, tone };
    })
    .sort((a, b) => b.rating - a.rating || b.done - a.done || b.total - a.total);

  const assignees = Array.from(assigneeMap.values())
    .sort((a, b) => b.open - a.open || b.total - a.total || b.done - a.done)
    .slice(0, 6);

  return {
    total,
    doneCount,
    openCount,
    completionPct,
    onTimeCount,
    onTimePct,
    successKpi,
    grade,
    gradeTone,
    statusCounts,
    priorityCounts,
    typeStories,
    typeIssues,
    aiApproved,
    aiWaiting,
    overdueCount,
    stale7d,
    late3to6d,
    freshLate1to2d,
    dueSoon,
    unscheduled,
    staleItems: staleItems.slice(0, 5),
    reporters,
    assignees,
  };
}

function renderDashboard({ animate = true } = {}) {
  if (!els.dashContent) return;
  const stories = state.allProjectStories || [];
  const projObj =
    state.projectId === "all"
      ? null
      : state.projects.find((p) => String(p.id) === String(state.projectId));
  const projLabel = projObj ? `${projObj.key} · ${projObj.name}` : "All Projects";
  const scopeTag = state.isCompleteProjectSnapshot
    ? `${stories.length} total`
    : `${stories.length} sampled`;

  if (!stories.length) {
    els.dashContent.classList.remove("dash-animate");
    els.dashContent.innerHTML = `
      <section class="dash-hero-card">
        <div class="dash-hero-top">
          <span class="dash-proj-pill"><span class="live-pulse"></span><span class="dash-proj-name">${esc(projLabel)}</span></span>
          <span class="dash-scope-chip">0 stories</span>
        </div>
        ${renderEmptyState(`No stories found in ${projObj?.name || "this project"} yet`)}
      </section>
    `;
    return;
  }

  const m = computeDashboardStats(stories);
  const ringR = 44;
  const ringCirc = +(2 * Math.PI * ringR).toFixed(2);
  const targetOffset = +(ringCirc * (1 - m.completionPct / 100)).toFixed(2);
  const shouldAnim = animate && !prefersReducedMotion();

  const pipeSegments = [
    { key: "Done", cls: "st-done", label: "Done", cnt: m.statusCounts.Done },
    { key: "In Review", cls: "st-review", label: "Review", cnt: m.statusCounts["In Review"] },
    { key: "In Progress", cls: "st-progress", label: "Active", cnt: m.statusCounts["In Progress"] },
    { key: "To Do", cls: "st-todo", label: "To Do", cnt: m.statusCounts["To Do"] },
    { key: "Backlog", cls: "st-backlog", label: "Backlog", cnt: m.statusCounts.Backlog },
  ];

  const riskDenom = Math.max(m.overdueCount + m.unscheduled, 1);
  const riskBars = [
    { lbl: "Stale 7d+ overdue", cnt: m.stale7d, tone: "danger", pct: Math.round((m.stale7d / riskDenom) * 100) },
    { lbl: "Late 3–6 days", cnt: m.late3to6d, tone: "accent", pct: Math.round((m.late3to6d / riskDenom) * 100) },
    { lbl: "Late 1–2 days", cnt: m.freshLate1to2d, tone: "warn", pct: Math.round((m.freshLate1to2d / riskDenom) * 100) },
    { lbl: "Open with no due date", cnt: m.unscheduled, tone: "muted", pct: Math.round((m.unscheduled / riskDenom) * 100) },
  ];

  const maxAsgOpen = Math.max(1, ...m.assignees.map((a) => a.open));
  const aiJumpTarget = m.aiWaiting > 0 ? "ai-waiting" : "ai-approved";
  const aiPrimaryVal = m.aiWaiting > 0 ? m.aiWaiting : m.aiApproved;
  const aiPrimaryLbl = m.aiWaiting > 0 ? "AI Waiting" : "AI Approved";
  const aiSubText = m.aiWaiting > 0 ? `${m.aiApproved} approved` : "All clear";

  els.dashContent.innerHTML = `
    <section class="dash-hero-card">
      <div class="dash-hero-top">
        <span class="dash-proj-pill">
          <span class="live-pulse"></span>
          <span class="dash-proj-name">${esc(projLabel)}</span>
        </span>
        <span class="dash-scope-chip">${esc(scopeTag)}</span>
      </div>
      <div class="dash-hero-body">
        <div class="dash-ring-wrap">
          <svg viewBox="0 0 108 108" class="dash-ring-svg" aria-hidden="true">
            <defs>
              <linearGradient id="dashRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ff5a36" />
                <stop offset="100%" stop-color="#10b981" />
              </linearGradient>
            </defs>
            <circle cx="54" cy="54" r="${ringR}" class="dash-ring-bg" />
            <circle
              cx="54"
              cy="54"
              r="${ringR}"
              class="dash-ring-fg"
              stroke-dasharray="${ringCirc}"
              stroke-dashoffset="${shouldAnim ? ringCirc : targetOffset}"
              data-target-offset="${targetOffset}"
            />
          </svg>
          <div class="dash-ring-center">
            <div><span class="dash-ring-val" id="dash-comp-num">${shouldAnim ? 0 : m.completionPct}</span><span class="dash-ring-pct">%</span></div>
            <span class="dash-ring-sub">Done</span>
          </div>
        </div>
        <div class="dash-hero-metrics">
          <div class="dash-kpi-hero-row">
            <div>
              <div class="dash-success-title">Success KPI</div>
              <div class="dash-success-val">
                <span class="dash-success-num" id="dash-kpi-num">${shouldAnim ? 0 : m.successKpi}</span>
                <span class="dash-grade-badge grade-${m.gradeTone}">Grade ${m.grade}</span>
              </div>
            </div>
          </div>
          <div class="dash-formula-note">60% Done (${m.completionPct}%) + 40% On-Time (${m.onTimePct}%)</div>
          <div class="dash-hero-breakdown">
            <div class="dash-mini-stat">
              <span class="dash-mini-val">${m.doneCount}/${m.total}</span>
              <span class="dash-mini-lbl">Completed</span>
            </div>
            <div class="dash-mini-stat">
              <span class="dash-mini-val">${m.onTimePct}%</span>
              <span class="dash-mini-lbl">On-Time</span>
            </div>
            <div class="dash-mini-stat">
              <span class="dash-mini-val">${m.statusCounts["In Review"]}</span>
              <span class="dash-mini-lbl">In Review</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="dash-kpi-grid">
      <button type="button" class="dash-kpi tone-ok pressable" data-dash-jump="Done">
        <div class="dash-kpi-head"><span class="dash-kpi-lbl">Completion</span><span class="dash-kpi-dot"></span></div>
        <div class="dash-kpi-num" data-dash-count="${m.doneCount}">${shouldAnim ? 0 : m.doneCount}</div>
        <div class="dash-kpi-sub">${m.completionPct}% of ${m.total} finished</div>
      </button>
      <button type="button" class="dash-kpi tone-danger pressable" data-dash-jump="overdue">
        <div class="dash-kpi-head"><span class="dash-kpi-lbl">Overdue</span><span class="dash-kpi-dot"></span></div>
        <div class="dash-kpi-num" data-dash-count="${m.overdueCount}">${shouldAnim ? 0 : m.overdueCount}</div>
        <div class="dash-kpi-sub">${m.stale7d} stale 7d+ · ${m.dueSoon} due soon</div>
      </button>
      <button type="button" class="dash-kpi tone-accent pressable" data-dash-jump="In Review">
        <div class="dash-kpi-head"><span class="dash-kpi-lbl">In Review</span><span class="dash-kpi-dot"></span></div>
        <div class="dash-kpi-num" data-dash-count="${m.statusCounts["In Review"]}">${shouldAnim ? 0 : m.statusCounts["In Review"]}</div>
        <div class="dash-kpi-sub">${m.openCount} total open items</div>
      </button>
      <button type="button" class="dash-kpi tone-warn pressable" data-dash-jump="${aiJumpTarget}">
        <div class="dash-kpi-head"><span class="dash-kpi-lbl">${esc(aiPrimaryLbl)}</span><span class="dash-kpi-dot"></span></div>
        <div class="dash-kpi-num" data-dash-count="${aiPrimaryVal}">${shouldAnim ? 0 : aiPrimaryVal}</div>
        <div class="dash-kpi-sub">${esc(aiSubText)} · ${m.typeIssues} issues</div>
      </button>
    </section>

    <section class="dash-card">
      <div class="dash-card-head">
        <h3 class="dash-card-title">Status Pipeline & Mix</h3>
        <span class="dash-card-meta">${m.openCount} open</span>
      </div>
      <div class="dash-pipe-track" aria-label="Status pipeline distribution">
        ${pipeSegments
          .filter((seg) => seg.cnt > 0)
          .map((seg) => {
            const pct = +((seg.cnt / m.total) * 100).toFixed(2);
            return `<span class="dash-pipe-seg ${seg.cls}" style="width:${shouldAnim ? 0 : pct}%" data-target-width="${pct}%"></span>`;
          })
          .join("")}
      </div>
      <div class="dash-legend-grid">
        ${pipeSegments
          .map(
            (seg) => `<button type="button" class="dash-legend-pill pressable" data-dash-jump="${esc(seg.key)}">
              <span class="dash-sw ${seg.cls}"></span>
              <span>${esc(seg.label)} · ${seg.cnt}</span>
            </button>`
          )
          .join("")}
      </div>
      <div class="dash-mix-row">
        <div class="dash-mix-group">
          <span class="dash-tag-chip">${m.typeStories} Stories</span>
          <span class="dash-tag-chip">${m.typeIssues} Issues</span>
        </div>
        <div class="dash-mix-group">
          <span>P1: <strong>${m.priorityCounts.High}</strong></span>
          <span>P2: <strong>${m.priorityCounts.Medium}</strong></span>
          <span>P3: <strong>${m.priorityCounts.Low}</strong></span>
        </div>
      </div>
    </section>

    <section class="dash-card">
      <div class="dash-card-head">
        <h3 class="dash-card-title">Overdue & Stale Risk</h3>
        <span class="dash-card-meta">${m.overdueCount} late · ${m.unscheduled} undated</span>
      </div>
      <div class="dash-bar-list">
        ${riskBars
          .map(
            (b) => `<div class="dash-bar-row">
              <div class="dash-bar-top">
                <span class="dash-bar-lbl">${esc(b.lbl)}</span>
                <span class="dash-bar-num">${b.cnt}</span>
              </div>
              <div class="dash-bar-track">
                <div class="dash-bar-fill tone-${b.tone}" style="width:${shouldAnim ? 0 : b.pct}%" data-target-width="${b.pct}%"></div>
              </div>
            </div>`
          )
          .join("")}
      </div>
      ${
        m.staleItems.length === 0
          ? `<div class="dash-clean-banner">✓ Zero overdue stories in this view</div>`
          : `<div class="dash-stale-list">
              ${m.staleItems
                .map(
                  ({ story, lateDays }) => `<button type="button" class="dash-stale-item pressable" data-open-key="${esc(story.number)}">
                    <div class="dash-stale-main">
                      <div class="dash-stale-top">
                        <span class="dash-stale-key">${esc(story.number)}</span>
                        <span class="muted-xs">${esc(story.status || "Open")} · ${esc(story.assignee?.name || "Unassigned")}</span>
                      </div>
                      <div class="dash-stale-title">${esc(story.title || "Untitled")}</div>
                    </div>
                    <span class="dash-stale-age">${lateDays}d late</span>
                  </button>`
                )
                .join("")}
            </div>`
      }
    </section>

    <section class="dash-card">
      <div class="dash-card-head">
        <h3 class="dash-card-title">Reporter Ratings</h3>
        <span class="dash-card-meta">${m.reporters.length} ${m.reporters.length === 1 ? "reporter" : "reporters"}</span>
      </div>
      <div class="dash-rep-list">
        ${m.reporters
          .map((r, idx) => {
            const isOpen = expandedDashboardReporters.has(r.name);
            const barPct = Math.round((r.rating / 5) * 100);
            const barTone = r.tone === "high" ? "ok" : r.tone === "mid" ? "warn" : "danger";
            const topKeys = r.keys.slice(0, 6);
            return `<div class="dash-rep-card ${isOpen ? "is-open" : ""}">
              <button type="button" class="dash-rep-btn pressable" data-rep-toggle="${esc(r.name)}" aria-expanded="${isOpen}">
                <div class="dash-rep-top">
                  <div class="dash-rep-ava">${esc(initials(r.name))}</div>
                  <div class="dash-rep-info">
                    <div class="dash-rep-name-row">
                      <span class="dash-rep-name">#${idx + 1} ${esc(r.name)}</span>
                    </div>
                    <div class="dash-rep-sub">${r.total} items · ${r.done} done · ${r.inReview} review · ${r.overdue} overdue</div>
                  </div>
                  <span class="dash-rating-badge rate-${r.tone}">★ ${r.rating.toFixed(1)}</span>
                </div>
                <div class="dash-bar-track">
                  <div class="dash-bar-fill tone-${barTone}" style="width:${shouldAnim ? 0 : barPct}%" data-target-width="${barPct}%"></div>
                </div>
              </button>
              <div class="dash-rep-detail">
                <div class="dash-rep-stats-grid">
                  <div class="dash-rep-cell"><strong>${r.doneRate}%</strong><span>Done</span></div>
                  <div class="dash-rep-cell"><strong>${r.onTimeRate}%</strong><span>On-Time</span></div>
                  <div class="dash-rep-cell"><strong>${r.inReview}</strong><span>Review</span></div>
                  <div class="dash-rep-cell"><strong>${r.issues}</strong><span>Issues</span></div>
                </div>
                ${
                  topKeys.length
                    ? `<div class="dash-rep-links">
                        ${topKeys
                          .map(
                            (k) => `<button type="button" class="dash-rep-key-btn pressable ${k.late ? "is-overdue" : ""}" data-open-key="${esc(k.number)}">${esc(k.number)}</button>`
                          )
                          .join("")}
                      </div>`
                    : `<span class="muted-xs">All reported items completed</span>`
                }
              </div>
            </div>`;
          })
          .join("")}
      </div>
    </section>

    <section class="dash-card">
      <div class="dash-card-head">
        <h3 class="dash-card-title">Assignee Load</h3>
        <span class="dash-card-meta">Top ${m.assignees.length}</span>
      </div>
      <div class="dash-bar-list">
        ${m.assignees
          .map((a) => {
            const pct = Math.round((a.open / maxAsgOpen) * 100);
            const barTone = a.overdue > 0 ? "accent" : "info";
            return `<div class="dash-bar-row">
              <div class="dash-bar-top">
                <span class="dash-bar-lbl">${esc(a.name)}</span>
                <span class="dash-bar-num">${a.open} open · ${a.done} done${a.overdue ? ` · ${a.overdue} late` : ""}</span>
              </div>
              <div class="dash-bar-track">
                <div class="dash-bar-fill tone-${barTone}" style="width:${shouldAnim ? 0 : pct}%" data-target-width="${pct}%"></div>
              </div>
            </div>`;
          })
          .join("")}
      </div>
    </section>
  `;

  if (shouldAnim) {
    els.dashContent.classList.remove("dash-animate");
    void els.dashContent.offsetWidth;
    els.dashContent.classList.add("dash-animate");

    const compEl = document.getElementById("dash-comp-num");
    const kpiEl = document.getElementById("dash-kpi-num");
    if (compEl) animateNumber(compEl, m.completionPct, 520);
    if (kpiEl) animateNumber(kpiEl, m.successKpi, 520);
    for (const numEl of els.dashContent.querySelectorAll("[data-dash-count]")) {
      animateNumber(numEl, Number(numEl.dataset.dashCount || 0), 420);
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!els.dashContent) return;
        const ringEl = els.dashContent.querySelector(".dash-ring-fg");
        if (ringEl?.dataset.targetOffset) {
          ringEl.style.strokeDashoffset = ringEl.dataset.targetOffset;
        }
        for (const fillEl of els.dashContent.querySelectorAll("[data-target-width]")) {
          fillEl.style.width = fillEl.dataset.targetWidth;
        }
      });
    });
  } else {
    els.dashContent.classList.remove("dash-animate");
  }
}

function renderBoard() {
  const activeTab = syncBoardActiveTab();
  const items = state.allProjectStories.filter((s) => s.status === state.boardCol);
  renderStoryStrips(items, els.boardList, 100, `Nothing in ${state.boardCol}`);
  requestAnimationFrame(() => {
    if (activeTab) {
      positionGlide(els.boardColsNav, els.boardGlide, activeTab);
      activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
}

function sortStories(list) {
  if (state.sort === "due") {
    return list.slice().sort((a, b) => (a.dueDate || "9999-99-99").localeCompare(b.dueDate || "9999-99-99"));
  }
  if (state.sort === "priority") {
    const rank = { High: 0, Medium: 1, Low: 2, "": 3 };
    return list.slice().sort((a, b) => (rank[a.priority || ""] ?? 3) - (rank[b.priority || ""] ?? 3));
  }
  return list;
}

function hasActiveStoriesFilter() {
  return state.filter !== "open" || state.onlyMine || Boolean(state.query);
}

function getStoriesEmptyActionHtml() {
  return hasActiveStoriesFilter()
    ? '<button type="button" class="empty-action-btn pressable" id="clear-filters-btn">Clear filters</button>'
    : "";
}

function filterStoriesLocally(stories) {
  let out = stories.filter((s) => {
    if (state.filter === "Done") return s.status === "Done";
    if (STATUSES.includes(state.filter)) return s.status === state.filter;
    if (state.filter === "ai-waiting") {
      return formatAiApprovalMeta(s.aiApproval)?.key === "waiting" && s.status !== "Done";
    }
    if (state.filter === "ai-approved") {
      return formatAiApprovalMeta(s.aiApproval)?.key === "approved" && s.status !== "Done";
    }
    if (state.filter === "overdue") return Boolean(s.overdue) && s.status !== "Done";
    if (state.filter === "mine-assigned") return isAssignedToMe(s) && s.status !== "Done";
    if (state.filter === "Issue") return s.type === "Issue" && s.status !== "Done";
    return s.status !== "Done";
  });

  if (state.onlyMine && state.filter !== "mine-assigned") {
    out = out.filter((s) => isCreatedByMe(s));
  }
  return out;
}

let storiesFeedTotal = 0;

function renderSortedStoriesList() {
  state.storiesFeed = sortStories(state.storiesFeedRaw);
  const shown = Math.min(state.storiesFeed.length, 80);
  const total = Math.max(storiesFeedTotal, state.storiesFeed.length);
  els.feedMeta.textContent = `${shown} of ${total}`;
  renderStoryStrips(
    state.storiesFeed,
    els.storiesList,
    80,
    "Nothing matches your filter",
    getStoriesEmptyActionHtml()
  );
}

async function renderStoriesFeed({ sortOnly = false } = {}) {
  if (sortOnly) {
    renderSortedStoriesList();
    return;
  }

  const canFilterLocally =
    state.isCompleteProjectSnapshot &&
    state.snapshotProjectId === state.projectId &&
    !state.query;

  if (canFilterLocally) {
    if (storiesFeedAbortController) {
      storiesFeedAbortController.abort();
      storiesFeedAbortController = null;
    }
    const filtered = filterStoriesLocally(state.allProjectStories);
    state.storiesFeedRaw = filtered;
    storiesFeedTotal = filtered.length;
    renderSortedStoriesList();
    return;
  }

  if (storiesFeedAbortController) {
    storiesFeedAbortController.abort();
  }
  const controller = new AbortController();
  storiesFeedAbortController = controller;

  renderSkeletonStrips(els.storiesList, 4);

  const isAiFilter = state.filter === "ai-waiting" || state.filter === "ai-approved";
  const params = new URLSearchParams({ limit: isAiFilter ? "200" : "80" });
  if (state.projectId !== "all") params.set("projectId", state.projectId);
  if (state.query) params.set("query", state.query);

  if (state.filter === "Done") {
    params.set("includeDone", "true");
    params.set("status", "Done");
  } else if (STATUSES.includes(state.filter)) {
    params.set("status", state.filter);
    params.set("includeDone", "false");
  } else if (isAiFilter) {
    params.set("includeDone", "false");
  } else if (state.filter === "overdue") {
    params.set("overdue", "true");
    params.set("includeDone", "false");
  } else if (state.filter === "mine-assigned") {
    params.set("assignee", "me");
    params.set("includeDone", "false");
  } else if (state.filter === "Issue") {
    params.set("type", "Issue");
    params.set("includeDone", "false");
  } else {
    params.set("includeDone", "false");
  }

  if (state.onlyMine && state.filter !== "mine-assigned") {
    params.set("reporter", "me");
  }

  try {
    const data = await apiGetCached(`/api/stories?${params.toString()}`, {
      ttlMs: CACHE_TTL_STORIES,
      signal: controller.signal,
    });
    if (storiesFeedAbortController !== controller) return;
    const raw = Array.isArray(data) ? data : data.stories || [];
    if (isAiFilter) {
      const targetKey = state.filter === "ai-waiting" ? "waiting" : "approved";
      const aiFiltered = raw.filter(
        (s) => formatAiApprovalMeta(s.aiApproval)?.key === targetKey && s.status !== "Done"
      );
      state.storiesFeedRaw = aiFiltered;
      storiesFeedTotal = aiFiltered.length;
    } else {
      state.storiesFeedRaw = raw;
      storiesFeedTotal = data.total ?? raw.length;
    }
    renderSortedStoriesList();
  } catch (err) {
    if (err.name === "AbortError") return;
    if (err.message !== "Unauthorized") {
      els.storiesList.innerHTML = renderEmptyState(err.message);
    }
  }
}

function renderProjectProfilesSection() {
  if (!els.projectProfilesList) return;
  if (!state.projects.length) {
    els.projectProfilesList.innerHTML = '<div class="muted" style="padding:14px;font-size:13px">No projects loaded yet</div>';
    return;
  }
  els.projectProfilesList.innerHTML = state.projects
    .map((p) => {
      const prof = getProjectProfile(p);
      const avaCls = projectAvatarClasses(prof);
      const avaStyle = projectAvatarStyleAttr(prof);
      const dot = prof.color ? `<span class="proj-pref-dot" style="background:${esc(prof.color)}"></span>` : "";
      return `<button type="button" class="proj-prof-item pressable" data-proj-profile-id="${esc(String(p.id))}">
        <span class="msg-ava proj-pref-ava ${avaCls}" ${avaStyle}>
          ${renderProjectAvatarInner(prof)}
        </span>
        <span class="proj-pref-meta">
          <span class="proj-pref-title-row">
            <span class="proj-pref-name">${esc(p.name || prof.key)}</span>
            <span class="mono-key">${esc(prof.key)}</span>
          </span>
          <span class="proj-pref-sub">${dot}<span>${esc(prof.logoLabel)} · ${esc(prof.colorLabel)}</span></span>
        </span>
        <span class="proj-pref-edit">Edit ›</span>
      </button>`;
    })
    .join("");
}

function refreshProjectProfileViews() {
  renderProjectProfilesSection();
  updateProjectTriggers();
  if (state.myOpenStories.length || state.allProjectStories.length) {
    updateHeroAndCounts();
  }
  if (state.allProjectStories.length && els.boardList) {
    const items = state.allProjectStories.filter((s) => s.status === state.boardCol);
    renderStoryStrips(items, els.boardList, 100, `Nothing in ${state.boardCol}`);
  }
  if (state.storiesFeedRaw.length && els.storiesList) {
    renderSortedStoriesList();
  }
}

function renderProjProfileEditor() {
  if (!state.editingProjectId) return;
  const proj = state.projects.find((p) => String(p.id) === String(state.editingProjectId));
  if (!proj) return;
  const prof = getProjectProfile(proj);

  els.projProfKey.textContent = prof.key;
  els.projProfName.textContent = proj.name || prof.key;
  els.projProfColorLabel.textContent = prof.colorLabel;
  els.projProfLogoLabel.textContent = prof.logoLabel;

  const avaCls = projectAvatarClasses(prof);
  const avaStyle = projectAvatarStyleAttr(prof);
  els.projProfPreview.innerHTML = `
    <div class="story-strip st-review">
      <div class="msg-ava ${avaCls}" ${avaStyle}>
        ${renderProjectAvatarInner(prof)}
        <span class="msg-ava-badge">${statusIcon("In Review")}</span>
      </div>
      <div class="msg-body">
        <div class="msg-row-top">
          <div class="msg-module-wrap">
            <span class="msg-module">${esc(proj.name || prof.key)}</span>
            <span class="mono-key">${esc(prof.key)}-101</span>
          </div>
          <span class="msg-due tone-warn">Today</span>
        </div>
        <p class="msg-snippet">Preview on dark/light card tint for quick scanning</p>
      </div>
    </div>
  `;

  const isCustomHex =
    Boolean(prof.color) && !PROJECT_COLORS.some((c) => c.hex.toLowerCase() === prof.color.toLowerCase());
  const customPickerHex = prof.color || "#ff5a36";

  els.projProfColors.innerHTML =
    PROJECT_COLORS.map((c) => {
      const active = c.hex.toLowerCase() === prof.color.toLowerCase();
      const autoCls = !c.hex ? "color-swatch-auto" : "";
      const styleAttr = c.hex ? ` style="--sw:${esc(c.hex)}"` : "";
      return `<button type="button" class="color-swatch ${autoCls} pressable ${active ? "active" : ""}" data-proj-color="${esc(c.hex)}"${styleAttr} aria-label="${esc(c.label)}" title="${esc(c.label)}">${!c.hex ? "Auto" : active ? "✓" : ""}</button>`;
    }).join("") +
    `<label class="color-swatch color-swatch-custom pressable ${isCustomHex ? "active" : ""}"${isCustomHex ? ` style="--sw:${esc(prof.color)}"` : ""} title="Custom color">
      <span>${isCustomHex ? "✓" : "+"}</span>
      <input type="color" id="proj-custom-color-input" value="${esc(customPickerHex)}" aria-label="Custom color" />
    </label>`;

  const tileColorAttr = prof.color ? ` style="--tile-color:${esc(prof.color)}"` : "";
  const tileColorCls = prof.color ? "has-tile-color" : "";
  const tilesHtml = PROJECT_LOGOS.map((l) => {
    const active = prof.logo === l.id;
    const iconHtml =
      l.id === "key"
        ? `<span class="logo-tile-key">${esc(prof.shortKey)}</span>`
        : projectLogoSvg(l.id, "proj-tile-svg");
    return `<button type="button" class="logo-tile ${tileColorCls} pressable ${active ? "active" : ""}" data-proj-logo="${esc(l.id)}"${tileColorAttr}>
      <span class="logo-tile-ico">${iconHtml}</span>
      <span class="logo-tile-lbl">${esc(l.label)}</span>
    </button>`;
  }).join("");

  const hasPhoto = Boolean(prof.customImage);
  const photoActive = prof.logo === "image" && hasPhoto;
  const uploadHtml = `<div class="upload-logo-bar">
    <button type="button" id="proj-upload-logo-btn" class="upload-logo-btn pressable ${photoActive ? "active" : ""}">
      ${hasPhoto ? `<img class="logo-tile-img" src="${esc(prof.customImage)}" alt="" />` : ""}
      <span>${hasPhoto ? (photoActive ? "Custom photo active · Replace" : "Use / replace photo") : "Upload logo photo"}</span>
    </button>
    ${hasPhoto ? '<button type="button" id="proj-clear-photo-btn" class="upload-logo-clear pressable">Remove</button>' : ""}
  </div>`;

  els.projProfLogos.innerHTML = tilesHtml;
  const existingBar = els.projProfLogos.parentElement?.querySelector(".upload-logo-bar");
  if (existingBar) existingBar.remove();
  els.projProfLogos.insertAdjacentHTML("afterend", uploadHtml);
}

function updateEditingProjectProfile(patch) {
  if (!state.editingProjectId) return;
  const proj = state.projects.find((p) => String(p.id) === String(state.editingProjectId));
  if (!proj) return;
  const idKey = String(proj.id);
  const prev = state.projectProfiles[idKey] || {};
  const next = { ...prev, ...patch, key: proj.key || prev.key || "" };

  if (!next.color && (!next.logo || next.logo === "key") && !next.customImage) {
    delete state.projectProfiles[idKey];
  } else {
    state.projectProfiles[idKey] = next;
  }

  saveProjectProfiles();
  renderProjProfileEditor();
  refreshProjectProfileViews();
}

function openProjProfileModal(projectId) {
  const proj = state.projects.find((p) => String(p.id) === String(projectId));
  if (!proj || !els.projProfileModal) return;
  state.editingProjectId = String(proj.id);
  els.projProfileSheet.style.transition = "";
  els.projProfileSheet.style.transform = "";
  renderProjProfileEditor();
  els.projProfileModal.classList.remove("hidden");
  haptic(8);
}

function closeProjProfileModal() {
  state.editingProjectId = null;
  if (!els.projProfileModal) return;
  els.projProfileModal.classList.add("hidden");
  els.projProfileSheet.style.transition = "";
  els.projProfileSheet.style.transform = "";
}

async function resizeImageToDataUrl(file, size = 112) {
  const rawUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.readAsDataURL(file);
  });
  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Unsupported image format"));
    el.src = rawUrl;
  });
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const sw = Math.max(1, img.naturalWidth || img.width || size);
  const sh = Math.max(1, img.naturalHeight || img.height || size);
  const side = Math.min(sw, sh);
  const sx = (sw - side) / 2;
  const sy = (sh - side) / 2;
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
  const webp = canvas.toDataURL("image/webp", 0.86);
  if (webp.startsWith("data:image/webp")) return webp;
  return canvas.toDataURL("image/png");
}

async function loadProfileStats() {
  if (!state.user) return;
  els.profileName.textContent = state.user.name || "User";
  els.profileEmail.textContent = state.user.email || "";
  els.profileAvatar.textContent = initials(state.user.name);
  renderProjectProfilesSection();

  try {
    if (state.projectId === "all" && state.isCompleteProjectSnapshot && state.snapshotProjectId === "all") {
      const repItems = state.allProjectStories.filter((s) => isCreatedByMe(s) && s.status !== "Done");
      const asgItems = state.allProjectStories.filter((s) => isAssignedToMe(s) && s.status !== "Done");
      animateNumber(els.statReported, repItems.length, 320);
      animateNumber(els.statAssigned, asgItems.length, 320);
      animateNumber(els.statReviewMe, repItems.filter((s) => s.status === "In Review").length, 320);
      return;
    }

    if (state.projectId === "all" && state.snapshotProjectId === "all") {
      const repItems = state.myOpenStories;
      const asg = await apiGetCached("/api/stories?assignee=me&includeDone=false&limit=100", {
        ttlMs: CACHE_TTL_STORIES,
      });
      animateNumber(els.statReported, repItems.length, 320);
      animateNumber(els.statAssigned, asg.total ?? (asg.stories || []).length, 320);
      animateNumber(els.statReviewMe, repItems.filter((s) => s.status === "In Review").length, 320);
      return;
    }

    const [rep, asg] = await Promise.all([
      apiGetCached("/api/stories?reporter=me&includeDone=false&limit=100", { ttlMs: CACHE_TTL_STORIES }),
      apiGetCached("/api/stories?assignee=me&includeDone=false&limit=100", { ttlMs: CACHE_TTL_STORIES }),
    ]);
    const repItems = rep.stories || [];
    animateNumber(els.statReported, rep.total ?? repItems.length, 320);
    animateNumber(els.statAssigned, asg.total ?? (asg.stories || []).length, 320);
    animateNumber(els.statReviewMe, repItems.filter((s) => s.status === "In Review").length, 320);
  } catch {
    // ignore
  }
}

function formatRelativeTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const diffSec = Math.round((Date.now() - d.getTime()) / 1000);
  if (diffSec >= 0 && diffSec < 60) return "Just now";
  if (diffSec >= 60 && diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec >= 3600 && diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return formatDate(iso);
}

function detailSealSvg(status) {
  if (status === "Done") {
    return `<svg viewBox="0 0 40 40" class="detail-seal" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2.5"/><path d="M13 20.5l4.5 4.5 9.5-10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return `<svg viewBox="0 0 40 40" class="detail-seal" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2.5"/><circle cx="20" cy="20" r="5" fill="currentColor"/></svg>`;
}

function getCommentRole(byName) {
  const clean = String(byName || "").trim();
  const me = String(state.user?.name || "").trim();
  if (me && clean.toLowerCase() === me.toLowerCase()) return "me";
  if (/\b(?:alex|ai)\b/i.test(clean)) return "ai";
  return "team";
}

function historyToneClass(value) {
  const v = String(value || "").toLowerCase();
  if (v === "done" || v.includes("approved") || v.includes("released")) return "tone-ok";
  if (v === "in review" || v.includes("waiting")) return "tone-warn";
  if (v === "in progress") return "tone-info";
  if (v.includes("reject") || v.includes("deleted")) return "tone-danger";
  return "";
}

function historyNodeMeta(h) {
  const field = String(h?.field || "").toLowerCase();
  if (field.includes("ai")) {
    return {
      tone: historyToneClass(h.to) || "tone-accent",
      svg: `<svg viewBox="0 0 16 16"><path d="M8 2l1.6 4.2L14 8l-4.4 1.8L8 14l-1.6-4.2L2 8l4.4-1.8z" fill="currentColor"/></svg>`,
    };
  }
  if (field.includes("status")) {
    return {
      tone: historyToneClass(h.to) || "tone-info",
      svg: `<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="8" r="2.2" fill="currentColor"/></svg>`,
    };
  }
  if (field.includes("due")) {
    return {
      tone: "tone-warn",
      svg: `<svg viewBox="0 0 16 16"><rect x="2.5" y="3.5" width="11" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 6.5h11" stroke="currentColor" stroke-width="1.4"/></svg>`,
    };
  }
  if (field.includes("assignee")) {
    return {
      tone: "tone-info",
      svg: `<svg viewBox="0 0 16 16"><circle cx="8" cy="5.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 13a4.5 4.5 0 0 1 9 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    };
  }
  if (field.includes("delete")) {
    return {
      tone: "tone-danger",
      svg: `<svg viewBox="0 0 16 16"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    };
  }
  return {
    tone: "",
    svg: `<svg viewBox="0 0 16 16"><path d="M3 11.5V13h1.5l6.8-6.8-1.5-1.5L3 11.5z" fill="currentColor"/></svg>`,
  };
}

function renderStoryDetailSubtab() {
  const s = state.currentStoryData;
  if (!s) return;

  let activeTab = null;
  for (const b of els.detailSubtabs.querySelectorAll(".g-tab")) {
    const isMatch = b.dataset.subtab === state.detailSubtab;
    b.classList.toggle("active", isMatch);
    if (isMatch) activeTab = b;
  }

  els.composerDock?.classList.toggle("hidden", state.detailSubtab === "history");
  syncAiBadgeEl(els.detailAiBadge, s.aiApproval, "ai-tag");

  const comments = Array.isArray(s.comments) ? s.comments : [];
  const history = Array.isArray(s.history) ? s.history : [];
  els.tabCommentCnt.textContent = String(comments.length);
  els.tabHistoryCnt.textContent = String(history.length);

  if (state.detailSubtab === "overview") {
    const statusButtons = STATUSES.map(
      (st) =>
        `<button type="button" class="status-btn pressable ${st === s.status ? "active" : ""}" data-status="${esc(st)}"><span class="status-dot"></span>${esc(st)}</button>`
    ).join("");
    const priVal = s.priority || "None";
    const priCls = s.priority ? `pri-${s.priority}` : "";
    const isOverdue = Boolean(s.overdue && s.status !== "Done");
    const descWords = String(s.description || "").trim() ? String(s.description).trim().split(/\s+/).length : 0;
    const readLabel = descWords > 180 ? `${Math.max(1, Math.round(descWords / 180))} min read` : `${descWords} words`;

    els.detailContent.innerHTML = `
      <div class="detail-hero-card">
        ${detailSealSvg(s.status)}
        <div class="detail-badges">
          <span class="sticker-badge-sm">${esc((s.type || "Story").toUpperCase())}</span>
          ${s.module ? `<span class="detail-mod-pill">${esc(s.module)}</span>` : ""}
          ${renderAiBadgeHtml(s.aiApproval, "ai-tag")}
          ${isOverdue ? '<span class="hero-alert">Overdue</span>' : ""}
        </div>

        <h2 class="detail-title">${esc(s.title)}</h2>
        <div class="status-bar">${statusButtons}</div>

        <div class="detail-stub-wrap">
          <div class="detail-notch-l"></div>
          <div class="detail-notch-r"></div>
          <div class="meta-bento">
            <div class="bento-cell">
              <span class="bento-k">Owner</span>
              <div class="bento-person">
                <span class="mini-ava">${esc(s.assignee?.name ? initials(s.assignee.name) : "—")}</span>
                <span class="bento-v">${esc(s.assignee?.name || "Unassigned")}</span>
              </div>
            </div>
            <div class="bento-cell">
              <span class="bento-k">Created by</span>
              <div class="bento-person">
                <span class="mini-ava">${esc(s.reporter?.name ? initials(s.reporter.name) : "—")}</span>
                <span class="bento-v">${esc(s.reporter?.name || "—")}</span>
              </div>
            </div>
            <div class="bento-cell">
              <span class="bento-k">Priority</span>
              <button type="button" id="edit-priority-btn" class="bento-select pressable">
                <span class="bento-pri-val"><span class="pri-dot ${esc(priCls)}"></span><span id="edit-priority-label">${esc(priVal)}</span></span>
                <span class="muted-xs">▾</span>
              </button>
            </div>
            <div class="bento-cell ${isOverdue ? "is-overdue" : ""}">
              <span class="bento-k">${isOverdue ? "Due · Late" : "Due date"}</span>
              <input id="edit-due" type="date" class="inline-edit" value="${esc(s.dueDate || "")}" />
            </div>
          </div>
        </div>
      </div>

      <div class="spec-card">
        <div class="spec-card-head">
          <span class="spec-tag">DETAILS &amp; NOTES</span>
          ${descWords ? `<span class="muted-xs">${esc(readLabel)}</span>` : ""}
        </div>
        <div class="markdown-clean">${renderMarkdown(s.description)}</div>
      </div>
    `;
  } else if (state.detailSubtab === "comments") {
    els.detailContent.innerHTML = comments.length
      ? `<div class="thread-meta-bar">
          <span class="muted-xs">${comments.length} ${comments.length === 1 ? "reply" : "replies"} · Latest first</span>
          <button type="button" class="text-btn pressable" data-focus-comment="true">Reply ↓</button>
        </div>
        <div class="comment-stream">${comments
          .slice()
          .reverse()
          .map((c, idx) => {
            const byName = c.by || "Unknown";
            const role = getCommentRole(byName);
            const roleCls = role === "me" ? "is-me" : role === "ai" ? "is-ai" : "";
            const roleTag = role === "me" ? '<span class="cmt-role-tag">YOU</span>' : role === "ai" ? '<span class="cmt-role-tag">AI DEV</span>' : "";
            const latestTag = idx === 0 ? '<span class="cmt-latest-tag">LATEST</span>' : "";
            const firstName = byName.split(/\s+/)[0] || byName;
            return `<article class="cmt-card ${roleCls}" style="animation-delay:${Math.min(idx, 10) * 26}ms">
              <div class="cmt-head">
                <div class="cmt-author-wrap">
                  <span class="cmt-ava">${esc(initials(byName))}</span>
                  <div class="cmt-author-meta">
                    <strong>${esc(byName)}</strong>
                    ${roleTag}
                    ${latestTag}
                  </div>
                </div>
                <span class="muted-xs">${esc(formatRelativeTime(c.at))}</span>
              </div>
              <div class="markdown-clean">${renderMarkdown(c.text || "")}</div>
              ${role !== "me" ? `<div class="cmt-foot"><button type="button" class="cmt-reply-btn pressable" data-reply-name="${esc(firstName)}">@${esc(firstName)}</button></div>` : ""}
            </article>`;
          })
          .join("")}</div>`
      : renderEmptyState("No comments yet");
  } else {
    els.detailContent.innerHTML = history.length
      ? `<div class="thread-meta-bar">
          <span class="muted-xs">${history.length} ${history.length === 1 ? "update" : "updates"}</span>
        </div>
        <div class="tl-stream">${history
          .map((h, idx) => {
            const meta = historyNodeMeta(h);
            const toTone = historyToneClass(h.to);
            const hasDiff = Boolean(h.from || h.to);
            return `<div class="tl-row" style="animation-delay:${Math.min(idx, 12) * 22}ms">
              <div class="tl-node ${meta.tone}">${meta.svg}</div>
              <div class="tl-card">
                <div class="tl-top">
                  <span class="tl-actor-line"><strong>${esc(h.by || "System")}</strong> <span class="tl-field-pill">· ${esc(h.field || "Update")}</span></span>
                  <span class="muted-xs">${esc(formatRelativeTime(h.at))}</span>
                </div>
                ${hasDiff
                  ? `<div class="tl-diff">
                      ${h.from ? `<span class="tl-chip tl-from">${esc(h.from)}</span>` : ""}
                      ${h.from && h.to ? '<span class="muted-xs">→</span>' : ""}
                      ${h.to ? `<span class="tl-chip tl-to ${toTone}">${esc(h.to)}</span>` : ""}
                    </div>`
                  : ""}
              </div>
            </div>`;
          })
          .join("")}</div>`
      : renderEmptyState("No updates yet");
  }

  requestAnimationFrame(() => {
    if (activeTab) positionGlide(els.detailSubtabs, els.detailGlide, activeTab);
  });
}

async function openStory(
  key,
  pushHistory = true,
  initialSubtab = "overview",
  focusComment = false,
  { fresh = false } = {}
) {
  state.currentStoryKey = key;
  state.detailSubtab = initialSubtab;
  els.detailKey.textContent = key;
  syncAiBadgeEl(els.detailAiBadge, null, "ai-tag");
  els.detailView.style.transition = "";
  els.detailView.style.transform = "";
  els.detailView.classList.remove("hidden");
  els.detailScroll.scrollTop = 0;

  for (const b of els.detailSubtabs.querySelectorAll(".g-tab")) {
    b.classList.toggle("active", b.dataset.subtab === initialSubtab);
  }
  requestAnimationFrame(positionAllGlides);

  if (pushHistory) {
    history.pushState({ story: key }, "", `#${encodeURIComponent(key)}`);
  }

  const cached = !fresh && storyDetailCache.get(key);
  if (cached && Date.now() - cached.ts < CACHE_TTL_STORIES) {
    state.currentStoryData = cached.data;
    syncAiBadgeEl(els.detailAiBadge, cached.data.aiApproval, "ai-tag");
    renderStoryDetailSubtab();
    if (focusComment) {
      setTimeout(() => els.commentInput?.focus(), 200);
    }
    return;
  }

  els.detailContent.innerHTML = renderSkeletonDetail();

  try {
    const s = await apiGetCached(`/api/stories/${encodeURIComponent(key)}`, {
      ttlMs: CACHE_TTL_STORIES,
      fresh,
    });
    storyDetailCache.set(key, { data: s, ts: Date.now() });
    if (state.currentStoryKey !== key) return;
    state.currentStoryData = s;
    syncAiBadgeEl(els.detailAiBadge, s.aiApproval, "ai-tag");
    renderStoryDetailSubtab();
    if (focusComment) {
      setTimeout(() => els.commentInput?.focus(), 200);
    }
  } catch (err) {
    if (state.currentStoryKey !== key) return;
    if (err.message !== "Unauthorized") {
      els.detailContent.innerHTML = renderEmptyState(err.message);
    }
  }
}

function closeDetailView() {
  state.currentStoryKey = null;
  state.currentStoryData = null;
  els.detailView.classList.add("hidden");
  els.detailView.style.transition = "";
  els.detailView.style.transform = "";
}

function closeCreateModal() {
  els.createModal.classList.add("hidden");
  els.createSheet.style.transition = "";
  els.createSheet.style.transform = "";
}

function findStorySnapshot(key) {
  return (
    state.allProjectStories.find((s) => s.number === key) ||
    state.myOpenStories.find((s) => s.number === key) ||
    state.storiesFeedRaw.find((s) => s.number === key) ||
    (state.currentStoryData?.number === key ? state.currentStoryData : null) ||
    storyDetailCache.get(key)?.data ||
    null
  );
}

function rerenderPatchedViews(key, skipListEls = null) {
  updateHeroAndCounts(skipListEls);
  if (state.tab === "dashboard") renderDashboard({ animate: false });
  if (state.tab === "board" && !skipListEls?.has(els.boardList)) renderBoard();
  if (state.tab === "stories" && !skipListEls?.has(els.storiesList)) {
    const canFilterLocally =
      state.isCompleteProjectSnapshot &&
      state.snapshotProjectId === state.projectId &&
      !state.query;
    if (canFilterLocally) {
      renderStoriesFeed();
    } else {
      renderSortedStoriesList();
    }
  }
  if (state.tab === "profile") loadProfileStats();
  if (state.currentStoryKey === key && !els.detailView.classList.contains("hidden")) {
    renderStoryDetailSubtab();
  }
  if (state.triageStoryKey === key && !els.triageModal?.classList.contains("hidden")) {
    renderTriageModal();
  }
}

function applyStoryPatchLocally(key, patch) {
  const snap = findStorySnapshot(key);
  const prevStatus = snap?.status;
  const inMyOpen = state.myOpenStories.some((s) => s.number === key);
  const wasMine = Boolean(inMyOpen || (snap && isCreatedByMe(snap)));

  state.allProjectStories = state.allProjectStories.map((s) =>
    s.number === key ? { ...s, ...patch } : s
  );
  if (Array.isArray(state.allReviewFallback)) {
    if (patch.status !== undefined && patch.status !== "In Review") {
      state.allReviewFallback = state.allReviewFallback.filter((s) => s.number !== key);
    } else if (patch.status === "In Review" && !state.allReviewFallback.some((s) => s.number === key) && snap) {
      state.allReviewFallback = [{ ...snap, ...patch }, ...state.allReviewFallback];
    } else {
      state.allReviewFallback = state.allReviewFallback.map((s) =>
        s.number === key ? { ...s, ...patch } : s
      );
    }
  }
  if (patch.status !== undefined && willLeaveList(els.storiesList, patch)) {
    state.storiesFeedRaw = state.storiesFeedRaw.filter((s) => s.number !== key);
  } else {
    state.storiesFeedRaw = state.storiesFeedRaw.map((s) =>
      s.number === key ? { ...s, ...patch } : s
    );
  }

  if (patch.status !== undefined) {
    if (patch.status === "Done") {
      if (inMyOpen) {
        state.myOpenStories = state.myOpenStories.filter((s) => s.number !== key);
      }
      if (wasMine && prevStatus !== "Done") {
        state.myDoneTotal = Math.max(0, state.myDoneTotal + 1);
      }
    } else {
      if (inMyOpen) {
        state.myOpenStories = state.myOpenStories.map((s) =>
          s.number === key ? { ...s, ...patch } : s
        );
      } else if (wasMine && snap) {
        state.myOpenStories = [{ ...snap, ...patch }, ...state.myOpenStories];
      }
      if (wasMine && prevStatus === "Done") {
        state.myDoneTotal = Math.max(0, state.myDoneTotal - 1);
      }
    }
  } else if (inMyOpen) {
    state.myOpenStories = state.myOpenStories.map((s) =>
      s.number === key ? { ...s, ...patch } : s
    );
  }

  if (state.currentStoryData?.number === key) {
    state.currentStoryData = { ...state.currentStoryData, ...patch };
  }
  const detailEntry = storyDetailCache.get(key);
  if (detailEntry) {
    storyDetailCache.set(key, {
      data: { ...detailEntry.data, ...patch },
      ts: Date.now(),
    });
  }
}

function findVisibleWrapsForKey(key) {
  const wraps = [];
  for (const listEl of [els.homeReviewList, els.homeOverdueList, els.boardList, els.storiesList]) {
    if (!listEl) continue;
    const page = listEl.closest(".tab-page");
    if (page && page.classList.contains("hidden")) continue;
    const strip = listEl.querySelector(`.story-strip[data-key="${CSS.escape(key)}"]`);
    const wrap = strip?.closest(".swipe-wrap");
    if (wrap) wraps.push({ listEl, wrap });
  }
  return wraps;
}

function willLeaveList(listEl, patch) {
  if (patch.status === undefined) return false;
  if (listEl === els.homeOverdueList && patch.status === "Done") return true;
  if (listEl === els.homeReviewList && patch.status !== "In Review") return true;
  if (listEl === els.boardList && patch.status !== state.boardCol) return true;
  if (listEl === els.storiesList) {
    if (state.filter === "Done") return patch.status !== "Done";
    if (STATUSES.includes(state.filter)) return patch.status !== state.filter;
    if (["open", "overdue", "mine-assigned", "Issue", "ai-waiting", "ai-approved"].includes(state.filter)) {
      return patch.status === "Done";
    }
  }
  return false;
}

function pulseUpdatedRows(key) {
  for (const { wrap } of findVisibleWrapsForKey(key)) {
    wrap.classList.remove("row-status-pop");
    void wrap.offsetWidth;
    wrap.classList.add("row-status-pop");
  }
}

function pulseDetailHero() {
  const hero = els.detailContent?.querySelector(".detail-hero-card");
  if (!hero) return;
  hero.classList.remove("detail-celebrate");
  void hero.offsetWidth;
  hero.classList.add("detail-celebrate");
}

function serverPatchDiffers(serverStory, patch) {
  if (!serverStory) return false;
  for (const [k, v] of Object.entries(patch)) {
    if (serverStory[k] !== undefined && serverStory[k] !== v) return true;
  }
  return false;
}

async function runCelebrateThenVanish(leaving, statusLabel) {
  if (!leaving.length) return;
  const badgeText = statusLabel === "Done" ? "✓ Done" : statusLabel || "Updated";

  // Phase 1: visible celebration pulse + badge stamp (clear any edge inline transform first)
  for (const { wrap } of leaving) {
    edgeStyleCache.delete(wrap);
    wrap.style.transform = "";
    wrap.style.opacity = "";
    wrap.classList.remove("row-status-pop", "row-vanishing");
    wrap.classList.add("row-celebrating");
    if (!wrap.querySelector(".row-celebrate-badge")) {
      const badge = document.createElement("span");
      badge.className = "row-celebrate-badge";
      badge.textContent = badgeText;
      wrap.appendChild(badge);
    }
  }
  await new Promise((r) => setTimeout(r, 320));

  // Phase 2: smooth slide-out + height collapse
  for (const { wrap } of leaving) {
    wrap.style.maxHeight = `${wrap.offsetHeight}px`;
    void wrap.offsetHeight;
    wrap.classList.remove("row-celebrating");
    wrap.querySelector(".row-celebrate-badge")?.remove();
    wrap.classList.add("row-vanishing");
  }
  await new Promise((r) => setTimeout(r, 300));
}

async function patchStoryInPlace(key, patch, { toastMsg = "" } = {}) {
  const prevAll = state.allProjectStories.map((s) => ({ ...s }));
  const prevMyOpen = state.myOpenStories.map((s) => ({ ...s }));
  const prevMyDone = state.myDoneTotal;
  const prevFeedRaw = state.storiesFeedRaw.map((s) => ({ ...s }));
  const prevCurrent = state.currentStoryData ? { ...state.currentStoryData } : null;
  const prevDetail = storyDetailCache.get(key);
  const prevDetailClone = prevDetail ? { data: { ...prevDetail.data }, ts: prevDetail.ts } : null;

  const leaving = !reducedMotionQuery?.matches
    ? findVisibleWrapsForKey(key).filter(({ listEl }) => willLeaveList(listEl, patch))
    : [];

  applyStoryPatchLocally(key, patch);
  haptic(12);
  if (toastMsg) showToast(toastMsg, "ok");

  let animPromise = Promise.resolve();
  if (leaving.length > 0) {
    const skipListEls = new Set(leaving.map((l) => l.listEl));
    rerenderPatchedViews(key, skipListEls);
    if (patch.status !== undefined || patch.priority !== undefined) {
      pulseDetailHero();
      for (const { listEl, wrap } of findVisibleWrapsForKey(key)) {
        if (!skipListEls.has(listEl)) {
          wrap.classList.remove("row-status-pop");
          void wrap.offsetWidth;
          wrap.classList.add("row-status-pop");
        }
      }
    }
    animPromise = runCelebrateThenVanish(leaving, patch.status);
  } else {
    rerenderPatchedViews(key);
    if (patch.status !== undefined || patch.priority !== undefined) {
      pulseUpdatedRows(key);
      pulseDetailHero();
    }
  }

  try {
    const [res] = await Promise.all([
      api(`/api/stories/${encodeURIComponent(key)}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      }),
      animPromise,
    ]);
    invalidateStoryListCaches();
    const serverStory = res?.story || (res?.number ? res : null);
    if (serverStory) {
      applyStoryPatchLocally(key, serverStory);
    }
    // Only re-render remaining lists immediately if cards actually vanished or server returned extra changes
    if (leaving.length > 0 || serverPatchDiffers(serverStory, patch)) {
      rerenderPatchedViews(key);
    }
    return true;
  } catch (err) {
    await animPromise;
    state.allProjectStories = prevAll;
    state.myOpenStories = prevMyOpen;
    state.myDoneTotal = prevMyDone;
    state.storiesFeedRaw = prevFeedRaw;
    state.currentStoryData = prevCurrent;
    if (prevDetailClone) {
      storyDetailCache.set(key, prevDetailClone);
    } else {
      storyDetailCache.delete(key);
    }
    rerenderPatchedViews(key);
    showToast(err.message, "error");
    return false;
  }
}

function quickChangeStoryStatus(key, nextStatus) {
  return patchStoryInPlace(key, { status: nextStatus }, { toastMsg: `${key} → ${nextStatus}` });
}

function renderTriageModal() {
  const key = state.triageStoryKey;
  if (!key) return;
  const s = findStorySnapshot(key);
  if (!s) return;

  els.triageKey.textContent = s.number;
  syncAiBadgeEl(els.triageAiBadge, s.aiApproval, "ai-tag");
  els.triageTitle.textContent = s.title || "—";

  els.triageStatusList.innerHTML = STATUSES.map(
    (st) =>
      `<button type="button" class="triage-pill pressable ${st === s.status ? "active" : ""}" data-triage-status="${esc(st)}">${esc(st)}</button>`
  ).join("");

  const curPri = s.priority || "";
  els.triagePriorityList.innerHTML = EDIT_PRIORITY_OPTIONS.map(
    (opt) =>
      `<button type="button" class="triage-pill pressable ${opt.value === curPri ? "active" : ""}" data-triage-priority="${esc(opt.value)}">${esc(opt.label)}</button>`
  ).join("");
}

function openTriageModal(key) {
  if (!key || !findStorySnapshot(key)) return;
  state.triageStoryKey = key;
  renderTriageModal();
  els.triageSheet.style.transition = "";
  els.triageSheet.style.transform = "";
  els.triageModal.classList.remove("hidden");
  haptic(8);
}

function closeTriageModal() {
  state.triageStoryKey = null;
  els.triageModal.classList.add("hidden");
  els.triageSheet.style.transition = "";
  els.triageSheet.style.transform = "";
}

function initStripSwipeGestures() {
  let track = null;

  document.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      if (e.target.closest("[data-triage-key]")) return;
      const strip = e.target.closest(".story-strip");
      if (!strip) return;
      const t = e.touches[0];
      if (t.clientX < 24 || t.clientX > window.innerWidth - 24) return;
      const wrap = strip.closest(".swipe-wrap");
      track = {
        wrap,
        strip,
        bg: wrap?.querySelector(".swipe-bg"),
        leftBg: wrap?.querySelector(".swipe-bg-left"),
        rightBg: wrap?.querySelector(".swipe-bg-right"),
        isDone: strip.dataset.status === "Done",
        startX: t.clientX,
        startY: t.clientY,
        dx: 0,
        mode: "pending",
        hapticFired: false,
      };
      strip.style.transition = "none";
    },
    { passive: true }
  );

  document.addEventListener(
    "touchmove",
    (e) => {
      if (!track || track.mode === "cancelled") return;
      const t = e.touches[0];
      if (!t) return;
      const rawDx = t.clientX - track.startX;
      const rawDy = t.clientY - track.startY;

      if (track.mode === "pending") {
        if (Math.abs(rawDx) < 8 && Math.abs(rawDy) < 8) return;
        if (Math.abs(rawDy) > Math.abs(rawDx)) {
          track.mode = "cancelled";
          track.strip.style.transition = "";
          return;
        }
        track.mode = "horizontal";
        track.wrap?.classList.add("is-swiping");
      }

      e.preventDefault();
      let dx = rawDx;
      if (rawDx > 72) {
        dx = Math.min(124, 72 + (rawDx - 72) * 0.35);
      } else if (rawDx < -72) {
        dx = -Math.min(124, 72 + (Math.abs(rawDx) - 72) * 0.35);
      }

      track.dx = dx;
      track.strip.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;

      const progress = Math.min(1, Math.abs(dx) / 72);
      track.wrap?.style.setProperty("--swipe-p", progress.toFixed(3));
      track.wrap?.classList.toggle("swiping-right", dx > 0);
      track.wrap?.classList.toggle("swiping-left", dx < 0);

      const readyLeft = dx >= 72;
      const readyRight = dx <= -72;
      track.bg?.classList.toggle("is-ready-left", readyLeft);
      track.bg?.classList.toggle("is-ready-right", readyRight);

      if (track.leftBg) {
        track.leftBg.style.opacity = dx > 0 ? String(progress) : "0";
        track.leftBg.textContent = readyLeft
          ? track.isDone
            ? "Release to reopen"
            : "Release for Done"
          : track.isDone
            ? "↻ Reopen"
            : "✓ Done";
      }
      if (track.rightBg) {
        track.rightBg.style.opacity = dx < 0 ? String(progress) : "0";
        track.rightBg.textContent = readyRight ? "Release to reply" : "💬 Reply";
      }

      if (readyLeft || readyRight) {
        if (!track.hapticFired) {
          track.hapticFired = true;
          haptic(12);
        }
      } else {
        track.hapticFired = false;
      }
    },
    { passive: false }
  );

  const finishSwipe = () => {
    if (!track) return;
    const cur = track;
    track = null;

    if (cur.mode !== "horizontal") {
      cur.strip.style.transition = "";
      cur.wrap?.classList.remove("is-swiping", "swiping-right", "swiping-left");
      cur.wrap?.style.removeProperty("--swipe-p");
      return;
    }

    lastSwipeAt = Date.now();
    const key = cur.strip.dataset.key;
    const triggeredDone = cur.dx >= 72 && Boolean(key);

    cur.strip.style.transition = triggeredDone
      ? "transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)"
      : "transform 0.26s cubic-bezier(0.2, 1.12, 0.3, 1)";
    cur.strip.style.transform = "translate3d(0, 0, 0)";
    cur.bg?.classList.remove("is-ready-left", "is-ready-right");
    if (triggeredDone) {
      // Clear swipe drag backdrop immediately so Celebrate -> Vanish stands out crisply
      cur.wrap?.classList.remove("is-swiping", "swiping-right", "swiping-left");
      cur.wrap?.style.removeProperty("--swipe-p");
    } else {
      setTimeout(() => {
        cur.wrap?.classList.remove("is-swiping", "swiping-right", "swiping-left");
        cur.wrap?.style.removeProperty("--swipe-p");
      }, 240);
    }
    if (cur.leftBg) {
      cur.leftBg.style.opacity = "0";
      cur.leftBg.textContent = cur.isDone ? "↻ Reopen" : "✓ Done";
    }
    if (cur.rightBg) {
      cur.rightBg.style.opacity = "0";
      cur.rightBg.textContent = "💬 Reply";
    }

    if (!key) return;

    if (triggeredDone) {
      const targetStatus = cur.isDone ? "In Review" : "Done";
      quickChangeStoryStatus(key, targetStatus);
    } else if (cur.dx <= -72) {
      openStory(key, true, "comments", true);
    }
  };

  document.addEventListener("touchend", finishSwipe, { passive: true });
  document.addEventListener("touchcancel", finishSwipe, { passive: true });
}

function initPullToRefresh() {
  let ptr = null;

  els.shellView.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      if (
        !els.detailView.classList.contains("hidden") ||
        !els.createModal.classList.contains("hidden") ||
        !els.triageModal?.classList.contains("hidden") ||
        !els.pickerModal?.classList.contains("hidden") ||
        !els.projProfileModal?.classList.contains("hidden")
      ) {
        return;
      }
      if (window.scrollY > 1) return;
      const t = e.touches[0];
      ptr = { startX: t.clientX, startY: t.clientY, pull: 0, active: false, hit: false };
    },
    { passive: true }
  );

  els.shellView.addEventListener(
    "touchmove",
    (e) => {
      if (!ptr) return;
      if (window.scrollY > 1) {
        ptr = null;
        return;
      }
      const t = e.touches[0];
      if (!t) return;
      const dy = t.clientY - ptr.startY;
      const dx = t.clientX - ptr.startX;

      if (!ptr.active) {
        if (dy > 10 && dy > Math.abs(dx) * 1.4) {
          ptr.active = true;
          els.ptrIndicator.style.transition = "none";
        } else if (Math.abs(dx) > 12 || dy < -6) {
          ptr = null;
          return;
        } else {
          return;
        }
      }

      e.preventDefault();
      const dist = Math.min(96, dy * 0.52);
      ptr.pull = dist;
      els.ptrIndicator.style.opacity = String(Math.min(1, dist / 44));
      els.ptrIndicator.style.transform = `translate(-50%, ${-46 + dist}px)`;

      if (dist >= 64) {
        els.ptrText.textContent = "Release to sync";
        els.ptrSvg.style.transform = "rotate(180deg)";
        if (!ptr.hit) {
          ptr.hit = true;
          haptic(10);
        }
      } else {
        els.ptrText.textContent = "Pull to sync";
        els.ptrSvg.style.transform = "rotate(0deg)";
        ptr.hit = false;
      }
    },
    { passive: false }
  );

  const finishPtr = async () => {
    if (!ptr) return;
    const cur = ptr;
    ptr = null;
    els.ptrIndicator.style.transition = "";

    if (!cur.active) return;

    if (cur.pull >= 64) {
      els.ptrText.textContent = "Syncing...";
      els.ptrSvg.classList.add("spinning");
      els.ptrIndicator.style.opacity = "1";
      els.ptrIndicator.style.transform = "translate(-50%, 12px)";
      await refreshDashboardData({ projectId: state.projectId, fresh: true });
      els.ptrSvg.classList.remove("spinning");
    }

    els.ptrSvg.style.transform = "rotate(0deg)";
    els.ptrIndicator.style.opacity = "0";
    els.ptrIndicator.style.transform = "translate(-50%, -60px)";
  };

  els.shellView.addEventListener("touchend", finishPtr, { passive: true });
  els.shellView.addEventListener("touchcancel", finishPtr, { passive: true });
}

function attachVerticalDismiss({ handleEl, sheetEl, threshold, onDismiss }) {
  if (!handleEl || !sheetEl) return;
  let drag = null;

  handleEl.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      if (e.target.closest("button")) return;
      drag = { startY: e.touches[0].clientY, dy: 0 };
      sheetEl.style.transition = "none";
    },
    { passive: true }
  );

  handleEl.addEventListener(
    "touchmove",
    (e) => {
      if (!drag) return;
      e.preventDefault();
      drag.dy = Math.max(0, e.touches[0].clientY - drag.startY);
      sheetEl.style.transform = `translate3d(0, ${drag.dy}px, 0)`;
    },
    { passive: false }
  );

  const endDrag = () => {
    if (!drag) return;
    const { dy } = drag;
    drag = null;
    sheetEl.style.transition = "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)";
    if (dy >= threshold) {
      haptic(8);
      sheetEl.style.transform = "translate3d(0, 100%, 0)";
      setTimeout(() => onDismiss(), 190);
    } else {
      sheetEl.style.transform = "translate3d(0, 0, 0)";
    }
  };

  handleEl.addEventListener("touchend", endDrag, { passive: true });
  handleEl.addEventListener("touchcancel", endDrag, { passive: true });
}

function syncSearchFilterControls() {
  for (const c of els.filterChips.querySelectorAll(".f-chip")) {
    const active = c.dataset.filter === state.filter;
    c.classList.toggle("active", active);
    if (active) c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
  const showMine = state.onlyMine && state.filter !== "mine-assigned";
  els.mineOnlyToggle?.classList.toggle("active", showMine);
  els.mineOnlyToggle?.classList.toggle("hidden", state.filter === "mine-assigned");
}

function jumpToFilter(filter, onlyMine = null) {
  state.filter = filter;
  localStorage.setItem("s0_filter", state.filter);
  if (onlyMine !== null) {
    state.onlyMine = Boolean(onlyMine);
    localStorage.setItem("s0_only_mine", String(state.onlyMine));
  }
  syncSearchFilterControls();
  switchTab("stories");
}

let activePicker = null;

function closeOptionPicker() {
  activePicker = null;
  els.pickerModal.classList.add("hidden");
  els.pickerSheet.style.transition = "";
  els.pickerSheet.style.transform = "";
  els.pickerSearch.value = "";
}

function renderPickerOptions(filterText = "") {
  if (!activePicker) return;
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? activePicker.options.filter(
        (o) => o.label.toLowerCase().includes(q) || (o.key && o.key.toLowerCase().includes(q))
      )
    : activePicker.options;

  if (!filtered.length) {
    els.pickerList.innerHTML = renderEmptyState("No matches");
    return;
  }

  els.pickerList.innerHTML = filtered
    .map((opt) => {
      const isAct = String(opt.value) === String(activePicker.selectedValue);
      let badgeHtml = opt.key ? `<span class="picker-opt-key">${esc(opt.key)}</span>` : "";
      if (opt.project) {
        const prof = getProjectProfile(opt.project);
        badgeHtml = `<span class="msg-ava picker-opt-ava ${projectAvatarClasses(prof)}"${projectAvatarStyleAttr(prof)}>${renderProjectAvatarInner(prof)}</span>`;
      }
      return `<button type="button" class="picker-opt pressable ${isAct ? "active" : ""}" data-val="${esc(opt.value)}">
        <span class="picker-opt-main">
          ${badgeHtml}
          <span class="picker-opt-label">${esc(opt.label)}</span>
        </span>
        ${isAct ? '<span class="picker-opt-check">✓</span>' : ""}
      </button>`;
    })
    .join("");
}

function openOptionPicker({ title, options, selectedValue, searchable = false, onSelect }) {
  activePicker = { options, selectedValue: String(selectedValue ?? ""), onSelect };
  els.pickerTitle.textContent = title || "Select";
  const showSearch = searchable || options.length > 6;
  els.pickerSearchWrap.classList.toggle("hidden", !showSearch);
  els.pickerSearch.value = "";
  els.pickerSheet.style.transition = "";
  els.pickerSheet.style.transform = "";
  renderPickerOptions("");
  els.pickerModal.classList.remove("hidden");
  requestAnimationFrame(() => {
    const activeEl = els.pickerList.querySelector(".picker-opt.active");
    activeEl?.scrollIntoView({ block: "nearest" });
  });
}

function initBottomNavScrub() {
  const navTabs = Array.from(els.bottomNav.querySelectorAll(".nav-item"));
  if (!navTabs.length) return;
  let pointerId = null;
  let startX = 0;
  let activeIdx = 0;

  const indexFromClientX = (clientX) => {
    const rect = els.bottomNav.getBoundingClientRect();
    const rel = Math.max(0, Math.min(rect.width - 1, clientX - rect.left));
    return Math.min(navTabs.length - 1, Math.floor((rel / rect.width) * navTabs.length));
  };

  const movePillToClientX = (clientX) => {
    const rect = els.bottomNav.getBoundingClientRect();
    const slotW = navTabs[0].offsetWidth;
    const minLeft = navTabs[0].offsetLeft;
    const maxLeft = navTabs[navTabs.length - 1].offsetLeft;
    const left = Math.max(minLeft, Math.min(maxLeft, clientX - rect.left - slotW / 2));
    els.navGlide.style.width = `${slotW}px`;
    els.navGlide.style.transform = `translateX(${left}px) scale(1.03)`;
  };

  els.bottomNav.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    pointerId = e.pointerId;
    startX = e.clientX;
    isNavDragging = false;
    activeIdx = navTabs.findIndex((n) => n.classList.contains("active"));
  });

  els.bottomNav.addEventListener("pointermove", (e) => {
    if (pointerId !== e.pointerId) return;
    if (!isNavDragging) {
      if (Math.abs(e.clientX - startX) < 7) return;
      isNavDragging = true;
      els.navGlide.classList.add("dragging");
      try {
        els.bottomNav.setPointerCapture(pointerId);
      } catch {
        // ignore
      }
    }
    movePillToClientX(e.clientX);
    const idx = indexFromClientX(e.clientX);
    if (idx !== activeIdx) {
      activeIdx = idx;
      haptic(8);
      switchTab(navTabs[idx].dataset.tab);
    }
  });

  const endScrub = (e) => {
    if (pointerId !== e.pointerId) return;
    pointerId = null;
    if (!isNavDragging) return;
    isNavDragging = false;
    navDragEndedAt = Date.now();
    els.navGlide.classList.remove("dragging");
    requestAnimationFrame(positionAllGlides);
  };

  els.bottomNav.addEventListener("pointerup", endScrub);
  els.bottomNav.addEventListener("pointercancel", endScrub);
}

function initFocusSwipeToggle() {
  const toggle = els.focusScopeToggle;
  const glide = els.focusScopeGlide;
  if (toggle && glide) {
    const opts = Array.from(toggle.querySelectorAll(".scope-opt"));
    let pointerId = null;
    let startX = 0;
    let lastScope = state.focusScope;

    const scopeFromClientX = (clientX) => {
      const rect = toggle.getBoundingClientRect();
      return clientX >= rect.left + rect.width / 2 ? "all" : "mine";
    };

    const moveGlideToClientX = (clientX) => {
      if (!opts.length) return;
      const rect = toggle.getBoundingClientRect();
      const slotW = opts[0].offsetWidth;
      const minLeft = opts[0].offsetLeft;
      const maxLeft = opts[opts.length - 1].offsetLeft;
      const left = Math.max(minLeft, Math.min(maxLeft, clientX - rect.left - slotW / 2));
      glide.style.width = `${slotW}px`;
      glide.style.transform = `translateX(${left}px)`;
    };

    toggle.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      lastScope = state.focusScope;
      isScopeDragging = false;
    });

    toggle.addEventListener("pointermove", (e) => {
      if (pointerId !== e.pointerId) return;
      if (!isScopeDragging) {
        if (Math.abs(e.clientX - startX) < 6) return;
        isScopeDragging = true;
        glide.classList.add("dragging");
        try {
          toggle.setPointerCapture(pointerId);
        } catch {
          // ignore
        }
      }
      moveGlideToClientX(e.clientX);
      const next = scopeFromClientX(e.clientX);
      if (next !== lastScope) {
        lastScope = next;
        haptic(8);
        setFocusScope(next, { animate: true });
      }
    });

    const endScrub = (e) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (!isScopeDragging) return;
      isScopeDragging = false;
      scopeDragEndedAt = Date.now();
      glide.classList.remove("dragging");
      requestAnimationFrame(positionAllGlides);
    };

    toggle.addEventListener("pointerup", endScrub);
    toggle.addEventListener("pointercancel", endScrub);

    toggle.addEventListener("click", (e) => {
      if (Date.now() - scopeDragEndedAt < 250) return;
      const btn = e.target.closest(".scope-opt");
      if (!btn?.dataset.scope) return;
      haptic(8);
      setFocusScope(btn.dataset.scope, { animate: true });
    });
  }

  const hero = els.heroCard;
  if (hero) {
    let heroTrack = null;

    hero.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        if (e.target.closest("button")) return;
        const t = e.touches[0];
        if (t.clientX < 20 || t.clientX > window.innerWidth - 20) return;
        heroTrack = { startX: t.clientX, startY: t.clientY, dx: 0, mode: "pending" };
        hero.style.transition = "none";
      },
      { passive: true }
    );

    hero.addEventListener(
      "touchmove",
      (e) => {
        if (!heroTrack || heroTrack.mode === "cancelled") return;
        const t = e.touches[0];
        if (!t) return;
        const rawDx = t.clientX - heroTrack.startX;
        const rawDy = t.clientY - heroTrack.startY;
        if (heroTrack.mode === "pending") {
          if (Math.abs(rawDx) < 10 && Math.abs(rawDy) < 10) return;
          if (Math.abs(rawDy) > Math.abs(rawDx)) {
            heroTrack.mode = "cancelled";
            hero.style.transition = "";
            return;
          }
          heroTrack.mode = "horizontal";
        }
        e.preventDefault();
        heroTrack.dx = Math.max(-110, Math.min(110, rawDx));
        if (!reducedMotionQuery?.matches) {
          hero.style.transform = `translate3d(${(heroTrack.dx * 0.24).toFixed(1)}px, 0, 0)`;
        }
      },
      { passive: false }
    );

    const endHeroSwipe = () => {
      if (!heroTrack) return;
      const cur = heroTrack;
      heroTrack = null;
      hero.style.transition = "";
      hero.style.transform = "";
      if (cur.mode !== "horizontal") return;
      if (cur.dx <= -42 && state.focusScope !== "all") {
        haptic(10);
        setFocusScope("all", { animate: true });
      } else if (cur.dx >= 42 && state.focusScope !== "mine") {
        haptic(10);
        setFocusScope("mine", { animate: true });
      }
    };

    hero.addEventListener("touchend", endHeroSwipe, { passive: true });
    hero.addEventListener("touchcancel", endHeroSwipe, { passive: true });
  }

  els.heroScopeDots?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-scope-dot]");
    if (!dot) return;
    e.stopPropagation();
    haptic(8);
    setFocusScope(dot.dataset.scopeDot, { animate: true });
  });
}

for (const item of els.navItems) {
  item.addEventListener("click", () => {
    if (Date.now() - navDragEndedAt < 250) return;
    switchTab(item.dataset.tab);
  });
}

els.kpiGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".stub-stat");
  if (btn?.dataset.jump) jumpToFilter(btn.dataset.jump, state.focusScope === "mine");
});

els.heroAiWaitingPill?.addEventListener("click", (e) => {
  e.stopPropagation();
  jumpToFilter("ai-waiting", aiWaitingJumpMine);
});

els.heroOverduePill.addEventListener("click", (e) => {
  e.stopPropagation();
  jumpToFilter("overdue", state.focusScope === "mine");
});

els.heroSticker.addEventListener("click", (e) => {
  e.stopPropagation();
  jumpToFilter("In Review", state.focusScope === "mine");
});

els.jumpInReview.addEventListener("click", () => jumpToFilter("In Review", state.focusScope === "mine"));
els.jumpOverdue.addEventListener("click", () => jumpToFilter("overdue", true));

els.dashContent?.addEventListener("click", (e) => {
  const jumpBtn = e.target.closest("[data-dash-jump]");
  if (jumpBtn) {
    haptic(6);
    jumpToFilter(jumpBtn.dataset.dashJump, false);
    return;
  }
  const openBtn = e.target.closest("[data-open-key]");
  if (openBtn) {
    haptic(6);
    openStory(openBtn.dataset.openKey, true);
    return;
  }
  const repBtn = e.target.closest("[data-rep-toggle]");
  if (repBtn) {
    const name = repBtn.dataset.repToggle;
    const card = repBtn.closest(".dash-rep-card");
    if (!name || !card) return;
    haptic(4);
    if (expandedDashboardReporters.has(name)) {
      expandedDashboardReporters.delete(name);
      card.classList.remove("is-open");
      repBtn.setAttribute("aria-expanded", "false");
    } else {
      expandedDashboardReporters.add(name);
      card.classList.add("is-open");
      repBtn.setAttribute("aria-expanded", "true");
    }
  }
});

els.projectPickerBtn.addEventListener("click", () => {
  openOptionPicker({
    title: "Switch Project",
    options: getProjectPickerOptions(true),
    selectedValue: state.projectId,
    searchable: true,
    onSelect: (opt) => {
      state.projectId = opt.value;
      localStorage.setItem("s0_project", state.projectId);
      updateProjectTriggers();
      if (state.tab === "dashboard") renderDashboardSkeleton();
      renderSkeletonStrips(els.homeReviewList, 4);
      renderSkeletonStrips(els.boardList, 4);
      if (state.tab === "stories") renderSkeletonStrips(els.storiesList, 4);
      refreshDashboardData({ projectId: state.projectId });
    },
  });
});

els.pickerSearch.addEventListener("input", () => renderPickerOptions(els.pickerSearch.value));

els.pickerList.addEventListener("click", (e) => {
  const optEl = e.target.closest(".picker-opt");
  if (!optEl || !activePicker) return;
  const opt = activePicker.options.find((o) => String(o.value) === String(optEl.dataset.val));
  const cb = activePicker.onSelect;
  closeOptionPicker();
  haptic(8);
  if (opt && cb) cb(opt);
});

els.closePickerBtn.addEventListener("click", closeOptionPicker);
els.pickerModal.addEventListener("click", (e) => {
  if (e.target === els.pickerModal) closeOptionPicker();
});

els.globalRefreshBtn.addEventListener("click", () =>
  refreshDashboardData({ projectId: state.projectId, fresh: true })
);

els.boardColsNav.addEventListener("click", (e) => {
  const tab = e.target.closest(".g-tab");
  if (!tab) return;
  state.boardCol = tab.dataset.col;
  localStorage.setItem("s0_board_col", state.boardCol);
  renderBoard();
});

let searchTimer;
els.searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = els.searchInput.value.trim();
    renderStoriesFeed();
  }, 320);
});

els.filterChips.addEventListener("click", (e) => {
  const btn = e.target.closest(".f-chip");
  if (!btn) return;
  state.filter = btn.dataset.filter;
  localStorage.setItem("s0_filter", state.filter);
  syncSearchFilterControls();
  renderStoriesFeed();
});

els.mineOnlyToggle.addEventListener("click", () => {
  state.onlyMine = !state.onlyMine;
  localStorage.setItem("s0_only_mine", String(state.onlyMine));
  syncSearchFilterControls();
  renderStoriesFeed();
});

els.sortPickerBtn.addEventListener("click", () => {
  openOptionPicker({
    title: "Sort Stories",
    options: SORT_OPTIONS,
    selectedValue: state.sort,
    onSelect: (opt) => {
      state.sort = opt.value;
      localStorage.setItem("s0_sort", state.sort);
      updateSortTrigger();
      renderStoriesFeed({ sortOnly: true });
    },
  });
});

els.storiesList.addEventListener("click", (e) => {
  const clearBtn = e.target.closest("#clear-filters-btn");
  if (!clearBtn) return;
  state.filter = "open";
  state.onlyMine = false;
  state.query = "";
  if (els.searchInput) els.searchInput.value = "";
  localStorage.setItem("s0_filter", state.filter);
  localStorage.setItem("s0_only_mine", "false");
  syncSearchFilterControls();
  renderStoriesFeed();
});

document.addEventListener("click", (e) => {
  if (Date.now() - lastSwipeAt < 260) return;
  const triageBtn = e.target.closest("[data-triage-key]");
  if (triageBtn) {
    e.stopPropagation();
    openTriageModal(triageBtn.dataset.triageKey);
    return;
  }
  const strip = e.target.closest(".story-strip");
  if (strip?.dataset.key) openStory(strip.dataset.key, true);
});

els.closeTriageBtn?.addEventListener("click", closeTriageModal);
els.triageModal?.addEventListener("click", (e) => {
  if (e.target === els.triageModal) closeTriageModal();
});
els.triageStatusList?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-triage-status]");
  if (!btn || !state.triageStoryKey) return;
  const key = state.triageStoryKey;
  const nextStatus = btn.dataset.triageStatus;
  if (btn.classList.contains("active")) return;
  closeTriageModal();
  patchStoryInPlace(key, { status: nextStatus }, { toastMsg: `${key} → ${nextStatus}` });
});
els.triagePriorityList?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-triage-priority]");
  if (!btn || !state.triageStoryKey) return;
  const key = state.triageStoryKey;
  const nextPriority = btn.dataset.triagePriority;
  if (btn.classList.contains("active")) return;
  patchStoryInPlace(key, { priority: nextPriority }, { toastMsg: "Priority updated" });
});
els.triageReplyBtn?.addEventListener("click", () => {
  const key = state.triageStoryKey;
  if (!key) return;
  closeTriageModal();
  openStory(key, true, "comments", true);
});
els.triageOpenBtn?.addEventListener("click", () => {
  const key = state.triageStoryKey;
  if (!key) return;
  closeTriageModal();
  openStory(key, true, "overview", false);
});

els.detailSubtabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".g-tab");
  if (!tab) return;
  state.detailSubtab = tab.dataset.subtab;
  renderStoryDetailSubtab();
});

els.detailContent.addEventListener("click", async (e) => {
  const focusCommentBtn = e.target.closest("[data-focus-comment]");
  if (focusCommentBtn) {
    els.commentInput?.focus();
    return;
  }

  const replyBtn = e.target.closest("[data-reply-name]");
  if (replyBtn) {
    const mention = `@${replyBtn.dataset.replyName} `;
    const cur = els.commentInput.value;
    if (!cur.startsWith(mention)) {
      els.commentInput.value = `${mention}${cur}`;
    }
    els.commentInput.dispatchEvent(new Event("input"));
    els.commentInput.focus();
    return;
  }

  const priorityBtn = e.target.closest("#edit-priority-btn");
  if (priorityBtn) {
    const key = state.currentStoryKey;
    const curPri = state.currentStoryData?.priority || "";
    if (!key) return;
    openOptionPicker({
      title: "Set Priority",
      options: EDIT_PRIORITY_OPTIONS,
      selectedValue: curPri,
      onSelect: (opt) => {
        patchStoryInPlace(key, { priority: opt.value }, { toastMsg: "Priority updated" });
      },
    });
    return;
  }

  const btn = e.target.closest(".status-btn");
  if (!btn || btn.classList.contains("active")) return;
  const nextStatus = btn.dataset.status;
  const key = state.currentStoryKey;
  if (!key) return;
  btn.disabled = true;
  const ok = await patchStoryInPlace(key, { status: nextStatus }, { toastMsg: `${key} → ${nextStatus}` });
  if (!ok) btn.disabled = false;
});

els.detailContent.addEventListener("change", async (e) => {
  const key = state.currentStoryKey;
  if (!key) return;
  if (e.target.id === "edit-due") {
    patchStoryInPlace(key, { dueDate: e.target.value }, { toastMsg: "Due date updated" });
  }
});

els.quickReplies.addEventListener("click", (e) => {
  const chip = e.target.closest(".qr-chip");
  if (!chip) return;
  els.commentInput.value = chip.dataset.text;
  els.commentInput.dispatchEvent(new Event("input"));
  els.commentInput.focus();
});

els.commentInput.addEventListener("input", () => {
  els.commentInput.style.height = "auto";
  els.commentInput.style.height = `${Math.min(els.commentInput.scrollHeight, 120)}px`;
});

els.commentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = els.commentInput.value.trim();
  const key = state.currentStoryKey;
  if (!text || !key) return;

  els.commentSubmit.disabled = true;
  els.commentSubmit.textContent = "...";
  try {
    await api(`/api/stories/${encodeURIComponent(key)}/comments`, {
      method: "POST",
      body: JSON.stringify({ comment: text }),
    });
    storyDetailCache.delete(key);
    haptic(10);
    els.commentInput.value = "";
    els.commentInput.style.height = "auto";
    showToast("Comment posted");
    await openStory(key, false, "comments", false, { fresh: true });
  } catch (err) {
    showToast(err.message);
  } finally {
    els.commentSubmit.disabled = false;
    els.commentSubmit.textContent = "Post";
  }
});

els.detailRefreshBtn.addEventListener("click", async () => {
  const key = state.currentStoryKey;
  if (!key) return;
  if (detailRefreshInFlight) return detailRefreshInFlight;
  const now = Date.now();
  if (lastDetailRefreshKey === key && now - lastDetailRefreshAt < REFRESH_COOLDOWN_MS) {
    showToast("Already up to date");
    return;
  }
  lastDetailRefreshKey = key;
  lastDetailRefreshAt = now;
  els.detailRefreshBtn.classList.add("spinning");
  detailRefreshInFlight = openStory(key, false, state.detailSubtab, false, { fresh: true }).finally(() => {
    detailRefreshInFlight = null;
    els.detailRefreshBtn.classList.remove("spinning");
  });
  return detailRefreshInFlight;
});

els.backBtn.addEventListener("click", () => {
  if (history.state?.story) history.back();
  else closeDetailView();
});

window.addEventListener("popstate", () => {
  if (location.hash && location.hash.length > 1) {
    openStory(decodeURIComponent(location.hash.slice(1)), false);
  } else {
    closeDetailView();
  }
});

window.addEventListener("scroll", scheduleEdgeAnimation, { passive: true });
window.addEventListener("resize", () => {
  updateTopbarHeight();
  scheduleEdgeAnimation();
  requestAnimationFrame(positionAllGlides);
});

if (typeof ResizeObserver === "function" && els.topbar) {
  new ResizeObserver(() => {
    updateTopbarHeight();
    scheduleEdgeAnimation();
  }).observe(els.topbar);
}

els.fabCreate.addEventListener("click", () => {
  if (state.projectId !== "all" && state.projects.some((p) => String(p.id) === String(state.projectId))) {
    state.createProjectId = String(state.projectId);
  }
  updateCreateFieldLabels();
  els.createSheet.style.transition = "";
  els.createSheet.style.transform = "";
  els.createModal.classList.remove("hidden");
});

els.createProjectBtn.addEventListener("click", () => {
  openOptionPicker({
    title: "Select Project",
    options: getProjectPickerOptions(false),
    selectedValue: state.createProjectId,
    searchable: true,
    onSelect: (opt) => {
      state.createProjectId = opt.value;
      updateCreateFieldLabels();
    },
  });
});

els.createPriorityBtn.addEventListener("click", () => {
  openOptionPicker({
    title: "Select Priority",
    options: PRIORITY_OPTIONS,
    selectedValue: state.createPriority,
    onSelect: (opt) => {
      state.createPriority = opt.value;
      updateCreateFieldLabels();
    },
  });
});

els.closeCreateBtn.addEventListener("click", closeCreateModal);
els.createModal.addEventListener("click", (e) => {
  if (e.target === els.createModal) closeCreateModal();
});

els.createTypeSeg.addEventListener("click", (e) => {
  const b = e.target.closest(".seg-opt");
  if (!b) return;
  for (const x of els.createTypeSeg.querySelectorAll(".seg-opt")) x.classList.remove("active");
  b.classList.add("active");
  state.createType = b.dataset.type;
});

els.createForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = els.createTitle.value.trim();
  if (!title) return;
  els.createSubmit.disabled = true;
  els.createSubmit.textContent = "Creating...";
  try {
    const res = await api("/api/stories", {
      method: "POST",
      body: JSON.stringify({
        projectId: state.createProjectId,
        type: state.createType,
        priority: state.createPriority,
        title,
        module: els.createModule.value.trim(),
        dueDate: els.createDue.value,
        description: els.createDesc.value.trim(),
      }),
    });
    const createdKey = res.number || res.story?.number;
    invalidateStoryListCaches();
    closeCreateModal();
    els.createForm.reset();
    haptic(12);
    showToast(createdKey ? `Created ${createdKey}` : "Created");
    await refreshDashboardData({ projectId: state.projectId, fresh: true });
    if (createdKey) openStory(createdKey, true);
  } catch (err) {
    showToast(err.message);
  } finally {
    els.createSubmit.disabled = false;
    els.createSubmit.textContent = "Create";
  }
});

els.themePicker.addEventListener("click", (e) => {
  const b = e.target.closest(".seg-opt");
  if (b) applyTheme(b.dataset.theme);
});

els.projectProfilesList?.addEventListener("click", (e) => {
  const item = e.target.closest("[data-proj-profile-id]");
  if (item) openProjProfileModal(item.dataset.projProfileId);
});

els.closeProjProfileBtn?.addEventListener("click", closeProjProfileModal);
els.projProfDoneBtn?.addEventListener("click", closeProjProfileModal);
els.projProfileModal?.addEventListener("click", (e) => {
  if (e.target === els.projProfileModal) closeProjProfileModal();
});

els.projProfColors?.addEventListener("click", (e) => {
  const sw = e.target.closest("[data-proj-color]");
  if (!sw) return;
  haptic(6);
  updateEditingProjectProfile({ color: sw.dataset.projColor || "" });
});

els.projProfColors?.addEventListener("input", (e) => {
  if (e.target?.id === "proj-custom-color-input" && e.target.value) {
    updateEditingProjectProfile({ color: e.target.value });
  }
});

els.projProfLogos?.addEventListener("click", (e) => {
  const tile = e.target.closest("[data-proj-logo]");
  if (!tile) return;
  haptic(6);
  updateEditingProjectProfile({ logo: tile.dataset.projLogo || "key" });
});

els.projProfileModal?.addEventListener("click", (e) => {
  if (e.target.closest("#proj-upload-logo-btn")) {
    els.projLogoFile?.click();
    return;
  }
  if (e.target.closest("#proj-clear-photo-btn")) {
    haptic(6);
    const projId = state.editingProjectId;
    const cur = state.projectProfiles[projId] || {};
    updateEditingProjectProfile({
      customImage: "",
      logo: cur.logo === "image" ? "key" : cur.logo || "key",
    });
  }
});

els.projLogoFile?.addEventListener("change", async () => {
  const file = els.projLogoFile.files?.[0];
  els.projLogoFile.value = "";
  if (!file) return;
  try {
    const dataUrl = await resizeImageToDataUrl(file, 112);
    haptic(10);
    updateEditingProjectProfile({ customImage: dataUrl, logo: "image" });
    showToast("Project logo updated", "ok");
  } catch (err) {
    showToast(err?.message || "Could not load photo", "error");
  }
});

els.projProfResetBtn?.addEventListener("click", () => {
  if (!state.editingProjectId) return;
  delete state.projectProfiles[String(state.editingProjectId)];
  saveProjectProfiles();
  renderProjProfileEditor();
  refreshProjectProfileViews();
  haptic(8);
  showToast("Reset to default key & auto color", "ok");
});

els.forceSyncBtn.addEventListener("click", async () => {
  if ("caches" in window) {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
  }
  if ("serviceWorker" in navigator) {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map((r) => r.unregister()));
  }
  location.reload();
});

els.logoutBtn.addEventListener("click", async () => {
  clientCache.clear();
  storyDetailCache.clear();
  await fetch("/auth/logout", { method: "POST" });
  showLogin();
});

initStripSwipeGestures();
initPullToRefresh();
initBottomNavScrub();
initFocusSwipeToggle();
attachVerticalDismiss({
  handleEl: els.drawerDragZone,
  sheetEl: els.detailView,
  threshold: 105,
  onDismiss: () => {
    if (history.state?.story) history.back();
    else closeDetailView();
  },
});
attachVerticalDismiss({
  handleEl: els.createDragZone,
  sheetEl: els.createSheet,
  threshold: 95,
  onDismiss: closeCreateModal,
});
attachVerticalDismiss({
  handleEl: els.pickerDragZone,
  sheetEl: els.pickerSheet,
  threshold: 85,
  onDismiss: closeOptionPicker,
});
attachVerticalDismiss({
  handleEl: els.triageDragZone,
  sheetEl: els.triageSheet,
  threshold: 85,
  onDismiss: closeTriageModal,
});
attachVerticalDismiss({
  handleEl: els.projProfileDragZone,
  sheetEl: els.projProfileSheet,
  threshold: 85,
  onDismiss: closeProjProfileModal,
});

async function boot() {
  try {
    applyTheme(state.theme);
    updateSortTrigger();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js?v=22").catch(() => {});
    }
    setInterval(updateSyncAgeLabel, 30000);

    if (state.filter === "mine-reported") {
      state.filter = "open";
      state.onlyMine = true;
    } else if (state.filter === "mine-review") {
      state.filter = "In Review";
      state.onlyMine = true;
    }
    if (!els.filterChips.querySelector(`.f-chip[data-filter="${CSS.escape(state.filter)}"]`)) {
      state.filter = "open";
    }
    localStorage.setItem("s0_filter", state.filter);
    localStorage.setItem("s0_only_mine", String(state.onlyMine));
    syncSearchFilterControls();

    const urlParams = new URLSearchParams(location.search);
    const authErr = urlParams.get("auth_error");
    if (authErr) {
      history.replaceState(null, "", "/");
      showLogin(authErr);
      return;
    }

    const me = await apiGetCached("/api/me", { ttlMs: CACHE_TTL_META });
    if (!me.authenticated) {
      showLogin();
      return;
    }
    state.user = me.user?.user
      ? { ...me.user, id: me.user.user.id, name: me.user.user.name }
      : me.user;
    els.bootLoader?.classList.add("hidden");
    els.loginView.classList.add("hidden");
    els.shellView.classList.remove("hidden");
    updateTopbarHeight();

    if (state.tab === "dashboard") renderDashboardSkeleton();
    renderSkeletonStrips(els.homeReviewList, 4);
    renderSkeletonStrips(els.boardList, 4);
    if (state.tab === "stories") {
      renderSkeletonStrips(els.storiesList, 4);
    }

    await loadProjects();
    switchTab(state.tab, { skipFetch: true });
    requestAnimationFrame(positionAllGlides);
    await refreshDashboardData({ projectId: state.projectId });

    if (location.hash && location.hash.length > 1) {
      await openStory(decodeURIComponent(location.hash.slice(1)), false);
    }
  } catch (err) {
    showLogin(err?.message || "Failed to start app");
  }
}

boot();
