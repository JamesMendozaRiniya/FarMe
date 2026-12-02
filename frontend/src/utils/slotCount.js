const KEY = "fm-slot-count";
const MAX_SKELETONS = 6;

export function getCachedSlotCount() {
  try {
    const n = Number(localStorage.getItem(KEY));
    if (Number.isFinite(n) && n >= 1) return Math.min(MAX_SKELETONS, Math.floor(n));
  } catch {}
  return 1;
}

export function setCachedSlotCount(count) {
  try {
    localStorage.setItem(KEY, String(Math.max(0, Math.floor(count))));
  } catch {}
}

export function clearCachedSlotCount() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
