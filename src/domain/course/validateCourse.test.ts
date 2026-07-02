import { describe, expect, it } from "vitest";

import { chapterPacks } from "@/content/chapters";
import { courseRegistry } from "@/domain/course/registry";
import { validateCourse, type CourseRegistryLike } from "@/domain/course/validateCourse";
import type { ChapterId, LearningTopic, LearningTopicId, QuizId } from "@/domain/course/types";

const chapterQuotas = [
  { scenes: 6, terminals: 4, quizzes: 18, battles: 1 },
  { scenes: 6, terminals: 4, quizzes: 18, battles: 1 },
  { scenes: 7, terminals: 6, quizzes: 20, battles: 1 },
  { scenes: 7, terminals: 5, quizzes: 20, battles: 1 },
  { scenes: 6, terminals: 5, quizzes: 18, battles: 1 },
  { scenes: 6, terminals: 4, quizzes: 18, battles: 1 },
  { scenes: 7, terminals: 5, quizzes: 20, battles: 1 },
  { scenes: 6, terminals: 4, quizzes: 18, battles: 1 },
  { scenes: 8, terminals: 6, quizzes: 24, battles: 2 }
] as const;

const MIGRATED_CHAPTER_ID = "chapter-0";
const TOPIC_EXPLANATION =
  "Claude Codeの作業エージェントは、会話へ文章を返すだけでなく、許可された範囲でリポジトリのファイルやコマンド結果を読み、調査、編集、検証を順番に進めます。利用者は依頼の目的と制約を先に伝え、提案された操作の影響範囲を確認し、差分とテスト結果を読んで採用を判断します。この役割分担を理解すると、速さだけを優先して権限を広げたり、未確認の出力をそのまま採用したりせず、観測可能な根拠を残しながら安全に作業を進められます。";
const TOPIC_WORKPLACE_EXAMPLE =
  "社内リポジトリで不具合調査を依頼するときは、担当者が対象ブランチと未コミット差分を確認し、Claude Codeには読み取り中心の調査から始めてもらい、提示された原因候補とテスト結果を人間がレビューしてから修正を採用します。";
const TOPIC_MISCONCEPTION =
  "エージェントなら目的だけ伝えれば、権限付与、変更内容、実行結果を人間が確認しなくても正しく完了するという考えは危険です。";
const minimumTopicBoundaryCases = [
  {
    field: "explanation",
    patch: { explanation: "解".repeat(160) }
  },
  {
    field: "keyPoints",
    patch: { keyPoints: ["要".repeat(12), "点".repeat(12)] as const }
  },
  {
    field: "workplaceExample",
    patch: { workplaceExample: "業".repeat(60) }
  },
  {
    field: "misconception",
    patch: { misconception: "誤".repeat(40) }
  }
] satisfies readonly { field: string; patch: Partial<LearningTopic> }[];

function createTopicId(index: number): LearningTopicId {
  return `${MIGRATED_CHAPTER_ID}-topic-${index}` as LearningTopicId;
}

