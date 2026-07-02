export interface GameSettings {
  readonly version: 1;
  readonly soundEnabled: boolean;
  readonly masterVolume: number;
  readonly reducedMotion: boolean;
  readonly reduceFlashes: boolean;
  readonly fontMode: "pixel" | "readable";
  readonly showCommandChips: boolean;
}
