import { describe, expect, it, vi } from "vitest";

import type { ChapterId } from "@/domain/course/types";
import type { ChapterProgress, GameProgress } from "@/domain/progress/types";
import { loadProgress, saveProgress } from "@/domain/progress/storage";

function createChapterProgress(chapterId: ChapterId, unlocked: boolean): ChapterProgress {
  return {
    chapterId,
    unlocked,
    completed: false,
    currentSceneId: `${chapterId}-scene-1`,
    completedSceneIds: [],
    completedLessonIds: [],
    correctQuizIds: [],
    battleRanks: {}
  };
}

const progress: GameProgress = {
  version: 1,
  currentChapterId: "chapter-0",
  currentSceneId: "chapter-0-scene-1",
  level: 1,
  earnedRewardIds: [],
  equippedRewardIds: [],
  chapters: {
    "chapter-0": createChapterProgress("chapter-0", true),
    "chapter-1": createChapterProgress("chapter-1", false),
    "chapter-2": createChapterProgress("chapter-2", false),
    "chapter-3": createChapterProgress("chapter-3", false),
    "chapter-4": createChapterProgress("chapter-4", false),
    "chapter-5": createChapterProgress("chapter-5", false),
    "chapter-6": createChapterProgress("chapter-6", false),
    "chapter-7": createChapterProgress("chapter-7", false),
    "chapter-8": createChapterProgress("chapter-8", false)
  }
};

describe("progress storage", () => {
  it("saves and loads versioned progress", () => {
    saveProgress(progress);
    expect(loadProgress()).toEqual(progress);
  });

  it("returns null for corrupted saved data", () => {
    vi.spyOn(Storage.prototype, "getItem").mockReturnValueOnce("{bad json");
    expect(loadProgress()).toBeNull();
  });

  it("returns null when saved chapter progress is incomplete", () => {
    vi.spyOn(Storage.prototype, "getItem").mockReturnValueOnce(
      JSON.stringify({
        ...progress,
        chapters: {}
      })
    );

    expect(loadProgress()).toBeNull();
  });

  it("returns null when saved ids do not exist in the bundled course", () => {
    vi.spyOn(Storage.prototype, "getItem").mockReturnValueOnce(
      JSON.stringify({
        ...progress,
        currentSceneId: "chapter-0-scene-999"
      })
    );

    expect(loadProgress()).toBeNull();
  });

  it("returns null when battle rank values are invalid", () => {
    vi.spyOn(Storage.prototype, "getItem").mockReturnValueOnce(
      JSON.stringify({
        ...progress,
        chapters: {
          ...progress.chapters,
          "chapter-0": {
            ...progress.chapters["chapter-0"],
            battleRanks: { "chapter-0-battle-1": "SS" }
          }
        }
      })
    );

    expect(loadProgress()).toBeNull();
  });
});
