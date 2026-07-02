import { describe, expect, it } from "vitest";

import type { BattleDefinition, BattleState } from "@/domain/battle/types";
import { answerBattleQuestion, createBattleState, getBattleRank } from "@/domain/battle/battleEngine";

const battle: BattleDefinition = {
  id: "chapter-0-battle-1",
  enemyId: "enemy-cache-wisp",
  title: "キャッシュの影",
  maxPlayerHp: 3,
  maxEnemyHp: 2,
  quizIds: ["chapter-0-quiz-1", "chapter-0-quiz-2"]
};

describe("battle engine", () => {
  it("creates initial battle state", () => {
    const state = createBattleState(battle);

    expect(state.playerHp).toBe(3);
    expect(state.enemyHp).toBe(2);
    expect(state.currentQuestionIndex).toBe(0);
  });

  it("damages enemy for correct answer and player for wrong answer", () => {
    const initial: BattleState = createBattleState(battle);
    const correct = answerBattleQuestion(initial, true);
    const wrong = answerBattleQuestion(correct, false);

    expect(correct.enemyHp).toBe(1);
    expect(correct.correctAnswers).toBe(1);
    expect(wrong.playerHp).toBe(2);
    expect(wrong.wrongAnswers).toBe(1);
  });

  it("calculates rank by accuracy", () => {
    expect(getBattleRank(10, 10)).toBe("S");
    expect(getBattleRank(8, 10)).toBe("A");
    expect(getBattleRank(6, 10)).toBe("B");
    expect(getBattleRank(4, 10)).toBe("C");
  });
});
