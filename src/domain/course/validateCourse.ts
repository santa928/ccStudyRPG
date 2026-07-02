import type { BattleDefinition } from "@/domain/battle/types";
import type {
  Chapter,
  ChapterId,
  LearningTopic,
  LearningTopicId,
  Quiz,
  QuizId,
  Reward,
  Scene,
  TerminalBriefing
} from "@/domain/course/types";
import type { TerminalSession } from "@/domain/terminal/types";

/** course validationが必要とする統合教材データ。 */
export interface CourseRegistryLike {
  readonly chapters: readonly Chapter[];
  readonly scenes: readonly Scene[];
  readonly quizzes: readonly Quiz[];
  readonly battles: readonly BattleDefinition[];
  readonly terminalSessions: Readonly<Record<string, TerminalSession>>;
  readonly learningTopics: readonly LearningTopic[];
  readonly terminalBriefings: Readonly<Record<string, TerminalBriefing>>;
  readonly rewards: readonly Reward[];
}

function findDuplicates(items: readonly string[]): readonly string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const item of items) {
    if (seen.has(item)) {
      duplicates.add(item);
    }
    seen.add(item);
  }

  return Array.from(duplicates);
}

function quizSignature(quiz: Quiz): string {
  return [
    quiz.prompt.trim(),
    quiz.correctChoiceId,
    quiz.choices.map((choice) => `${choice.id}:${choice.label.trim()}`).join("|"),
    quiz.explanation.trim()
  ].join("::");
}

function normalizeGeneratedPrompt(prompt: string): string {
  return prompt
    .replace(/\s現場シナリオ:.*$/, "")
    .trim();
}

/** 移行済み章の教材密度とReview前の接続を検証する。 */
function validateMigratedChapter(
  registry: CourseRegistryLike,
  chapter: Chapter,
  chapterScenes: readonly Scene[],
  reviewQuizIds: readonly QuizId[],
  battleQuizIds: readonly QuizId[]
): readonly string[] {
  const errors: string[] = [];
  const topics = registry.learningTopics.filter((topic) => topic.chapterId === chapter.id);
  const topicIds = topics.map((topic) => topic.id);
  const uniqueTopicIds = new Set(topicIds);
  const sourceRefLabels = new Set(chapter.sourceRefs.map((sourceRef) => sourceRef.label));
  const reviewSceneIndex = chapterScenes.findIndex((scene) => scene.kind === "quiz");
  const preReviewScenes = reviewSceneIndex >= 0 ? chapterScenes.slice(0, reviewSceneIndex) : chapterScenes;
  const allLessonIds = chapterScenes.flatMap((scene) => (scene.terminalLessonId ? [scene.terminalLessonId] : []));
  const preReviewLessonIds = preReviewScenes.flatMap((scene) =>
    scene.terminalLessonId ? [scene.terminalLessonId] : []
  );
  const preReviewBriefings = preReviewLessonIds.map((lessonId) => registry.terminalBriefings[lessonId]);
  const assignedTopicIds = preReviewBriefings.flatMap((briefing) => briefing?.learningTopicIds ?? []);

  if (topics.length !== 8 || uniqueTopicIds.size !== 8) {
    errors.push(`${chapter.id}: 学習テーマは重複なしで8件必要です。`);
  }
  if (findDuplicates(topicIds).length > 0) {
    errors.push(`${chapter.id}: learning topic id が重複しています。`);
  }

  for (const topic of topics) {
    if (topic.explanation.trim().length < 160) {
      errors.push(`${topic.id}: explanation は160文字以上必要です。`);
    }
    if (topic.keyPoints.length !== 2) {
      errors.push(`${topic.id}: keyPoints は2件必要です。`);
    } else {
      topic.keyPoints.forEach((keyPoint, index) => {
        if (keyPoint.trim().length < 12) {
          errors.push(`${topic.id}: keyPoints[${index}] は12文字以上必要です。`);
        }
      });
    }
    if (topic.workplaceExample.trim().length < 60) {
      errors.push(`${topic.id}: workplaceExample は60文字以上必要です。`);
    }
    if (topic.misconception.trim().length < 40) {
      errors.push(`${topic.id}: misconception は40文字以上必要です。`);
    }
    if (!topic.sourceRefLabel.trim()) {
      errors.push(`${topic.id}: sourceRefLabel が空です。`);
    } else if (!sourceRefLabels.has(topic.sourceRefLabel)) {
      errors.push(`${topic.id}: sourceRefLabel が章のsourceRefsに存在しません。`);
    }

    const assignmentCount = assignedTopicIds.filter((topicId) => topicId === topic.id).length;
    if (assignmentCount !== 1) {
      errors.push(`${topic.id}: Review前の模型端末演習へちょうど1回割り当てる必要があります。`);
    }
  }

  for (const lessonId of allLessonIds) {
    const briefing = registry.terminalBriefings[lessonId];
    if (!briefing || briefing.learningTopicIds.length === 0) {
      errors.push(`${lessonId}: learningTopicIds が空です。`);
      continue;
    }
    for (const topicId of briefing.learningTopicIds) {
      if (!uniqueTopicIds.has(topicId)) {
        errors.push(`${lessonId}: 章に存在しない学習テーマ ${topicId} が割り当てられています。`);
      }
    }
  }

  const reviewTopicIds: LearningTopicId[] = [];
  for (const quizId of reviewQuizIds) {
    const quiz = registry.quizzes.find((candidate) => candidate.id === quizId);
    if (!quiz?.learningTopicId || !uniqueTopicIds.has(quiz.learningTopicId)) {
      errors.push(`${quizId}: Review問題が章の学習テーマへ接続されていません。`);
      continue;
    }
    reviewTopicIds.push(quiz.learningTopicId);
    if (!assignedTopicIds.includes(quiz.learningTopicId)) {
      errors.push(`${quizId}: Review前の模型端末演習に学習テーマがありません。`);
    }
  }
  if (reviewQuizIds.length !== 8 || new Set(reviewTopicIds).size !== 8) {
    errors.push(`${chapter.id}: Review 8問は8件の異なる学習テーマへ接続する必要があります。`);
  }

  for (const quizId of battleQuizIds) {
    const quiz = registry.quizzes.find((candidate) => candidate.id === quizId);
    if (!quiz?.learningTopicId || !uniqueTopicIds.has(quiz.learningTopicId)) {
      errors.push(`${quizId}: Battle問題が章の学習テーマへ接続されていません。`);
    }
  }

  return errors;
}

