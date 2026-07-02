import { describe, expect, it, vi } from "vitest";

import { defaultSettings } from "@/domain/settings/defaultSettings";
import { loadSettings, saveSettings } from "@/domain/settings/storage";

describe("settings storage", () => {
  it("saves and loads settings", () => {
    const settings = { ...defaultSettings, soundEnabled: false, fontMode: "readable" as const };

    saveSettings(settings);

    expect(loadSettings()).toEqual(settings);
  });

  it("returns null for invalid JSON", () => {
    vi.spyOn(Storage.prototype, "getItem").mockReturnValueOnce("{broken");

    expect(loadSettings()).toBeNull();
  });

  it("returns null for invalid volume values", () => {
    vi.spyOn(Storage.prototype, "getItem").mockReturnValueOnce(
      JSON.stringify({
        ...defaultSettings,
        masterVolume: Number.POSITIVE_INFINITY
      })
    );

    expect(loadSettings()).toBeNull();
  });
});
