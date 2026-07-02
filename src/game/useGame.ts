"use client";

import { createContext, useContext } from "react";

import type { GameProgress } from "@/domain/progress/types";
import type { GameSettings } from "@/domain/settings/types";

export interface GameContextValue {
  readonly progress: GameProgress;
  readonly settings: GameSettings;
  readonly setProgress: (progress: GameProgress) => void;
  readonly setSettings: (settings: GameSettings) => void;
}

export const GameContext = createContext<GameContextValue | null>(null);

export function useGame(): GameContextValue {
  const value = useContext(GameContext);
  if (!value) {
    throw new Error("useGame は GameProvider の内側で使ってください。");
  }

  return value;
}
