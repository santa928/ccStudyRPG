import type { BattleDefinition } from "@/domain/battle/types";
import type {
  BattleId,
  Chapter,
  ChapterId,
  LearningTopic,
  LearningTopicId,
  LessonId,
  Quiz,
  QuizId,
  RewardId,
  Scene,
  SourceRef,
  TerminalBriefing
} from "@/domain/course/types";
import type { TerminalSession, VirtualNode } from "@/domain/terminal/types";

/** Factoryが生成する章単位の教材データ。 */
export interface ChapterPack {
  readonly chapter: Chapter;
  readonly scenes: readonly Scene[];
  readonly quizzes: readonly Quiz[];
  readonly battles: readonly BattleDefinition[];
  readonly terminalSessions: Readonly<Record<string, TerminalSession>>;
  readonly learningTopics: readonly LearningTopic[];
  readonly terminalBriefings: Readonly<Record<string, TerminalBriefing>>;
}

/** Review問題と章末問題を生成するための問題原稿。 */
export interface QuizSeed {
  readonly learningTopicKey: string;
  readonly prompt: string;
  readonly correct: string;
  readonly distractors: readonly [string, string, string];
  readonly explanation: string;
  readonly category: Quiz["category"];
  readonly difficulty: Quiz["difficulty"];
}

/** 章内で事前提示する学習テーマの原稿。 */
export interface LearningTopicSeed {
  readonly key: string;
  readonly title: string;
  readonly explanation: string;
  readonly keyPoints: readonly [string, string];
  readonly workplaceExample: string;
  readonly misconception: string;
  readonly sourceRefLabel: string;
}

/** 模型端末演習のファイルと事前教材の割り当て。 */
export interface TerminalLessonSeed {
  readonly filePath: string;
  readonly learningTopicKeys: readonly string[];
}

/** 章データを生成するための設定。 */
export interface ChapterPackConfig {
  readonly id: ChapterId;
  readonly order: number;
  readonly title: string;
  readonly districtName: string;
  readonly summary: string;
  readonly requiredChapterId?: ChapterId;
  readonly sceneCount: number;
  readonly terminalCount: number;
  readonly quizCount: number;
  readonly battleCount: number;
  readonly rewards: readonly RewardId[];
  readonly enemyIds: readonly string[];
  readonly sourceRefs: readonly SourceRef[];
  readonly quizSeeds: readonly QuizSeed[];
  readonly learningTopics: readonly LearningTopicSeed[];
  readonly terminalLessons: readonly TerminalLessonSeed[];
}

const REVIEW_QUIZ_COUNT = 8;

const battleScenarios = [
  "新しいリポジトリを初めて開いた直後、Claude Codeに安全に調査を頼みたい。",
  "CIが失敗し、ログと差分を見ながら原因を切り分ける必要がある。",
  "チーム共有の作業中で、未コミット変更や既存ルールを壊したくない。",
  "本番に近い設定や権限が絡み、実行前に影響範囲を確認したい。",
  "長い会話で文脈が散らかり、次に渡す情報を整理したい。",
  "外部ツールやファイルを参照しながら、最小限の操作で前提を確認したい。",
  "レビュー前に、AIの出力を人間が採用できる形へ整えたい。",
  "失敗しても戻せるように、観測、判断、検証を分けたい。"
] as const;

function createLearningTopicId(chapterId: ChapterId, key: string): LearningTopicId {
  return `${chapterId}-topic-${key}` as LearningTopicId;
}

