import type { ChapterId, LessonId, QuizId, RewardId, SceneId } from "@/domain/course/types";

export interface ChapterProgress {
  readonly chapterId: ChapterId;
  readonly unlocked: boolean;
  readonly completed: boolean;
  readonly currentSceneId: SceneId;
  readonly completedSceneIds: readonly SceneId[];
  readonly completedLessonIds: readonly LessonId[];
  readonly correctQuizIds: readonly QuizId[];
  readonly battleRanks: Readonly<Record<string, "S" | "A" | "B" | "C">>;
}

export interface GameProgress {
  readonly version: 1;
  readonly currentChapterId: ChapterId;
  readonly currentSceneId: SceneId;
  readonly level: number;
  readonly earnedRewardIds: readonly RewardId[];
  readonly equippedRewardIds: readonly RewardId[];
  readonly chapters: Readonly<Record<ChapterId, ChapterProgress>>;
}
