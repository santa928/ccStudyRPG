export type ChapterId =
  | "chapter-0"
  | "chapter-1"
  | "chapter-2"
  | "chapter-3"
  | "chapter-4"
  | "chapter-5"
  | "chapter-6"
  | "chapter-7"
  | "chapter-8";

export type SceneId = `${ChapterId}-scene-${number}`;
export type LessonId = `${ChapterId}-terminal-${number}`;
export type QuizId = `${ChapterId}-quiz-${number}`;
export type BattleId = `${ChapterId}-battle-${number}`;
export type RewardId = `reward-${string}`;

/** 章内で教材、演習、問題を接続する学習テーマID。 */
export type LearningTopicId = `${ChapterId}-topic-${string}`;

export type SceneKind = "dialogue" | "explanation" | "terminal" | "quiz" | "battle" | "reward";

export interface DialogueLine {
  readonly speakerId: string;
  readonly expression: "neutral" | "happy" | "serious" | "surprised";
  readonly text: string;
}

export interface Choice {
  readonly id: string;
  readonly label: string;
  readonly nextSceneId: SceneId;
}

export interface Scene {
  readonly id: SceneId;
  readonly kind: SceneKind;
  readonly title: string;
  readonly backgroundId: string;
  readonly lines: readonly DialogueLine[];
  readonly body?: string;
  readonly choices?: readonly Choice[];
  readonly terminalLessonId?: LessonId;
  readonly quizIds?: readonly QuizId[];
  readonly battleId?: BattleId;
  readonly rewardIds?: readonly RewardId[];
  readonly nextSceneId?: SceneId;
}

export interface QuizChoice {
  readonly id: string;
  readonly label: string;
}

export interface Quiz {
  readonly id: QuizId;
  readonly learningTopicId: LearningTopicId;
  readonly context?: string;
  readonly prompt: string;
  readonly choices: readonly QuizChoice[];
  readonly correctChoiceId: string;
  readonly explanation: string;
  readonly category: "concept" | "terminal" | "git" | "safety" | "workflow" | "mcp";
  readonly difficulty: 1 | 2 | 3;
}

/** Review前に提示する1件の学習内容。 */
export interface LearningTopic {
  readonly id: LearningTopicId;
  readonly chapterId: ChapterId;
  readonly title: string;
  readonly explanation: string;
  readonly keyPoints: readonly [string, string];
  readonly workplaceExample: string;
  readonly misconception: string;
  readonly sourceRefLabel: string;
}

/** 模型端末演習へ割り当てられた学習テーマの一覧。 */
export interface TerminalBriefing {
  readonly lessonId: LessonId;
  readonly learningTopicIds: readonly LearningTopicId[];
}

export interface Reward {
  readonly id: RewardId;
  readonly name: string;
  readonly kind: "equipment" | "title" | "badge";
  readonly description: string;
  readonly iconId: string;
}

export interface SourceRef {
  readonly label: string;
  readonly url: string;
  readonly usedFor: string;
}

export interface Chapter {
  readonly id: ChapterId;
  readonly order: number;
  readonly title: string;
  readonly districtName: string;
  readonly summary: string;
  readonly backgroundId: string;
  readonly firstSceneId: SceneId;
  readonly requiredChapterId?: ChapterId;
  readonly sceneIds: readonly SceneId[];
  readonly rewardIds: readonly RewardId[];
  readonly sourceRefs: readonly SourceRef[];
}