/**
 * Validates cross references and minimum content volume for the bundled course.
 */
export function validateCourse(registry: CourseRegistryLike): readonly string[] {
  const errors: string[] = [];
  const chapterIds = new Set(registry.chapters.map((chapter) => chapter.id));
  const sceneIds = new Set(registry.scenes.map((scene) => scene.id));
  const quizIds = new Set(registry.quizzes.map((quiz) => quiz.id));
  const battleIds = new Set(registry.battles.map((battle) => battle.id));
  const rewardIds = new Set(registry.rewards.map((reward) => reward.id));
  const terminalIds = new Set(Object.keys(registry.terminalSessions));
  const scenesById = new Map(registry.scenes.map((scene) => [scene.id, scene]));

  for (const duplicate of findDuplicates(registry.scenes.map((scene) => scene.id))) {
    errors.push(`scene id が重複しています: ${duplicate}`);
  }
  for (const duplicate of findDuplicates(registry.quizzes.map((quiz) => quiz.id))) {
    errors.push(`quiz id が重複しています: ${duplicate}`);
  }
  for (const duplicate of findDuplicates(registry.quizzes.map(quizSignature))) {
    errors.push(`quiz の本文、選択肢、解説が重複しています: ${duplicate.slice(0, 80)}`);
  }
  for (const duplicate of findDuplicates(registry.battles.map((battle) => battle.id))) {
    errors.push(`battle id が重複しています: ${duplicate}`);
  }
  for (const duplicate of findDuplicates(registry.learningTopics.map((topic) => topic.id))) {
    errors.push(`learning topic id がグローバルに重複しています: ${duplicate}`);
  }
  for (const topic of registry.learningTopics) {
    if (!chapterIds.has(topic.chapterId)) {
      errors.push(`${topic.id}: chapterId ${topic.chapterId} が存在しません。`);
    }
    if (!topic.id.startsWith(`${topic.chapterId}-topic-`)) {
      errors.push(`${topic.id}: topic.id がchapterId prefixと一致しません。`);
    }
  }

  if (registry.chapters.length !== 9) {
    errors.push(`章数は9である必要があります。現在: ${registry.chapters.length}`);
  }

  if (registry.quizzes.length < 160) {
    errors.push(`問題数は160以上である必要があります。現在: ${registry.quizzes.length}`);
  }

  for (const chapter of registry.chapters) {
    const chapterScenes = chapter.sceneIds.flatMap((sceneId) => {
      const scene = scenesById.get(sceneId);
      return scene ? [scene] : [];
    });
    const reviewQuizIds = chapterScenes.flatMap((scene) => (scene.kind === "quiz" ? (scene.quizIds ?? []) : []));
    const chapterBattles = registry.battles.filter((battle) => battle.id.startsWith(`${chapter.id}-battle-`));
    const battleQuizIdsForChapter = chapterBattles.flatMap((battle) => battle.quizIds);
    const reviewBattleOverlap = reviewQuizIds.filter((quizId) => battleQuizIdsForChapter.includes(quizId));
    const reviewPrompts = reviewQuizIds.map(
      (quizId) => normalizeGeneratedPrompt(registry.quizzes.find((quiz) => quiz.id === quizId)?.prompt ?? "")
    );
    const battlePrompts = battleQuizIdsForChapter.map(
      (quizId) => registry.quizzes.find((quiz) => quiz.id === quizId)?.prompt ?? ""
    );
    if (reviewBattleOverlap.length > 0) {
      errors.push(`${chapter.id}: 復習とバトルで同じquizIdを使っています: ${reviewBattleOverlap.join(", ")}`);
    }
    if (new Set(reviewPrompts).size < 8) {
      errors.push(`${chapter.id}: 復習問題は8個以上の異なる学習ポイントが必要です。`);
    }
    if (!battlePrompts.every((prompt) => prompt.includes("現場シナリオ:"))) {
      errors.push(`${chapter.id}: バトル問題は現場シナリオ形式である必要があります。`);
    }

    if (chapter.sourceRefs.length === 0) {
      errors.push(`${chapter.id}: sourceRefs が空です。`);
    }
    for (const sourceRef of chapter.sourceRefs) {
      if (!sourceRef.label.trim()) {
        errors.push(`${chapter.id}: sourceRef.label が空です。`);
      }
      const usesCanonicalUrl = sourceRef.url.startsWith("https://code.claude.com/docs/");
      if (!usesCanonicalUrl) {
        errors.push(`${chapter.id}: sourceRef は現行Claude Code公式URLである必要があります。`);
      }
      if (!sourceRef.usedFor.trim()) {
        errors.push(`${chapter.id}: sourceRef.usedFor が空です。`);
      }
    }
    errors.push(
      ...validateMigratedChapter(
        registry,
        chapter,
        chapterScenes,
        reviewQuizIds,
        battleQuizIdsForChapter
      )
    );
    if (!sceneIds.has(chapter.firstSceneId)) {
      errors.push(`${chapter.id}: firstSceneId が存在しません。`);
    }
    if (chapter.requiredChapterId && !chapterIds.has(chapter.requiredChapterId)) {
      errors.push(`${chapter.id}: requiredChapterId が存在しません。`);
    }
    for (const sceneId of chapter.sceneIds) {
      if (!sceneIds.has(sceneId)) {
        errors.push(`${chapter.id}: scene ${sceneId} が存在しません。`);
      }
    }
    for (const rewardId of chapter.rewardIds) {
      if (!rewardIds.has(rewardId)) {
        errors.push(`${chapter.id}: reward ${rewardId} が存在しません。`);
      }
    }
  }

  for (const scene of registry.scenes) {
    if (scene.nextSceneId && !sceneIds.has(scene.nextSceneId)) {
      errors.push(`${scene.id}: nextSceneId が存在しません。`);
    }
    if (scene.terminalLessonId && !terminalIds.has(scene.terminalLessonId)) {
      errors.push(`${scene.id}: terminalLessonId が存在しません。`);
    }
    if (scene.battleId && !battleIds.has(scene.battleId)) {
      errors.push(`${scene.id}: battleId が存在しません。`);
    }
    for (const rewardId of scene.rewardIds ?? []) {
      if (!rewardIds.has(rewardId)) {
        errors.push(`${scene.id}: reward ${rewardId} が存在しません。`);
      }
    }
    for (const quizId of scene.quizIds ?? []) {
      if (!quizIds.has(quizId)) {
        errors.push(`${scene.id}: quiz ${quizId} が存在しません。`);
      }
    }
  }

  for (const quiz of registry.quizzes) {
    if (!quiz.context?.trim()) {
      errors.push(`${quiz.id}: context が空です。`);
    }
    if ((quiz.context?.length ?? 0) < 40) {
      errors.push(`${quiz.id}: context は40文字以上必要です。`);
    }
    if (!quiz.choices.some((choice) => choice.id === quiz.correctChoiceId)) {
      errors.push(`${quiz.id}: correctChoiceId が choices にありません。`);
    }
    if (!quiz.explanation.trim()) {
      errors.push(`${quiz.id}: explanation が空です。`);
    }
    if (quiz.explanation.length < 80) {
      errors.push(`${quiz.id}: explanation は80文字以上必要です。`);
    }
  }

  for (const battle of registry.battles) {
    for (const quizId of battle.quizIds) {
      if (!quizIds.has(quizId)) {
        errors.push(`${battle.id}: quiz ${quizId} が存在しません。`);
      }
    }
  }

  return errors;
}
