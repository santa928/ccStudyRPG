"use client";

import { useEffect, useMemo, useState } from "react";

import { courseRegistry } from "@/domain/course/registry";
import { createDefaultProgress } from "@/domain/progress/defaultProgress";
import { loadProgress, saveProgress } from "@/domain/progress/storage";
import type { GameProgress } from "@/domain/progress/types";
import { defaultSettings } from "@/domain/settings/defaultSettings";
import { loadSettings, saveSettings } from "@/domain/settings/storage";
import type { GameSettings } from "@/domain/settings/types";
import { GameContext } from "@/game/useGame";

export function GameProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const fallbackProgress = useMemo(() => createDefaultProgress(courseRegistry.chapters), []);
  const [progress, setProgressState] = useState<GameProgress>(fallbackProgress);
  const [settings, setSettingsState] = useState<GameSettings>(defaultSettings);

  useEffect(() => {
    const restoredProgress = loadProgress();
    const restoredSettings = loadSettings();

    if (restoredProgress) {
      queueMicrotask(() => setProgressState(restoredProgress));
    }
    if (restoredSettings) {
      queueMicrotask(() => setSettingsState(restoredSettings));
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.fontMode = settings.fontMode;
    document.documentElement.dataset.reducedMotion = String(settings.reducedMotion);
    document.documentElement.dataset.reduceFlashes = String(settings.reduceFlashes);
  }, [settings]);

  function setProgress(nextProgress: GameProgress): void {
    setProgressState(nextProgress);
    saveProgress(nextProgress);
  }

  function setSettings(nextSettings: GameSettings): void {
    setSettingsState(nextSettings);
    saveSettings(nextSettings);
  }

  return (
    <GameContext.Provider value={{ progress, settings, setProgress, setSettings }}>{children}</GameContext.Provider>
  );
}
