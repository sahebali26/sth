// ============================================================================
// FIREBASE & OFFICE CONFIGURATION — STH EMPLOYEE PORTAL (v11)
// ============================================================================

export const firebaseConfig = {
  apiKey: "AIzaSyAbnnb8nHSKZFAeVEXiBQqJSrPnpKPiz5Q",
  authDomain: "sth-employ-portal.firebaseapp.com",
  databaseURL: "https://sth-employ-portal-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sth-employ-portal",
  storageBucket: "sth-employ-portal.firebasestorage.app",
  messagingSenderId: "61766034104",
  appId: "1:61766034104:web:449f73248b033e46cf4a4d"
};

export const ADMIN_EMAILS = [
  "sahebtrendhouse@gmail.com"
];

export const OFFICE_CONFIG = {
  companyName: "STH Employee Portal",
  logoUrl: "https://www.sahebali.site/trendhouse/image/STH-logo.png",
  currencySymbol: "₹",
  defaultShiftStart: "10:00",
  defaultShiftEnd: "18:00",
  defaultGraceMinutes: 15,
  defaultWorkingDaysPerMonth: 26,

  // Optional GPS Location Check
  enableGpsCheck: false,
  officeLat: 26.3270,
  officeLng: 90.6950,
  allowedRadiusMeters: 150
};

// ============================================================================
// SHARED HELPER FUNCTIONS
// ============================================================================

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_API_KEY" &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID"
  );
}

export function getTodayDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function shiftDateStr(dateStr, deltaDays) {
  const [y, m, d] = (dateStr || getTodayDateStr()).split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return getTodayDateStr(dt);
}

export function getCurrentMonthStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

export function getDateRangeBounds(mode, customStart = "", customEnd = "", refMonth = "") {
  const today = getTodayDateStr();
  if (mode === "all") return { start: "1970-01-01", end: "2999-12-31" };
  if (mode === "7d") return { start: shiftDateStr(today, -6), end: today };
  if (mode === "30d") return { start: shiftDateStr(today, -29), end: today };
  if (mode === "custom" && customStart && customEnd) {
    return customStart <= customEnd ? { start: customStart, end: customEnd } : { start: customEnd, end: customStart };
  }
  // Default: "month" (selected month or current month)
  const ym = refMonth || getCurrentMonthStr();
  const [y, m] = ym.split("-").map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  return { start: `${ym}-01`, end: `${ym}-${String(lastDay).padStart(2, "0")}` };
}

export function getFriendlyDateLabel(dateStr) {
  if (!dateStr) return "Undated";
  const today = getTodayDateStr();
  const yesterday = shiftDateStr(today, -1);
  if (dateStr === today) return `Today (${dateStr})`;
  if (dateStr === yesterday) return `Yesterday (${dateStr})`;
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const formatted = new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return `${formatted} (${dateStr})`;
}

export function isDailyTaskMissed(task, todayStr = getTodayDateStr()) {
  if (!task || !task.isDailyTask) return false;
  if (task.status === "Missed" || task.locked === true) return true;
  if (task.status === "Completed" || task.archived === true) return false;
  const d = task.dailyDate || task.dueDate || "";
  return Boolean(d && d < todayStr);
}

export function formatTime12h(date = new Date()) {
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

export function formatMonthLabel(ym) {
  if (!ym || !ym.includes("-")) return "Other";
  const [y, m] = ym.split("-");
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });
}

export function formatMinutesHM(totalMins) {
  const m = Math.max(0, Math.round(Number(totalMins || 0)));
  if (m === 0) return "0m";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}

