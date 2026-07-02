"use client";

import { useState } from "react";

import { AnswerChoices } from "@/components/battle/AnswerChoices";
import { EnemySprite } from "@/components/battle/EnemySprite";
import { HpBar } from "@/components/battle/HpBar";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import { answerBattleQuestion, createBattleState, getBattleRank } from "@/domain/battle/battleEngine";
import type { BattleDefinition } from "@/domain/battle/types";
import type { Quiz } from "@/domain/course/types";

interface BattleFeedback {
  readonly correct: boolean;
  readonly explanation: string;
  readonly playerDamage: number;
  readonly enemyDamage: number;
}

export function BattleScreen({
  battle,
  quizzes,
  backgroundId,
  soundEnabled = true,
  masterVolume = 0.45,
  onWin
}: Readonly<{
  battle: BattleDefinition;
  quizzes: readonly Quiz[];
  backgroundId?: string;
  soundEnabled?: boolean;
  masterVolume?: number;
  onWin: (rank: "S" | "A" | "B" | "C") => void;
}>) {
  const [state, setState] = useState(() => createBattleState(battle));
  const [feedback, setFeedback] = useState<BattleFeedback | null>(null);
  const quiz = quizzes[state.currentQuestionIndex] ?? quizzes[quizzes.length - 1];
  const rank = getBattleRank(state.correctAnswers, state.correctAnswers + state.wrongAnswers);

  function playAnswerCue(correct: boolean): void {
    const browserWindow = window as typeof window & { webkitAudioContext?: typeof AudioContext };
    const AudioContextClass = window.AudioContext ?? browserWindow.webkitAudioContext;
    if (!soundEnabled || masterVolume <= 0 || !AudioContextClass) {
      return;
    }

    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = correct ? 740 : 180;
    gain.gain.value = Math.min(0.12, masterVolume * 0.16);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.08);
  }

  function answer(correct: boolean): void {
    playAnswerCue(correct);
    setState((current) => {
      const currentQuiz = quizzes[current.currentQuestionIndex] ?? quizzes[quizzes.length - 1];
      const next = answerBattleQuestion(current, correct);
      setFeedback({
        correct,
        explanation: currentQuiz.explanation,
        playerDamage: current.playerHp - next.playerHp,
        enemyDamage: current.enemyHp - next.enemyHp
      });
      return next;
    });
  }

  return (
    <SceneBackground backgroundId={backgroundId}>
      <section className="mx-auto flex h-dvh min-h-0 max-w-4xl flex-col gap-2 overflow-hidden px-3 py-3 sm:gap-3 sm:px-4 sm:py-4">
        <PixelPanel className="shrink-0 p-3">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <h1 className="truncate text-lg font-black text-yellow-200 sm:text-xl">{battle.title}</h1>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 sm:gap-3">
                <HpBar label="PLAYER" value={state.playerHp} max={battle.maxPlayerHp} />
                <HpBar label="ENEMY" value={state.enemyHp} max={battle.maxEnemyHp} />
              </div>
            </div>
            <EnemySprite name={battle.enemyId} />
          </div>
        </PixelPanel>
        {!state.finished ? (
          <PixelPanel className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-pink-200">INCIDENT RESPONSE</p>
            {quiz.context && (
              <p className="mb-4 border-l-4 border-pink-300 bg-black/25 p-3 text-sm leading-6 text-pink-50">
                {quiz.context}
              </p>
            )}
            <p className="mb-4 leading-7">{quiz.prompt}</p>
            <AnswerChoices quiz={quiz} onAnswer={answer} />
            {feedback && (
              <div className="mt-4 border-l-4 border-cyan-200 bg-black/30 p-3 leading-7">
                <p className={feedback.correct ? "font-bold text-green-200" : "font-bold text-pink-200"}>
                  {feedback.correct
                    ? `弱点解析成功 ENEMY -${feedback.enemyDamage}`
                    : `防壁損傷 PLAYER -${feedback.playerDamage}`}
                </p>
                <p className="text-slate-100">{feedback.explanation}</p>
              </div>
            )}
          </PixelPanel>
        ) : (
          <PixelPanel className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
            <p className="mb-3 text-center text-xl font-black text-yellow-200">試験突破 RANK {rank}</p>
            {feedback && <p className="mb-4 leading-7 text-slate-100">{feedback.explanation}</p>}
            <PixelButton onClick={() => onWin(rank)}>勝利する</PixelButton>
          </PixelPanel>
        )}
      </section>
    </SceneBackground>
  );
}
