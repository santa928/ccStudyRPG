import type { GameSettings } from "@/domain/settings/types";

const STORAGE_KEY = "cc-study-rpg:settings:v1";

/**
 * Checks that a parsed localStorage payload is a complete settings object.
 */
function isGameSettings(value: unknown): value is GameSettings {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<GameSettings>;
  return (
    candidate.version === 1 &&
    typeof candidate.soundEnabled === "boolean" &&
    typeof candidate.masterVolume === "number" &&
    Number.isFinite(candidate.masterVolume) &&
    candidate.masterVolume >= 0 &&
    candidate.masterVolume <= 1 &&
    typeof candidate.reducedMotion === "boolean" &&
    typeof candidate.reduceFlashes === "boolean" &&
    (candidate.fontMode === "pixel" || candidate.fontMode === "readable") &&
    typeof candidate.showCommandChips === "boolean"
  );
}

/**
 * Persists user-facing settings in localStorage.
 */
export function saveSettings(settings: GameSettings): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

/**
 * Restores settings if the saved value matches the current schema.
 */
export function loadSettings(): GameSettings | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    return isGameSettings(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
