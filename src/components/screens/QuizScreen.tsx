"use client";

import { useState } from "react";

import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import type { Quiz } from "@/domain/course/types";

export function QuizScreen({
  quizzes,
  backgroundId,
  onComplete
}: Readonly<{ quizzes: readonly Quiz[]; backgroundId?: string; onComplete: () => void }>) {
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const quiz = quizzes[quizIndex] ?? quizzes[quizzes.length - 1];
  const correct = selectedChoiceId === quiz.correctChoiceId;
  const finalQuestion = quizIndex >= quizzes.length - 1;

  function goNext(): void {
    if (finalQuestion) {
      onComplete();
      return;
    }

    setQuizIndex((current) => current + 1);
    setSelectedChoiceId(null);
  }

  return (
    <SceneBackground backgroundId={backgroundId}>
      <section className="mx-auto flex h-dvh min-h-0 max-w-3xl flex-col gap-2 overflow-hidden px-3 py-3 sm:gap-3 sm:px-4 sm:py-4">
        <PixelPanel className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
            REVIEW {quizIndex + 1}/{quizzes.length}
          </p>
          {quiz.context && (
            <p className="mb-4 border-l-4 border-cyan-200 bg-black/25 p-3 text-sm leading-6 text-cyan-50">
              {quiz.context}
            </p>
          )}
          <h1 className="mb-4 text-xl font-bold text-yellow-200">{quiz.prompt}</h1>
          <div className="grid gap-3">
            {quiz.choices.map((choice) => (
              <PixelButton
                key={choice.id}
                onClick={() => setSelectedChoiceId(choice.id)}
                className={selectedChoiceId === choice.id ? "border-yellow-200 bg-[#14245a]" : undefined}
              >
                {choice.label}
              </PixelButton>
            ))}
          </div>
          {selectedChoiceId && (
            <div className="mt-4 leading-7 text-slate-100">
              <p className={correct ? "text-green-200" : "text-pink-200"}>{correct ? "正解" : "もう一度確認"}</p>
              <p>{quiz.explanation}</p>
            </div>
          )}
        </PixelPanel>
        {correct && (
          <PixelButton className="shrink-0" onClick={goNext}>
            {finalQuestion ? "復習完了" : "次の問題へ"}
          </PixelButton>
        )}
      </section>
    </SceneBackground>
  );
}
