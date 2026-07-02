import type { BattleId, Chapter, ChapterId, LessonId, QuizId, RewardId, SceneId } from "@/domain/course/types";
import type { ChapterProgress, GameProgress } from "@/domain/progress/types";

function appendUnique<T extends string>(items: readonly T[], nextItems: readonly T[]): readonly T[] {
  return Array.from(new Set([...items, ...nextItems]));
}

function updateChapter(
  progress: GameProgress,
  chapterId: ChapterId,
  updater: (chapter: ChapterProgress) => ChapterProgress
): GameProgress {
  return {
    ...progress,
    chapters: {
      ...progress.chapters,
      [chapterId]: updater(progress.chapters[chapterId])
    }
  };
}

/**
 * Records a finished scene and advances both global and chapter-local scene pointers.
 */
export function completeScene(
  progress: GameProgress,
  chapterId: ChapterId,
  sceneId: SceneId,
  nextSceneId: SceneId
): GameProgress {
  return {
    ...updateChapter(progress, chapterId, (chapter) => ({
      ...chapter,
      currentSceneId: nextSceneId,
      completedSceneIds: appendUnique(chapter.completedSceneIds, [sceneId])
    })),
    currentChapterId: chapterId,
    currentSceneId: nextSceneId
  };
}

/**
 * Records terminal lesson completion without duplicating repeated attempts.
 */
export function completeLesson(progress: GameProgress, chapterId: ChapterId, lessonId: LessonId): GameProgress {
  return updateChapter(progress, chapterId, (chapter) => ({
    ...chapter,
    completedLessonIds: appendUnique(chapter.completedLessonIds, [lessonId])
  }));
}

/**
 * Records a correctly answered quiz without duplicating retries.
 */
export function completeQuiz(progress: GameProgress, chapterId: ChapterId, quizId: QuizId): GameProgress {
  return updateChapter(progress, chapterId, (chapter) => ({
    ...chapter,
    correctQuizIds: appendUnique(chapter.correctQuizIds, [quizId])
  }));
}

/**
 * Records a batch of correctly answered quizzes from one review session.
 */
export function completeQuizzes(
  progress: GameProgress,
  chapterId: ChapterId,
  quizIds: readonly QuizId[]
): GameProgress {
  return updateChapter(progress, chapterId, (chapter) => ({
    ...chapter,
    correctQuizIds: appendUnique(chapter.correctQuizIds, quizIds)
  }));
}

/**
 * Stores the best known battle rank for a chapter-end exam.
 */
export function recordBattleRank(
  progress: GameProgress,
  chapterId: ChapterId,
  battleId: BattleId,
  rank: "S" | "A" | "B" | "C"
): GameProgress {
  return updateChapter(progress, chapterId, (chapter) => ({
    ...chapter,
    battleRanks: {
      ...chapter.battleRanks,
      [battleId]: rank
    }
  }));
}

/**
 * Marks the current chapter completed and records its reward scene as seen.
 */
export function completeChapter(progress: GameProgress, chapterId: ChapterId, rewardSceneId: SceneId): GameProgress {
  return updateChapter(progress, chapterId, (chapter) => ({
    ...chapter,
    completed: true,
    completedSceneIds: appendUnique(chapter.completedSceneIds, [rewardSceneId])
  }));
}

/**
 * Unlocks the chapter immediately after the completed chapter, if one exists.
 */
export function unlockNextChapter(
  progress: GameProgress,
  chapters: readonly Chapter[],
  completedChapterId: ChapterId
): GameProgress {
  const completedChapter = chapters.find((chapter) => chapter.id === completedChapterId);
  if (!completedChapter) {
    return progress;
  }

  const nextChapter = chapters.find((chapter) => chapter.order === completedChapter.order + 1);
  if (!nextChapter) {
    return progress;
  }

  return updateChapter(progress, nextChapter.id, (chapter) => ({
    ...chapter,
    unlocked: true
  }));
}

/**
 * Adds earned rewards while preserving the first acquisition order.
 */
export function earnRewards(progress: GameProgress, rewardIds: readonly RewardId[]): GameProgress {
  return {
    ...progress,
    earnedRewardIds: appendUnique(progress.earnedRewardIds, rewardIds)
  };
}
