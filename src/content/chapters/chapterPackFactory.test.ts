import { describe, expect, it } from "vitest";

import {
  createChapterPack,
  type ChapterPackConfig,
  type LearningTopicSeed
} from "@/content/chapters/chapterPackFactory";

const LONG_EXPLANATION =
  "Claude Codeの作業エージェントは、会話へ文章を返すだけでなく、許可された範囲でリポジトリのファイルやコマンド結果を読み、調査、編集、検証を順番に進めます。利用者は依頼の目的と制約を先に伝え、提案された操作の影響範囲を確認し、差分とテスト結果を読んで採用を判断します。この役割分担を理解すると、速さだけを優先して権限を広げたり、未確認の出力をそのまま採用したりせず、観測可能な根拠を残しながら安全に作業を進められます。";
const LONG_WORKPLACE_EXAMPLE =
  "社内リポジトリで不具合調査を依頼するときは、担当者が対象ブランチと未コミット差分を確認し、Claude Codeには読み取り中心の調査から始めてもらい、提示された原因候補とテスト結果を人間がレビューしてから修正を採用します。";
const LONG_MISCONCEPTION =
  "エージェントなら目的だけ伝えれば、権限付与、変更内容、実行結果を人間が確認しなくても正しく完了するという考えは危険です。";

function createTopic(key: string, title: string): LearningTopicSeed {
  return {
    key,
    title,
    explanation: LONG_EXPLANATION,
    keyPoints: [
      "依頼前に目的、対象範囲、完了条件を具体的に言語化する",
      "変更差分とコマンド結果を読み、人間が最終判断を行う"
    ],
    workplaceExample: LONG_WORKPLACE_EXAMPLE,
    misconception: LONG_MISCONCEPTION,
    sourceRefLabel: "Claude Code overview"
  };
}

function createFactoryFixture(): ChapterPackConfig {
  return {
    id: "chapter-0",
    order: 0,
    title: "契約テスト章",
    districtName: "テスト区画",
    summary: "学習テーマと演習と問題の接続を確認する。",
    sceneCount: 5,
    terminalCount: 1,
    quizCount: 10,
    battleCount: 1,
    rewards: ["reward-factory-fixture"],
    enemyIds: ["enemy-factory-fixture"],
    sourceRefs: [
      {
        label: "Claude Code overview",
        url: "https://code.claude.com/docs/en/overview",
        usedFor: "作業エージェントの役割"
      }
    ],
    learningTopics: [
      createTopic("agent-role", "作業エージェントの役割"),
      createTopic("human-review", "人間による確認")
    ],
    terminalLessons: [
      {
        filePath: "README.md",
        learningTopicKeys: ["agent-role", "human-review"]
      }
    ],
    quizSeeds: [
      {
        learningTopicKey: "agent-role",
        prompt: "作業エージェントの特徴はどれですか？",
        correct: "ファイルやコマンド結果を見ながら作業する",
        distractors: ["会話だけを返す", "権限確認が不要になる", "人間のレビューを禁止する"],
        explanation: "作業対象とツール結果を観測しながら進める点が特徴です。",
        category: "concept",
        difficulty: 1
      },
      {
        learningTopicKey: "human-review",
        prompt: "利用者に残る役割はどれですか？",
        correct: "差分と検証結果を確認して採用を判断する",
        distractors: ["出力を無条件で採用する", "常に全権限を渡す", "検証を省略する"],
        explanation: "最終的な権限付与と採用判断は利用者が担います。",
        category: "safety",
        difficulty: 1
      }
    ]
  };
}

describe("createChapterPack", () => {
  it("connects generated topics to terminal lessons and quizzes", () => {
    const pack = createChapterPack(createFactoryFixture());

    expect(pack.learningTopics.map((topic) => topic.id)).toEqual([
      "chapter-0-topic-agent-role",
      "chapter-0-topic-human-review"
    ]);
    expect(pack.terminalBriefings["chapter-0-terminal-1"].learningTopicIds).toEqual([
      "chapter-0-topic-agent-role",
      "chapter-0-topic-human-review"
    ]);
    expect(pack.quizzes[0].learningTopicId).toBe("chapter-0-topic-agent-role");
    expect(pack.quizzes[8].learningTopicId).toBe("chapter-0-topic-agent-role");
  });

});
