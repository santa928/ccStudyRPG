import type { BattleId, QuizId } from "@/domain/course/types";

export interface BattleDefinition {
  readonly id: BattleId;
  readonly enemyId: string;
  readonly title: string;
  readonly maxPlayerHp: number;
  readonly maxEnemyHp: number;
  readonly quizIds: readonly QuizId[];
}

export interface BattleState {
  readonly battleId: BattleId;
  readonly playerHp: number;
  readonly enemyHp: number;
  readonly currentQuestionIndex: number;
  readonly correctAnswers: number;
  readonly wrongAnswers: number;
  readonly finished: boolean;
}