function createQuiz(config: ChapterPackConfig, index: number): Quiz {
  const seed = config.quizSeeds[index % config.quizSeeds.length];
  const quizNumber = index + 1;
  const battlePoolIndex = index - REVIEW_QUIZ_COUNT;
  const scenarioCycle = battlePoolIndex >= 0 ? Math.floor(battlePoolIndex / config.quizSeeds.length) : 0;
  const scenario = battleScenarios[
    battlePoolIndex >= 0 ? (battlePoolIndex + scenarioCycle) % battleScenarios.length : 0
  ];
  const reviewExplanation =
    "この章の復習では、用語暗記ではなく、実際にClaude Codeへ頼む前に何を確認するかを判断します。誤答は、確認不足、権限過多、検証不足のどれかにつながる選択肢です。";
  const battleExplanation =
    "章末試験では、単語の意味ではなく現場での次の一手を選びます。正解は、状況を観測し、影響範囲を狭め、人間がレビューできる証拠を残すための選択です。";

  return {
    id: `${config.id}-quiz-${quizNumber}` as QuizId,
    learningTopicId: createLearningTopicId(config.id, seed.learningTopicKey),
    context:
      battlePoolIndex >= 0
        ? `状況: ${scenario} ここでは、章で学んだ知識を現場の次の一手へ変換します。`
        : `確認ポイント: ${config.summary} ここでは、用語を覚えるだけでなく、Claude Codeへ頼む前に自分が何を判断するかを確認します。`,
    prompt: battlePoolIndex >= 0 ? `現場シナリオ: ${scenario} この場面で選ぶべき次の行動はどれですか？` : seed.prompt,
    choices: [
      { id: "a", label: battlePoolIndex >= 0 ? `急ぎ対応: ${seed.distractors[0]}` : seed.distractors[0] },
      { id: "b", label: battlePoolIndex >= 0 ? `安全対応: ${seed.correct}` : seed.correct },
      { id: "c", label: battlePoolIndex >= 0 ? `見落とし対応: ${seed.distractors[1]}` : seed.distractors[1] },
      { id: "d", label: battlePoolIndex >= 0 ? `過剰対応: ${seed.distractors[2]}` : seed.distractors[2] }
    ],
    correctChoiceId: "b",
    explanation: `${seed.explanation} ${battlePoolIndex >= 0 ? battleExplanation : reviewExplanation}`,
    category: seed.category,
    difficulty: seed.difficulty
  };
}

function insertVirtualFile(children: Record<string, VirtualNode>, filePath: string, content: string): void {
  const parts = filePath.split("/").filter(Boolean);
  let currentChildren = children;

  for (const [index, part] of parts.entries()) {
    const finalPart = index === parts.length - 1;
    if (finalPart) {
      currentChildren[part] = { type: "file", content };
      return;
    }

    const existingNode = currentChildren[part];
    if (!existingNode || existingNode.type !== "directory") {
      currentChildren[part] = { type: "directory", children: {} };
    }

    currentChildren = (currentChildren[part] as { type: "directory"; children: Record<string, VirtualNode> }).children;
  }
}

function createTerminalSession(config: ChapterPackConfig, index: number, fileName: string): TerminalSession {
  const lessonNumber = index + 1;
  const trainingChildren: Record<string, VirtualNode> = {
    "NOTES.md": {
      type: "file",
      content: "安全な模型端末です。実ファイルや実コマンドには触れません。\n"
    }
  };

  insertVirtualFile(
    trainingChildren,
    fileName,
    `# ${config.title}\n${config.summary}\n演習${lessonNumber}: 読み、確認し、次の判断に使う。\n`
  );

  return {
    cwd: "/training",
    files: {
      type: "directory",
      children: {
        training: {
          type: "directory",
          children: trainingChildren
        }
      }
    },
    git: {
      branch: lessonNumber % 2 === 0 ? "feature/training" : "main",
      stagedFiles: lessonNumber % 3 === 0 ? [fileName] : [],
      modifiedFiles: lessonNumber % 2 === 0 ? [fileName] : []
    },
    history: []
  };
}

