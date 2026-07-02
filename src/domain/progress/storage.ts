import { courseRegistry } from "@/domain/course/registry";
import type { BattleId, ChapterId, LessonId, QuizId, RewardId, SceneId } from "@/domain/course/types";
import type { ChapterProgress, GameProgress } from "@/domain/progress/types";

const STORAGE_KEY = "cc-study-rpg:progress:v1";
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
const CHAPTER_SCENE_IDS = new Map<ChapterId, ReadonlySet<string>>(
  courseRegistry.chapters.map((chapter) => [chapter.id, new Set<string>(chapter.sceneIds)])
);
const SCENE_IDS = new Set<string>(courseRegistry.scenes.map((scene) => scene.id));
const LESSON_IDS = new Set<string>(Object.keys(courseRegistry.terminalSessions));
const QUIZ_IDS = new Set<string>(courseRegistry.quizzes.map((quiz) => quiz.id));
const BATTLE_IDS = new Set<string>(courseRegistry.battles.map((battle) => battle.id));
const REWARD_IDS = new Set<string>(courseRegistry.rewards.map((reward) => reward.id));
const RANKS = new Set(["S", "A", "B", "C"]);

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isStringArray<T extends string>(value: unknown, validIds: ReadonlySet<string>): value is readonly T[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string" && validIds.has(item));
}

function isBattleRanks(value: unknown): value is Readonly<Record<BattleId, "S" | "A" | "B" | "C">> {
  return (
    isObjectRecord(value) &&
    Object.entries(value).every(([battleId, rank]) => BATTLE_IDS.has(battleId) && typeof rank === "string" && RANKS.has(rank))
  );
}

function isChapterProgress(value: unknown, chapterId: ChapterId): value is ChapterProgress {
  if (!isObjectRecord(value)) {
    return false;
  }

  const chapterSceneIds = CHAPTER_SCENE_IDS.get(chapterId);
  return (
    value.chapterId === chapterId &&
    typeof value.unlocked === "boolean" &&
    typeof value.completed === "boolean" &&
    typeof value.currentSceneId === "string" &&
    !!chapterSceneIds &&
    chapterSceneIds.has(value.currentSceneId) &&
    isStringArray<SceneId>(value.completedSceneIds, chapterSceneIds) &&
    isStringArray<LessonId>(value.completedLessonIds, LESSON_IDS) &&
    isStringArray<QuizId>(value.correctQuizIds, QUIZ_IDS) &&
    isBattleRanks(value.battleRanks)
  );
}

function hasCompleteChapterProgress(value: unknown): value is GameProgress["chapters"] {
  if (!isObjectRecord(value)) {
    return false;
  }

  return REQUIRED_CHAPTER_IDS.every((chapterId) => isChapterProgress(value[chapterId], chapterId));
}

function isGameProgress(value: unknown): value is GameProgress {
  if (!isObjectRecord(value)) {
    return false;
  }

  const candidate = value as Partial<GameProgress>;
  return (
    candidate.version === 1 &&
    typeof candidate.currentChapterId === "string" &&
    REQUIRED_CHAPTER_IDS.includes(candidate.currentChapterId as ChapterId) &&
    typeof candidate.currentSceneId === "string" &&
    SCENE_IDS.has(candidate.currentSceneId) &&
    Number.isFinite(candidate.level) &&
    isStringArray<RewardId>(candidate.earnedRewardIds, REWARD_IDS) &&
    isStringArray<RewardId>(candidate.equippedRewardIds, REWARD_IDS) &&
    hasCompleteChapterProgress(candidate.chapters)
  );
}

/**
 * Persists current progress into the browser's local storage.
 */
export function saveProgress(progress: GameProgress): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

/**
 * Loads progress from local storage, returning null when data is absent or invalid.
 */
export function loadProgress(): GameProgress | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    return isGameProgress(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
