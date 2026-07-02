"use client";

import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";

export function TitleScreen({
  onStart,
  onSettings
}: Readonly<{ onStart: () => void; onSettings?: () => void }>) {
  return (
    <SceneBackground backgroundId="title">
      <section className="mx-auto grid h-dvh max-w-6xl grid-rows-[auto_minmax(0,1fr)] gap-3 overflow-hidden px-4 py-4 lg:grid-cols-[minmax(360px,1fr)_340px] lg:grid-rows-1 lg:items-end lg:gap-5 lg:pb-9 lg:pt-24">
        <div className="flex min-h-0 flex-col gap-3 lg:gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-200">
            <span className="border border-cyan-300/60 bg-black/30 px-2 py-1">NEON TERMINAL FANTASY</span>
            <span className="border border-yellow-200/50 bg-black/30 px-2 py-1">STATIC / FREE</span>
          </div>
          <div>
            <p className="pixel-font text-sm text-cyan-200">Claude Code 学習RPG</p>
            <h1 className="mt-1 max-w-3xl text-3xl font-black leading-tight text-yellow-200 sm:text-5xl lg:mt-2 lg:text-6xl">
              Claude Code Neon Quest
            </h1>
          </div>
          <PixelPanel className="max-w-2xl bg-[#050714]/68 p-3 sm:p-4">
            <p className="text-sm leading-7 text-slate-100 sm:text-base sm:leading-8">
              端末都市を旅しながら、Claude Codeの考え方、疑似ターミナル、安全判断、業務利用の入口を学びます。
            </p>
          </PixelPanel>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            <PixelButton className="px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm" onClick={onStart}>
              はじめる
            </PixelButton>
            <PixelButton className="px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm" onClick={onStart}>
              つづきから
            </PixelButton>
            <PixelButton className="px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm" onClick={onStart}>
              章選択
            </PixelButton>
            <PixelButton
              className="px-3 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm"
              onClick={onSettings}
              disabled={!onSettings}
            >
              設定
            </PixelButton>
          </div>
        </div>
        <PixelPanel className="relative flex min-h-0 flex-col overflow-hidden bg-[#050714]/58 p-3">
          <div className="mb-2 flex items-center justify-between text-xs text-cyan-200 sm:mb-4">
            <span>端末都市マップ</span>
            <span>9 DISTRICTS</span>
          </div>
          <div className="relative min-h-36 flex-1 lg:h-48">
            <div className="absolute left-6 right-6 top-1/2 h-1 bg-cyan-300/40" />
            {Array.from({ length: 9 }).map((_, index) => (
              <span
                key={index}
                className="absolute grid h-9 w-9 place-items-center border-2 border-cyan-200 bg-[#071027]/90 text-xs font-bold text-yellow-100 shadow-[0_0_18px_rgba(56,232,255,0.35)]"
                style={{
                  left: `${8 + (index % 3) * 38}%`,
                  top: `${12 + Math.floor(index / 3) * 34}%`
                }}
              >
                {index}
              </span>
            ))}
          </div>
        </PixelPanel>
      </section>
    </SceneBackground>
  );
}
