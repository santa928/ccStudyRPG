"use client";

import { courseRegistry } from "@/domain/course/registry";
import { useGame } from "@/game/useGame";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import type { ChapterId } from "@/domain/course/types";

function getChapterActionLabel(completed: boolean, unlocked: boolean): string {
  if (completed) {
    return "再挑戦";
  }
  return unlocked ? "開始" : "未解放";
}

export function WorldMapScreen({
  onBack,
  onSelectChapter
}: Readonly<{ onBack: () => void; onSelectChapter?: (chapterId: ChapterId) => void }>) {
  const { progress } = useGame();

  return (
    <SceneBackground backgroundId="world">
      <section className="mx-auto flex h-dvh max-w-6xl flex-col gap-3 overflow-hidden px-3 py-3 sm:px-4 sm:py-4">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-cyan-300/30 pb-3">
          <div className="min-w-0">
            <p className="pixel-font text-[0.65rem] text-cyan-200 sm:text-xs">WORLD MAP</p>
            <h1 className="truncate text-2xl font-black leading-tight text-yellow-200 sm:text-3xl">端末都市マップ</h1>
          </div>
          <PixelButton className="min-h-10 shrink-0 px-3 py-2 text-xs" onClick={onBack}>
            戻る
          </PixelButton>
        </header>
        <PixelPanel className="flex min-h-0 flex-1 flex-col gap-3 p-3 sm:p-4">
          <div className="flex shrink-0 items-center justify-between gap-3 text-xs text-cyan-100">
            <span>9 DISTRICTS</span>
            <span className="text-yellow-100">CLEAR {courseRegistry.chapters.filter((chapter) => progress.chapters[chapter.id].completed).length}/9</span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
          {courseRegistry.chapters.map((chapter) => {
            const chapterProgress = progress.chapters[chapter.id];
            const actionLabel = getChapterActionLabel(chapterProgress.completed, chapterProgress.unlocked);
            const selectable = chapterProgress.unlocked && !!onSelectChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                data-testid={`chapter-node-${chapter.order}`}
                disabled={!selectable}
                onClick={() => onSelectChapter?.(chapter.id)}
                className={[
                  "group flex min-h-0 flex-col justify-between border-2 bg-[#050714]/80 p-2 text-left transition focus:outline-none focus:ring-2 focus:ring-yellow-200 sm:p-3",
                  chapterProgress.unlocked
                    ? "border-cyan-200 text-slate-100 shadow-[0_0_18px_rgba(56,232,255,0.22)] hover:-translate-y-0.5 hover:bg-[#071027]/95"
                    : "border-slate-700 text-slate-500 opacity-70",
                  chapterProgress.completed ? "border-yellow-200/80" : ""
                ].join(" ")}
              >
                <div className="min-w-0">
                  <p className="pixel-font text-[0.62rem] text-cyan-200 sm:text-xs">NODE {chapter.order}</p>
                  <h2 className="mt-1 line-clamp-2 text-sm font-black leading-snug text-yellow-100 sm:text-base">
                    {chapter.districtName}
                  </h2>
                  <p className="mt-1 hidden text-xs leading-5 text-slate-300 sm:line-clamp-2 sm:block">{chapter.summary}</p>
                </div>
                <div className="mt-2 flex items-center justify-between gap-1 text-[0.65rem] font-bold sm:text-xs">
                  <span className={chapterProgress.completed ? "text-yellow-200" : chapterProgress.unlocked ? "text-cyan-100" : "text-slate-500"}>
                    {chapterProgress.completed ? "クリア" : chapterProgress.unlocked ? "解放" : "LOCK"}
                  </span>
                  <span className={chapterProgress.unlocked ? "text-yellow-100" : "text-slate-500"}>{actionLabel}</span>
                </div>
              </button>
            );
          })}
          </div>
        </PixelPanel>
      </section>
    </SceneBackground>
  );
}
