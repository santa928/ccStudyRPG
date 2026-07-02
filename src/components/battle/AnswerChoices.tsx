import { PixelButton } from "@/components/ui/PixelButton";
import type { Quiz } from "@/domain/course/types";

export function AnswerChoices({ quiz, onAnswer }: Readonly<{ quiz: Quiz; onAnswer: (correct: boolean) => void }>) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {quiz.choices.map((choice) => (
        <PixelButton
          key={choice.id}
          className="min-w-0 px-2 py-2 text-xs leading-5 sm:px-3 sm:text-sm"
          onClick={() => onAnswer(choice.id === quiz.correctChoiceId)}
        >
          {choice.label}
        </PixelButton>
      ))}
    </div>
  );
}