function createScenes(config: ChapterPackConfig): readonly Scene[] {
  const terminalScenes = Array.from({ length: config.terminalCount }, (_, index): Scene => {
    const sceneNumber = index + 2;
    return {
      id: `${config.id}-scene-${sceneNumber}` as const,
      kind: "terminal",
      title: `模型端末演習 ${index + 1}`,
      backgroundId: `bg-${config.id}`,
      lines: [
        {
          speakerId: "guide",
          expression: index % 2 === 0 ? "neutral" : "happy",
          text: `${config.districtName}の模型端末で、読む、移動する、状態を見る練習をします。`
        }
      ],
      terminalLessonId: `${config.id}-terminal-${index + 1}` as LessonId,
      nextSceneId: `${config.id}-scene-${sceneNumber + 1}` as const
    };
  });
  const quizSceneNumber = config.terminalCount + 2;
  const battleSceneNumber = config.terminalCount + 3;
  const rewardSceneNumber = config.terminalCount + 4;
  const quizPreviewCount = Math.min(REVIEW_QUIZ_COUNT, config.quizCount);

  const scenes: readonly Scene[] = [
    {
      id: `${config.id}-scene-1` as const,
      kind: "dialogue",
      title: `${config.districtName}へ`,
      backgroundId: `bg-${config.id}`,
      lines: [
        {
          speakerId: "guide",
          expression: "neutral",
          text: `${config.title}では、${config.summary}`
        },
        {
          speakerId: "operator",
          expression: "serious",
          text: "公式情報を手がかりに、模型の中で安全に試します。"
        }
      ],
      nextSceneId: `${config.id}-scene-2` as const
    },
    ...terminalScenes,
    {
      id: `${config.id}-scene-${quizSceneNumber}` as const,
      kind: "quiz",
      title: `${config.districtName} 復習`,
      backgroundId: `bg-${config.id}`,
      lines: [
        {
          speakerId: "warden",
          expression: "serious",
          text: "選ぶ前に、何を根拠に判断するかを言葉にしてください。"
        }
      ],
      quizIds: Array.from({ length: quizPreviewCount }, (_, index) => `${config.id}-quiz-${index + 1}` as QuizId),
      nextSceneId: `${config.id}-scene-${battleSceneNumber}` as const
    },
    {
      id: `${config.id}-scene-${battleSceneNumber}` as const,
      kind: "battle",
      title: `${config.districtName} 章末試験`,
      backgroundId: `bg-${config.id}`,
      lines: [
        {
          speakerId: "guide",
          expression: "serious",
          text: "章末試験です。間違えても復習しながら突破できます。"
        }
      ],
      battleId: `${config.id}-battle-1` as BattleId,
      rewardIds: config.rewards,
      nextSceneId: `${config.id}-scene-${rewardSceneNumber}` as const
    },
    {
      id: `${config.id}-scene-${rewardSceneNumber}` as const,
      kind: "reward",
      title: `${config.districtName} クリア`,
      backgroundId: `bg-${config.id}`,
      lines: [
        {
          speakerId: "guide",
          expression: "happy",
          text: "新しい装備と称号が記録されました。次の区画へ進めます。"
        }
      ],
      rewardIds: config.rewards
    }
  ];

  return scenes.slice(0, Math.max(config.sceneCount, config.terminalCount + 4));
}

function createBattles(config: ChapterPackConfig): readonly BattleDefinition[] {
  return Array.from({ length: config.battleCount }, (_, index) => {
    const battleNumber = index + 1;
    const start = REVIEW_QUIZ_COUNT + index * 8;
    const quizIds = Array.from({ length: 8 }, (_unused, quizIndex) => {
      const quizNumber = ((start + quizIndex) % config.quizCount) + 1;
      return `${config.id}-quiz-${quizNumber}` as QuizId;
    });

    return {
      id: `${config.id}-battle-${battleNumber}` as BattleId,
      enemyId: config.enemyIds[index % config.enemyIds.length],
      title: battleNumber === 1 ? `${config.districtName}の番人` : `${config.districtName}最終門`,
      maxPlayerHp: index === 0 ? 5 : 6,
      maxEnemyHp: index === 0 ? 8 : 10,
      quizIds
    };
  });
}

/** 設定から相互参照可能な章教材一式を生成する。 */
export function createChapterPack(config: ChapterPackConfig): ChapterPack {
  const scenes = createScenes(config);
  const terminalLessons = config.terminalLessons;
  const learningTopics: readonly LearningTopic[] = config.learningTopics.map(
    ({ key, ...topic }): LearningTopic => ({
      ...topic,
      id: createLearningTopicId(config.id, key),
      chapterId: config.id
    })
  );
  const terminalBriefings: Readonly<Record<string, TerminalBriefing>> = Object.fromEntries(
    terminalLessons.map((lesson, index) => {
      const lessonId = `${config.id}-terminal-${index + 1}` as LessonId;
      return [
        lessonId,
        {
          lessonId,
          learningTopicIds: lesson.learningTopicKeys.map((key) => createLearningTopicId(config.id, key))
        }
      ];
    })
  );
  const terminalSessions = Object.fromEntries(
    Array.from({ length: config.terminalCount }, (_unused, index) => {
      const lesson = terminalLessons[index % terminalLessons.length];
      if (!lesson) {
        throw new Error(`${config.id}: 模型端末演習のファイルが設定されていません。`);
      }

      return [`${config.id}-terminal-${index + 1}`, createTerminalSession(config, index, lesson.filePath)];
    })
  );

  return {
    chapter: {
      id: config.id,
      order: config.order,
      title: config.title,
      districtName: config.districtName,
      summary: config.summary,
      backgroundId: `bg-${config.id}`,
      firstSceneId: `${config.id}-scene-1`,
      ...(config.requiredChapterId ? { requiredChapterId: config.requiredChapterId } : {}),
      sceneIds: scenes.map((scene) => scene.id),
      rewardIds: config.rewards,
      sourceRefs: config.sourceRefs
    },
    scenes,
    quizzes: Array.from({ length: config.quizCount }, (_unused, index) => createQuiz(config, index)),
    battles: createBattles(config),
    terminalSessions,
    learningTopics,
    terminalBriefings
  };
}