function createMigratedRegistry() {
  const learningTopics: readonly LearningTopic[] = Array.from({ length: 8 }, (_unused, index) => ({
    id: createTopicId(index + 1),
    chapterId: MIGRATED_CHAPTER_ID,
    title: `学習テーマ${index + 1}`,
    explanation: TOPIC_EXPLANATION,
    keyPoints: [
      "依頼前に目的、対象範囲、完了条件を具体的に言語化する",
      "変更差分とコマンド結果を読み、人間が最終判断を行う"
    ],
    workplaceExample: TOPIC_WORKPLACE_EXAMPLE,
    misconception: TOPIC_MISCONCEPTION,
    sourceRefLabel: "Claude Code overview"
  }));
  const chapters = courseRegistry.chapters.map((chapter) =>
    chapter.id === MIGRATED_CHAPTER_ID
      ? {
          ...chapter,
          sourceRefs: chapter.sourceRefs.map((sourceRef) => ({
            ...sourceRef,
            url:
              sourceRef.label === "Claude Code overview"
                ? "https://code.claude.com/docs/en/overview"
                : "https://code.claude.com/docs/en/common-workflows"
          }))
        }
      : chapter
  );
  const quizzes = courseRegistry.quizzes.map((quiz) => {
    if (!quiz.id.startsWith(`${MIGRATED_CHAPTER_ID}-quiz-`)) {
      return quiz;
    }

    const quizNumber = Number(quiz.id.split("-").at(-1));
    return {
      ...quiz,
      learningTopicId: createTopicId(((quizNumber - 1) % 8) + 1)
    };
  });

  return {
    ...courseRegistry,
    chapters,
    quizzes,
    learningTopics: [
      ...learningTopics,
      ...courseRegistry.learningTopics.filter((topic) => topic.chapterId !== MIGRATED_CHAPTER_ID)
    ],
    terminalBriefings: {
      ...courseRegistry.terminalBriefings,
      "chapter-0-terminal-1": {
        lessonId: "chapter-0-terminal-1",
        learningTopicIds: [createTopicId(1), createTopicId(2)]
      },
      "chapter-0-terminal-2": {
        lessonId: "chapter-0-terminal-2",
        learningTopicIds: [createTopicId(3), createTopicId(4)]
      },
      "chapter-0-terminal-3": {
        lessonId: "chapter-0-terminal-3",
        learningTopicIds: [createTopicId(5), createTopicId(6)]
      },
      "chapter-0-terminal-4": {
        lessonId: "chapter-0-terminal-4",
        learningTopicIds: [createTopicId(7), createTopicId(8)]
      }
    }
  };
}

function normalizeGeneratedPrompt(prompt: string): string {
  return prompt
    .replace(/\s作業開始時にこの判断を使うなら、最も安全な選択はどれですか？$/, "")
    .replace(/\sチームレビューで根拠を説明するなら、どれを選ぶべきですか？$/, "")
    .replace(/\s失敗を避けたい本番前確認として、どれが最も適切ですか？$/, "")
    .replace(/\sClaude Codeへ追加依頼するとき、どの理解を前提にするとよいですか？$/, "")
    .replace(/\s現場シナリオ:.*$/, "")
    .trim();
}

