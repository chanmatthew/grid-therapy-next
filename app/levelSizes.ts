import type { LevelSize } from "./types";

const STORAGE_KEY = "grid-therapy:level-sizes";

export const MIN_LEVEL_SIDE = 1;
export const MAX_LEVEL_SIDE = 20;

// The configuration the game falls back to whenever local storage has nothing
// usable in it.
export const DEFAULT_LEVEL_SIZES: LevelSize[] = [
  { rows: 2, cols: 2 },
  { rows: 3, cols: 3 },
  { rows: 4, cols: 4 },
  { rows: 5, cols: 8 },
  { rows: 6, cols: 10 }
];

export function clampSide(value: number) {
  return Math.min(MAX_LEVEL_SIDE, Math.max(MIN_LEVEL_SIDE, Math.round(value)));
}

function isValidSide(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= MIN_LEVEL_SIDE &&
    value <= MAX_LEVEL_SIDE
  );
}

// Anything unexpected — missing key, malformed JSON, wrong shape, out-of-range
// numbers, local storage unavailable — returns null so the caller falls back to
// DEFAULT_LEVEL_SIZES rather than rendering a broken grid.
export function readLevelSizes(): LevelSize[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed) || parsed.length === 0) return null;

    const sizes = parsed.map(entry => {
      if (!entry || typeof entry !== "object") return null;

      const { rows, cols } = entry as Partial<LevelSize>;

      return isValidSide(rows) && isValidSide(cols) ? { rows, cols } : null;
    });

    return sizes.every(size => size !== null) ? (sizes as LevelSize[]) : null;
  } catch {
    return null;
  }
}

// Persisting is best effort: private browsing and full quotas both throw, and
// neither is a reason to stop the game working for the rest of the session.
export function writeLevelSizes(sizes: LevelSize[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sizes));
  } catch {
    return;
  }
}

export function clearLevelSizes() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}
