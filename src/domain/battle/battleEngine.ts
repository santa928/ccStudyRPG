import type { BattleDefinition, BattleState } from "@/domain/battle/types";

/**
 * Creates a fresh battle state from a chapter battle definition.
 */
export function createBattleState(battle: BattleDefinition): BattleState {
  return {
    battleId: battle.id,
    playerHp: battle.maxPlayerHp,
    enemyHp: battle.maxEnemyHp,
    currentQuestionIndex: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    finished: false
  };
}

/**
 * Applies one quiz answer to the battle state.
 */
export function answerBattleQuestion(state: BattleState, correct: boolean): BattleState {
  const enemyHp = correct ? Math.max(0, state.enemyHp - 1) : state.enemyHp;
  const playerHp = correct ? state.playerHp : Math.max(1, state.playerHp - 1);
  const nextIndex = state.currentQuestionIndex + 1;

  return {
    ...state,
    playerHp,
    enemyHp,
    currentQuestionIndex: nextIndex,
    correctAnswers: state.correctAnswers + (correct ? 1 : 0),
    wrongAnswers: state.wrongAnswers + (correct ? 0 : 1),
    finished: enemyHp === 0
  };
}

/**
 * Converts battle answer accuracy into the reward rank shown by the game UI.
 */
export function getBattleRank(correctAnswers: number, totalAnswers: number): "S" | "A" | "B" | "C" {
  const accuracy = totalAnswers === 0 ? 0 : correctAnswers / totalAnswers;

  if (accuracy >= 0.95) {
    return "S";
  }

  if (accuracy >= 0.8) {
    return "A";
  }

  if (accuracy >= 0.6) {
    return "B";
  }

  return "C";
}