describe("validateCourse", () => {
  it("accepts the bundled course", () => {
    expect(validateCourse(courseRegistry)).toEqual([]);
  });

  it("contains at least 174 quizzes", () => {
    expect(courseRegistry.quizzes.length).toBeGreaterThanOrEqual(174);
  });

  it("meets the per-chapter content quotas", () => {
    chapterPacks.forEach((pack, index) => {
      const quota = chapterQuotas[index];

      expect(pack.scenes.length).toBeGreaterThanOrEqual(quota.scenes);
      expect(Object.keys(pack.terminalSessions).length).toBeGreaterThanOrEqual(quota.terminals);
      expect(pack.quizzes.length).toBeGreaterThanOrEqual(quota.quizzes);
      expect(pack.battles.length).toBeGreaterThanOrEqual(quota.battles);
    });
  });

  it("bundles all topics without migration-only markers", () => {
    expect(courseRegistry.learningTopics).toHaveLength(72);
    expect("migratedChapterIds" in courseRegistry).toBe(false);
    expect(chapterPacks.every((pack) => !("isTopicMigrated" in pack))).toBe(true);
  });

  it("keeps each chapter review set distinct from battle exam questions", () => {
    for (const pack of chapterPacks) {
      const reviewQuizIds = new Set(
        pack.scenes.filter((scene) => scene.kind === "quiz").flatMap((scene) => scene.quizIds ?? [])
      );
      const battleQuizIds = new Set(pack.battles.flatMap((battle) => battle.quizIds));
      const overlap = Array.from(reviewQuizIds).filter((quizId) => battleQuizIds.has(quizId));

      expect(overlap, `${pack.chapter.id} review/battle overlap`).toEqual([]);
    }
  });

  it("uses eight different review learning points in every chapter", () => {
    for (const pack of chapterPacks) {
      const reviewQuizIds = pack.scenes
        .filter((scene) => scene.kind === "quiz")
        .flatMap((scene) => scene.quizIds ?? []) as readonly QuizId[];
      const reviewPrompts = reviewQuizIds.map(
        (quizId) => normalizeGeneratedPrompt(pack.quizzes.find((quiz) => quiz.id === quizId)?.prompt ?? "")
      );

      expect(new Set(reviewPrompts).size, `${pack.chapter.id} review prompts`).toBeGreaterThanOrEqual(8);
    }
  });

  it("uses scenario-style prompts for battle exams", () => {
    for (const pack of chapterPacks) {
      const battleQuizIds = pack.battles.flatMap((battle) => battle.quizIds);
      const battlePrompts = battleQuizIds.map((quizId) => pack.quizzes.find((quiz) => quiz.id === quizId)?.prompt ?? "");

      expect(battlePrompts.every((prompt) => prompt.includes("現場シナリオ:")), `${pack.chapter.id} battle prompts`).toBe(
        true
      );
    }
  });

  it("provides substantial explanations for bundled quizzes", () => {
    for (const quiz of courseRegistry.quizzes) {
      expect(quiz.explanation.length, `${quiz.id} explanation`).toBeGreaterThanOrEqual(80);
    }
  });

  it("accepts a completely connected migrated chapter", () => {
    expect(validateCourse(createMigratedRegistry())).toEqual([]);
  });

  it("rejects a migrated chapter unless it has exactly eight unique topics", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: [...registry.learningTopics, { ...registry.learningTopics[0] }]
    };

    expect(validateCourse(malformedRegistry)).toContain("chapter-0: learning topic id が重複しています。");
  });

  it("keeps strict validation enabled when all topics are deleted from a migrated chapter", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.filter((topic) => topic.chapterId !== MIGRATED_CHAPTER_ID)
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0: 学習テーマは重複なしで8件必要です。"
    );
  });

  it("rejects globally duplicated learning topic ids", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: [
        ...registry.learningTopics,
        {
          ...registry.learningTopics[0],
          chapterId: "chapter-1" as const
        }
      ]
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "learning topic id がグローバルに重複しています: chapter-0-topic-1"
    );
  });

  it("rejects a learning topic id whose prefix differs from its chapter id", () => {
    const registry = createMigratedRegistry();
    const malformedTopicId = "chapter-1-topic-wrong-prefix" as LearningTopicId;
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, id: malformedTopicId } : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      `${malformedTopicId}: topic.id がchapterId prefixと一致しません。`
    );
  });

  it("rejects a learning topic assigned to a chapter that does not exist", () => {
    const registry = createMigratedRegistry();
    const missingChapterId = "chapter-99" as ChapterId;
    const orphanTopicId = "chapter-99-topic-orphan" as LearningTopicId;
    const malformedRegistry = {
      ...registry,
      learningTopics: [
        ...registry.learningTopics,
        {
          ...registry.learningTopics[0],
          id: orphanTopicId,
          chapterId: missingChapterId
        }
      ]
    };

    expect(validateCourse(malformedRegistry)).toContain(
      `${orphanTopicId}: chapterId ${missingChapterId} が存在しません。`
    );
  });

  it("rejects a short topic explanation", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, explanation: "解".repeat(159) } : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-topic-1: explanation は160文字以上必要です。"
    );
  });

  it("rejects a topic with fewer than two key points", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0
          ? {
              ...topic,
              keyPoints: ["依頼前に目的と対象範囲を具体的に言語化する"] as unknown as LearningTopic["keyPoints"]
            }
          : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain("chapter-0-topic-1: keyPoints は2件必要です。");
  });

  it("rejects a topic with more than two key points", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0
          ? {
              ...topic,
              keyPoints: [
                "依頼前に目的と対象範囲を具体的に言語化する",
                "差分とコマンド結果を読んで採用を判断する",
                "検証結果をチームへ共有して根拠を残す"
              ] as unknown as LearningTopic["keyPoints"]
            }
          : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain("chapter-0-topic-1: keyPoints は2件必要です。");
  });

  it("rejects a key point shorter than twelve characters", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0
          ? {
              ...topic,
              keyPoints: ["12345678901", topic.keyPoints[1]] as const
            }
          : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-topic-1: keyPoints[0] は12文字以上必要です。"
    );
  });

  it("rejects a workplace example shorter than sixty characters", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, workplaceExample: "業".repeat(59) } : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-topic-1: workplaceExample は60文字以上必要です。"
    );
  });

  it("rejects a misconception shorter than forty characters", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, misconception: "誤".repeat(39) } : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-topic-1: misconception は40文字以上必要です。"
    );
  });

  it.each(minimumTopicBoundaryCases)("accepts $field at its exact minimum length", ({ patch }) => {
    const registry = createMigratedRegistry();
    const boundaryRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, ...patch } : topic
      )
    };

    expect(validateCourse(boundaryRegistry)).toEqual([]);
  });

  it("rejects an empty topic source label explicitly", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, sourceRefLabel: "   " } : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain("chapter-0-topic-1: sourceRefLabel が空です。");
  });

  it("rejects a topic whose source label is absent from the chapter", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.map((topic, index) =>
        index === 0 ? { ...topic, sourceRefLabel: "存在しない資料" } : topic
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-topic-1: sourceRefLabel が章のsourceRefsに存在しません。"
    );
  });

  it("rejects an empty chapter source label explicitly", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      chapters: registry.chapters.map((chapter) =>
        chapter.id === MIGRATED_CHAPTER_ID
          ? {
              ...chapter,
              sourceRefs: chapter.sourceRefs.map((sourceRef, index) =>
                index === 0 ? { ...sourceRef, label: "   " } : sourceRef
              )
            }
          : chapter
      )
    };

    expect(validateCourse(malformedRegistry)).toContain("chapter-0: sourceRef.label が空です。");
  });

  it("rejects a noncanonical official URL in a migrated chapter", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      chapters: registry.chapters.map((chapter) =>
        chapter.id === MIGRATED_CHAPTER_ID
          ? {
              ...chapter,
              sourceRefs: chapter.sourceRefs.map((sourceRef, index) =>
                index === 0
                  ? {
                      ...sourceRef,
                      url: "https://docs.anthropic.com/en/docs/claude-code/overview"
                    }
                  : sourceRef
              )
            }
          : chapter
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0: sourceRef は現行Claude Code公式URLである必要があります。"
    );
  });

  it("rejects an empty migrated terminal briefing", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      terminalBriefings: {
        ...registry.terminalBriefings,
        "chapter-0-terminal-1": {
          ...registry.terminalBriefings["chapter-0-terminal-1"],
          learningTopicIds: []
        }
      }
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-terminal-1: learningTopicIds が空です。"
    );
  });

  it("rejects an empty terminal briefing even when the lesson follows review", () => {
    const registry = createMigratedRegistry();
    const existingChapter = registry.chapters.find((chapter) => chapter.id === MIGRATED_CHAPTER_ID)!;
    const existingSession = registry.terminalSessions["chapter-0-terminal-1"];
    const postReviewScene = {
      id: "chapter-0-scene-99" as const,
      kind: "terminal" as const,
      title: "Review後の模型端末演習",
      backgroundId: "bg-chapter-0",
      lines: [],
      terminalLessonId: "chapter-0-terminal-99" as const
    };
    const malformedRegistry = {
      ...registry,
      chapters: registry.chapters.map((chapter) =>
        chapter.id === MIGRATED_CHAPTER_ID
          ? { ...chapter, sceneIds: [...existingChapter.sceneIds, postReviewScene.id] }
          : chapter
      ),
      scenes: [...registry.scenes, postReviewScene],
      terminalSessions: {
        ...registry.terminalSessions,
        "chapter-0-terminal-99": existingSession
      },
      terminalBriefings: {
        ...registry.terminalBriefings,
        "chapter-0-terminal-99": {
          lessonId: "chapter-0-terminal-99" as const,
          learningTopicIds: []
        }
      }
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-terminal-99: learningTopicIds が空です。"
    );
  });

  it("uses chapter scene order when deciding whether a topic was learned before review", () => {
    const registry = createMigratedRegistry();
    const existingChapter = registry.chapters.find((chapter) => chapter.id === MIGRATED_CHAPTER_ID)!;
    const existingSession = registry.terminalSessions["chapter-0-terminal-1"];
    const postReviewScene = {
      id: "chapter-0-scene-99" as const,
      kind: "terminal" as const,
      title: "Review後の模型端末演習",
      backgroundId: "bg-chapter-0",
      lines: [],
      terminalLessonId: "chapter-0-terminal-99" as const
    };
    const malformedRegistry = {
      ...registry,
      chapters: registry.chapters.map((chapter) =>
        chapter.id === MIGRATED_CHAPTER_ID
          ? { ...chapter, sceneIds: [...existingChapter.sceneIds, postReviewScene.id] }
          : chapter
      ),
      // グローバル配列順ではReview前だが、章のsceneIds順ではReview後に置く。
      scenes: [postReviewScene, ...registry.scenes],
      terminalSessions: {
        ...registry.terminalSessions,
        "chapter-0-terminal-99": existingSession
      },
      terminalBriefings: {
        ...registry.terminalBriefings,
        "chapter-0-terminal-1": {
          ...registry.terminalBriefings["chapter-0-terminal-1"],
          learningTopicIds: [createTopicId(2)]
        },
        "chapter-0-terminal-99": {
          lessonId: "chapter-0-terminal-99" as const,
          learningTopicIds: [createTopicId(1)]
        }
      }
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-quiz-1: Review前の模型端末演習に学習テーマがありません。"
    );
  });

  it("rejects a topic assigned to more than one terminal lesson", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      terminalBriefings: {
        ...registry.terminalBriefings,
        "chapter-0-terminal-2": {
          ...registry.terminalBriefings["chapter-0-terminal-2"],
          learningTopicIds: [
            ...registry.terminalBriefings["chapter-0-terminal-2"].learningTopicIds,
            createTopicId(1)
          ]
        }
      }
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-topic-1: Review前の模型端末演習へちょうど1回割り当てる必要があります。"
    );
  });

  it("rejects a migrated chapter with seven unique topics", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: registry.learningTopics.filter((topic) => topic.id !== createTopicId(8))
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0: 学習テーマは重複なしで8件必要です。"
    );
  });

  it("rejects a migrated chapter with nine unique topics", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      learningTopics: [
        ...registry.learningTopics,
        {
          ...registry.learningTopics[0],
          id: createTopicId(9),
          title: "学習テーマ9"
        }
      ]
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0: 学習テーマは重複なしで8件必要です。"
    );
  });

  it("rejects a review quiz whose topic was not assigned before review", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      terminalBriefings: {
        ...registry.terminalBriefings,
        "chapter-0-terminal-1": {
          ...registry.terminalBriefings["chapter-0-terminal-1"],
          learningTopicIds: [createTopicId(2)]
        }
      }
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0-quiz-1: Review前の模型端末演習に学習テーマがありません。"
    );
  });

  it("rejects a review quiz without a learning topic link", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      quizzes: registry.quizzes.map((quiz) => {
        if (quiz.id !== "chapter-0-quiz-1") {
          return quiz;
        }
        const { learningTopicId: _unused, ...quizWithoutTopic } = quiz;
        return quizWithoutTopic;
      })
    };

    expect(validateCourse(malformedRegistry as unknown as CourseRegistryLike)).toContain(
      "chapter-0-quiz-1: Review問題が章の学習テーマへ接続されていません。"
    );
  });

  it("rejects review quizzes that do not link to eight distinct topics", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      quizzes: registry.quizzes.map((quiz) =>
        quiz.id === "chapter-0-quiz-2" ? { ...quiz, learningTopicId: createTopicId(1) } : quiz
      )
    };

    expect(validateCourse(malformedRegistry)).toContain(
      "chapter-0: Review 8問は8件の異なる学習テーマへ接続する必要があります。"
    );
  });

  it("rejects a battle quiz without a chapter topic", () => {
    const registry = createMigratedRegistry();
    const malformedRegistry = {
      ...registry,
      quizzes: registry.quizzes.map((quiz) => {
        if (quiz.id !== "chapter-0-quiz-9") {
          return quiz;
        }
        const { learningTopicId: _unused, ...quizWithoutTopic } = quiz;
        return quizWithoutTopic;
      })
    };

    expect(validateCourse(malformedRegistry as unknown as CourseRegistryLike)).toContain(
      "chapter-0-quiz-9: Battle問題が章の学習テーマへ接続されていません。"
    );
  });
});
