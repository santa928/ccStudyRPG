import { describe, expect, it } from "vitest";

import type { ChapterId } from "@/domain/course/types";
import type { ChapterProgress, GameProgress } from "@/domain/progress/types";
import {
  completeChapter,
  completeLesson,
  completeQuiz,
  completeQuizzes,
  completeScene,
  earnRewards,
  recordBattleRank,
  unlockNextChapter
} from "@/domain/progress/progressReducer";

const chapterIds: readonly ChapterId[] = [
  "chapter-0",
  "chapter-1",
  "chapter-2",
  "chapter-3",
  "chapter-4",
  "chapter-5",
  "chapter-6",
  "chapter-7",
  "chapter-8"
];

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

const baseProgress: GameProgress = {
  version: 1,
  currentChapterId: "chapter-0",
  currentSceneId: "chapter-0-scene-1",
  level: 1,
  earnedRewardIds: [],
  equippedRewardIds: [],
  chapters: Object.fromEntries(
    chapterIds.map((chapterId, index) => [chapterId, createChapterProgress(chapterId, index === 0)])
  ) as Record<ChapterId, ChapterProgress>
};

describe("progressReducer helpers", () => {
  it("marks a scene as completed and moves the current scene", () => {
    const next = completeScene(baseProgress, "chapter-0", "chapter-0-scene-1", "chapter-0-scene-2");

    expect(next.currentSceneId).toBe("chapter-0-scene-2");
    expect(next.chapters["chapter-0"].currentSceneId).toBe("chapter-0-scene-2");
    expect(next.chapters["chapter-0"].completedSceneIds).toContain("chapter-0-scene-1");
  });

  it("does not duplicate completed lessons, quizzes, or rewards", () => {
    const withLesson = completeLesson(baseProgress, "chapter-0", "chapter-0-terminal-1");
    const withLessonAgain = completeLesson(withLesson, "chapter-0", "chapter-0-terminal-1");
    const withQuiz = completeQuiz(withLessonAgain, "chapter-0", "chapter-0-quiz-1");
    const withRewards = earnRewards(withQuiz, ["reward-first-badge", "reward-first-badge"]);

    expect(withLessonAgain.chapters["chapter-0"].completedLessonIds).toEqual(["chapter-0-terminal-1"]);
    expect(withQuiz.chapters["chapter-0"].correctQuizIds).toEqual(["chapter-0-quiz-1"]);
    expect(withRewards.earnedRewardIds).toEqual(["reward-first-badge"]);
  });

  it("records a full review quiz session", () => {
    const next = completeQuizzes(baseProgress, "chapter-0", [
      "chapter-0-quiz-1",
      "chapter-0-quiz-2",
      "chapter-0-quiz-1"
    ]);

    expect(next.chapters["chapter-0"].correctQuizIds).toEqual(["chapter-0-quiz-1", "chapter-0-quiz-2"]);
  });

  it("records battle rank, completes the chapter, and unlocks the next chapter", () => {
    const chapters = chapterIds.map((chapterId, order) => ({
      id: chapterId,
      order,
      title: chapterId,
      districtName: chapterId,
      summary: chapterId,
      backgroundId: `bg-${chapterId}`,
      firstSceneId: `${chapterId}-scene-1` as const,
      sceneIds: [`${chapterId}-scene-1` as const],
      rewardIds: [],
      sourceRefs: []
    }));
    const ranked = recordBattleRank(baseProgress, "chapter-0", "chapter-0-battle-1", "A");
    const completed = completeChapter(ranked, "chapter-0", "chapter-0-scene-6");
    const unlocked = unlockNextChapter(completed, chapters, "chapter-0");

    expect(unlocked.chapters["chapter-0"].battleRanks["chapter-0-battle-1"]).toBe("A");
    expect(unlocked.chapters["chapter-0"].completed).toBe(true);
    expect(unlocked.chapters["chapter-1"].unlocked).toBe(true);
  });
});
