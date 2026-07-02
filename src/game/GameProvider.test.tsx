import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { defaultSettings } from "@/domain/settings/defaultSettings";
import { saveSettings } from "@/domain/settings/storage";
import { GameProvider } from "@/game/GameProvider";
import { useGame } from "@/game/useGame";

function Probe() {
  const { progress } = useGame();
  return <div>current:{progress.currentChapterId}</div>;
}

function SettingsProbe() {
  const { settings } = useGame();
  return <div>font:{settings.fontMode}</div>;
}

describe("GameProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-font-mode");
    document.documentElement.removeAttribute("data-reduced-motion");
    document.documentElement.removeAttribute("data-reduce-flashes");
  });

  it("provides default game progress", () => {
    render(
      <GameProvider>
        <Probe />
      </GameProvider>
    );

    expect(screen.getByText("current:chapter-0")).toBeInTheDocument();
  });

  it("restores saved settings and applies document flags", async () => {
    saveSettings({
      ...defaultSettings,
      fontMode: "readable",
      reducedMotion: true,
      reduceFlashes: true
    });

    render(
      <GameProvider>
        <SettingsProbe />
      </GameProvider>
    );

    expect(await screen.findByText("font:readable")).toBeInTheDocument();
    await waitFor(() => {
      expect(document.documentElement.dataset.fontMode).toBe("readable");
      expect(document.documentElement.dataset.reducedMotion).toBe("true");
      expect(document.documentElement.dataset.reduceFlashes).toBe("true");
    });
  });
});
