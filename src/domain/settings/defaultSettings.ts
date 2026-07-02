import type { GameSettings } from "@/domain/settings/types";

export const defaultSettings: GameSettings = {
  version: 1,
  soundEnabled: true,
  masterVolume: 0.45,
  reducedMotion: false,
  reduceFlashes: false,
  fontMode: "pixel",
  showCommandChips: true
};
