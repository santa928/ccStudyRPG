import type { Chapter, ChapterId } from "@/domain/course/types";
import type { ChapterProgress, GameProgress } from "@/domain/progress/types";

const REQUIRED_CHAPTER_IDS: readonly ChapterId[] = [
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

function createChapterProgress(chapter: Chapter, unlocked: boolean): ChapterProgress {
  return {
    chapterId: chapter.id,
    unlocked,
    completed: false,
    currentSceneId: chapter.firstSceneId,
    completedSceneIds: [],
    completedLessonIds: [],
    correctQuizIds: [],
    battleRanks: {}
  };
}

function assertAllChaptersExist(chapters: readonly Chapter[]): void {
  const existingIds = new Set(chapters.map((chapter) => chapter.id));
  const missingIds = REQUIRED_CHAPTER_IDS.filter((chapterId) => !existingIds.has(chapterId));

  if (missingIds.length > 0) {
    throw new Error(`章データが不足しています: ${missingIds.join(", ")}`);
  }
}

/**
 * Creates a new game progress object from the ordered course chapters.
 */
export function createDefaultProgress(chapters: readonly Chapter[]): GameProgress {
  assertAllChaptersExist(chapters);

  const firstChapter = chapters.find((chapter) => chapter.order === 0);
  if (!firstChapter) {
    throw new Error("order 0 の章が見つかりません。");
  }

  const chapterProgressEntries = chapters.map((chapter) => [
    chapter.id,
    createChapterProgress(chapter, chapter.id === firstChapter.id)
  ]);

  return {
    version: 1,
    currentChapterId: firstChapter.id,
    currentSceneId: firstChapter.firstSceneId,
    level: 1,
    earnedRewardIds: [],
    equippedRewardIds: [],
    chapters: Object.fromEntries(chapterProgressEntries) as Record<ChapterId, ChapterProgress>
  };
}