export function parseDisplayTimeToMinutes(timeStr) {
  if (!timeStr) return null;
  const s = String(timeStr).trim().toLowerCase();
  if (!s || s === "—" || s === "-" || s === "manual" || s === "not yet") return null;
  const m12 = s.match(/^(\d{1,2})\s*:\s*(\d{2})(?:\s*:\s*\d{2})?\s*(am|pm)$/);
  if (m12) {
    let h = parseInt(m12[1], 10);
    const min = parseInt(m12[2], 10);
    if (h < 1 || h > 12 || min < 0 || min > 59) return null;
    if (m12[3] === "pm" && h !== 12) h += 12;
    if (m12[3] === "am" && h === 12) h = 0;
    return h * 60 + min;
  }
  const m24 = s.match(/^(\d{1,2})\s*:\s*(\d{2})(?:\s*:\s*\d{2})?$/);
  if (m24) {
    const h = parseInt(m24[1], 10);
    const min = parseInt(m24[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  }
  return null;
}

export function computeDurationHours(checkInStr, checkOutStr) {
  const inM = parseDisplayTimeToMinutes(checkInStr);
  const outM = parseDisplayTimeToMinutes(checkOutStr);
  if (inM === null || outM === null) return null;
  let diff = outM - inM;
  if (diff < 0) diff += 24 * 60;
  return Number((diff / 60).toFixed(2));
}

export function formatHoursHM(hoursVal, checkInStr = "", checkOutStr = "") {
  let hrs = hoursVal !== null && hoursVal !== undefined && hoursVal !== "" && !isNaN(Number(hoursVal))
    ? Number(hoursVal)
    : null;
  if (hrs === null && checkInStr && checkOutStr) {
    hrs = computeDurationHours(checkInStr, checkOutStr);
  }
  if (hrs === null || isNaN(hrs)) return "—";
  return formatMinutesHM(Math.round(hrs * 60));
}

export function isUserOnline(lastSeenAt, thresholdMs = 95000) {
  if (!lastSeenAt) return false;
  const ts = new Date(lastSeenAt).getTime();
  if (Number.isNaN(ts)) return false;
  return (Date.now() - ts) <= thresholdMs;
}

export function enumerateDateRange(startStr, endStr, maxDays = 366) {
  if (!startStr || !endStr || startStr > endStr) return [];
  const [sy, sm, sd] = startStr.split("-").map(Number);
  const [ey, em, ed] = endStr.split("-").map(Number);
  const cur = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  const out = [];
  let i = 0;
  while (cur <= end && i < maxDays) {
    out.push(getTodayDateStr(cur));
    cur.setDate(cur.getDate() + 1);
    i++;
  }
  return out;
}

// Shift & Time Helpers (supports both daytime and overnight shifts)
export function parseTimeToMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return 0;
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function computeShiftHours(startHHMM, endHHMM) {
  const s = parseTimeToMinutes(startHHMM || OFFICE_CONFIG.defaultShiftStart);
  const e = parseTimeToMinutes(endHHMM || OFFICE_CONFIG.defaultShiftEnd);
  let diff = e - s;
  if (diff <= 0) diff += 24 * 60;
  return Number((diff / 60).toFixed(2));
}

export function formatHHMM12h(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return "—";
  const [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hr12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hr12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

export function formatShiftRange(startHHMM, endHHMM) {
  const s = startHHMM || OFFICE_CONFIG.defaultShiftStart;
  const e = endHHMM || OFFICE_CONFIG.defaultShiftEnd;
  const hrs = computeShiftHours(s, e);
  return `${formatHHMM12h(s)} – ${formatHHMM12h(e)} (${hrs}h)`;
}

export function computeLateMinutes(dateObj, shiftStartHHMM) {
  const startMin = parseTimeToMinutes(shiftStartHHMM || OFFICE_CONFIG.defaultShiftStart);
  const nowMin = dateObj.getHours() * 60 + dateObj.getMinutes();
  const diff = nowMin - startMin;
  return diff > 0 ? diff : 0;
}

export function formatLateDuration(mins) {
  const m = Number(mins || 0);
  if (m <= 0) return "On Time";
  if (m < 60) return `${m}m late`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h}h ${rem}m late` : `${h}h late`;
}

export function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function isAdminEmail(email) {
  if (!email) return false;
  return ADMIN_EMAILS.map((e) => e.toLowerCase().trim()).includes(email.toLowerCase().trim());
}

export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function safeUrl(url) {
  if (!url) return "";
  const trimmed = String(url).trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : "https://" + trimmed;
}

export async function withButtonLoading(btn, asyncFn) {
  if (!btn || btn.disabled) return;
  const origHtml = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add("is-loading");
  btn.innerHTML = `<span class="btn-spinner"></span><span>${btn.dataset.loadingText || btn.textContent.trim()}</span>`;
  try {
    return await asyncFn();
  } finally {
    btn.disabled = false;
    btn.classList.remove("is-loading");
    btn.innerHTML = origHtml;
  }
}
