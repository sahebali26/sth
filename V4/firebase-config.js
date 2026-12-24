// ============================================================================
// FIREBASE & OFFICE CONFIGURATION — STH EMPLOYEE PORTAL (v4 Royal Edition)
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
  lateAfter: "10:15",              // 24-hour format (10:15 AM-er por login korle Late)
  halfDayHours: 4,                 // Check-out-e 4 ghontar kom kaj hole Half-Day mark hobe
  defaultWorkingDaysPerMonth: 26,  // Fallback if an employee doesn't have custom working days set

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

export function getCurrentMonthStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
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

export function isLateNow(date = new Date()) {
  const [lateH, lateM] = OFFICE_CONFIG.lateAfter.split(":").map(Number);
  return date.getHours() * 60 + date.getMinutes() > lateH * 60 + lateM;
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

// Lightweight button spinner helper — disables button during async action with zero fake delay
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
