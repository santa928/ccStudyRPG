import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { BattleScreen } from "@/components/screens/BattleScreen";
import type { BattleDefinition } from "@/domain/battle/types";
import type { Quiz } from "@/domain/course/types";

const battle: BattleDefinition = {
  id: "chapter-0-battle-1",
  enemyId: "enemy-cache-wisp",
  title: "キャッシュの影",
  maxPlayerHp: 3,
  maxEnemyHp: 2,
  quizIds: ["chapter-0-quiz-1", "chapter-0-quiz-2"]
};

const quizzes: readonly Quiz[] = [
  {
    id: "chapter-0-quiz-1",
    learningTopicId: "chapter-0-topic-agent-role",
    prompt: "最初の確認は？",
    choices: [
      { id: "a", label: "削除" },
      { id: "b", label: "読む" },
      { id: "c", label: "隠す" },
      { id: "d", label: "急ぐ" }
    ],
    correctChoiceId: "b",
    explanation: "まず読む。",
    category: "concept",
    difficulty: 1
  },
  {
    id: "chapter-0-quiz-2",
    learningTopicId: "chapter-0-topic-preflight-safety",
    prompt: "次の確認は？",
    choices: [
      { id: "a", label: "差分を見る" },
      { id: "b", label: "放置" },
      { id: "c", label: "秘密を貼る" },
      { id: "d", label: "無視" }
    ],
    correctChoiceId: "a",
    explanation: "差分を見る。",
    category: "git",
    difficulty: 1
  }
];

describe("BattleScreen", () => {
  it("shows victory after enough correct answers", () => {
    const onWin = vi.fn();
    render(<BattleScreen battle={battle} quizzes={quizzes} onWin={onWin} />);

    fireEvent.click(screen.getByRole("button", { name: "読む" }));
    fireEvent.click(screen.getByRole("button", { name: "差分を見る" }));
    fireEvent.click(screen.getByRole("button", { name: "勝利する" }));

    expect(onWin).toHaveBeenCalledOnce();
  });
});
