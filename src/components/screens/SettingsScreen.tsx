"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import { useGame } from "@/game/useGame";

export function SettingsScreen({ onBack }: Readonly<{ onBack: () => void }>) {
  const { settings, setSettings } = useGame();

  return (
    <SceneBackground backgroundId="settings">
      <section className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-4 px-4 py-6">
        <PixelPanel>
          <h1 className="mb-4 text-2xl font-black text-yellow-200">設定</h1>
          <div className="grid gap-4">
            <label className="flex items-center gap-3 leading-6">
              <input
                className="h-5 w-5 accent-cyan-300"
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(event) => setSettings({ ...settings, soundEnabled: event.currentTarget.checked })}
              />
              音を鳴らす
            </label>
            <label className="grid gap-2 leading-6">
              <span>音量</span>
              <input
                className="w-full accent-cyan-300"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.masterVolume}
                onChange={(event) => setSettings({ ...settings, masterVolume: Number(event.currentTarget.value) })}
              />
            </label>
            <label className="flex items-center gap-3 leading-6">
              <input
                className="h-5 w-5 accent-cyan-300"
                type="checkbox"
                checked={settings.reducedMotion}
                onChange={(event) => setSettings({ ...settings, reducedMotion: event.currentTarget.checked })}
              />
              演出を軽減する
            </label>
            <label className="flex items-center gap-3 leading-6">
              <input
                className="h-5 w-5 accent-cyan-300"
                type="checkbox"
                checked={settings.reduceFlashes}
                onChange={(event) => setSettings({ ...settings, reduceFlashes: event.currentTarget.checked })}
              />
              フラッシュを抑制する
            </label>
            <label className="grid gap-2 leading-6">
              <span>フォント</span>
              <select
                className="border-2 border-cyan-300 bg-black px-3 py-2 text-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-200"
                value={settings.fontMode}
                onChange={(event) =>
                  setSettings({ ...settings, fontMode: event.currentTarget.value as "pixel" | "readable" })
                }
              >
                <option value="pixel">ピクセル</option>
                <option value="readable">読みやすい</option>
              </select>
            </label>
            <label className="flex items-center gap-3 leading-6">
              <input
                className="h-5 w-5 accent-cyan-300"
                type="checkbox"
                checked={settings.showCommandChips}
                onChange={(event) => setSettings({ ...settings, showCommandChips: event.currentTarget.checked })}
              />
              コマンド候補を表示
            </label>
          </div>
        </PixelPanel>
        <PixelButton onClick={onBack}>戻る</PixelButton>
      </section>
    </SceneBackground>
  );
}
