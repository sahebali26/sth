// ============================================================================
// FIREBASE & OFFICE CONFIGURATION — READY FOR STH EMPLOYEE PORTAL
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

// Office Rules & Salary Settings (Proyojon moto pore change korte paro)
export const OFFICE_CONFIG = {
  companyName: "STH Employee Portal",
  currencySymbol: "₹",
  lateAfter: "10:15",          // 24-hour format (10:15 AM-er por login korle Late)
  halfDayHours: 4,             // Check-out-e 4 ghontar kom kaj hole Half-Day mark hobe
  workingDaysPerMonth: 26,     // Monthly fixed salary calculate korar jonno standard working days

  // Optional GPS Location Check (Fake attendance atkabar jonno)
  // Prothome test korar jonno false rakha hoyeche.
  // Live test shesh hole true kore office-er exact lat/lng boshiye dio.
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

// Local timezone date string (YYYY-MM-DD) — avoids UTC date shift bugs in IST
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

export function isLateNow(date = new Date()) {
  const [lateH, lateM] = OFFICE_CONFIG.lateAfter.split(":").map(Number);
  const nowMinutes = date.getHours() * 60 + date.getMinutes();
  const lateMinutes = lateH * 60 + lateM;
  return nowMinutes > lateMinutes;
}

// Haversine distance in meters between two GPS points
export function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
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