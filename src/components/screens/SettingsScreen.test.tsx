import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SettingsScreen } from "@/components/screens/SettingsScreen";
import { courseRegistry } from "@/domain/course/registry";
import { createDefaultProgress } from "@/domain/progress/defaultProgress";
import { defaultSettings } from "@/domain/settings/defaultSettings";
import type { GameSettings } from "@/domain/settings/types";
import { GameContext } from "@/game/useGame";

function renderSettingsScreen(settings: GameSettings = defaultSettings) {
  const setSettings = vi.fn();
  const onBack = vi.fn();

  render(
    <GameContext.Provider
      value={{
        progress: createDefaultProgress(courseRegistry.chapters),
        settings,
        setProgress: vi.fn(),
        setSettings
      }}
    >
      <SettingsScreen onBack={onBack} />
    </GameContext.Provider>
  );

  return { setSettings, onBack };
}

describe("SettingsScreen", () => {
  it("updates sound and display settings from labeled controls", () => {
    const { setSettings } = renderSettingsScreen();

    fireEvent.click(screen.getByRole("checkbox", { name: "音を鳴らす" }));
    expect(setSettings).toHaveBeenLastCalledWith({ ...defaultSettings, soundEnabled: false });

    fireEvent.change(screen.getByLabelText("音量"), { target: { value: "0.8" } });
    expect(setSettings).toHaveBeenLastCalledWith({ ...defaultSettings, masterVolume: 0.8 });

    fireEvent.change(screen.getByLabelText("フォント"), { target: { value: "readable" } });
    expect(setSettings).toHaveBeenLastCalledWith({ ...defaultSettings, fontMode: "readable" });

    fireEvent.click(screen.getByRole("checkbox", { name: "コマンド候補を表示" }));
    expect(setSettings).toHaveBeenLastCalledWith({ ...defaultSettings, showCommandChips: false });
  });
});
