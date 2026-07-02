import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import type { LearningTopic } from "@/domain/course/types";

interface LearningBriefingProps {
  readonly chapterLabel: string;
  readonly title: string;
  readonly topics: readonly LearningTopic[];
  readonly backgroundId?: string;
  readonly onStart: () => void;
}

function collectSourceLabels(topics: readonly LearningTopic[]): readonly string[] {
  return [...new Set(topics.map((topic) => topic.sourceRefLabel))];
}

/**
 * 模型端末を開く前に、演習で使う概念と判断基準を固定viewport内で提示する。
 */
export function LearningBriefing({ chapterLabel, title, topics, backgroundId, onStart }: LearningBriefingProps) {
  const sourceLabels = collectSourceLabels(topics);

  return (
    <SceneBackground backgroundId={backgroundId}>
      <section
        data-testid="learning-briefing"
        className="mx-auto grid h-dvh min-h-0 w-full max-w-5xl grid-rows-[auto_minmax(0,1fr)_auto] gap-2 overflow-hidden px-3 py-3 sm:gap-3 sm:px-5"
      >
        <header className="border-2 border-cyan-300/70 bg-[#050714]/90 px-3 py-2 shadow-[0_0_20px_rgba(56,232,255,0.16)] backdrop-blur-sm sm:px-5">
          <div className="flex min-w-0 items-center justify-between gap-3 border-b border-cyan-300/35 pb-2">
            <p className="pixel-font truncate text-xs font-bold text-cyan-100 sm:text-sm">{chapterLabel}</p>
            <ol aria-label="学習段階" className="grid shrink-0 grid-cols-2 border border-cyan-300/35 text-xs sm:text-sm">
              <li aria-current="step" className="bg-cyan-300 px-4 py-1 font-bold text-[#050714] sm:px-8">
                学ぶ
              </li>
              <li className="border-l border-cyan-300/35 bg-[#111526] px-4 py-1 text-slate-400 sm:px-8">試す</li>
            </ol>
          </div>
          <div className="flex min-w-0 items-baseline justify-between gap-3 pt-2">
            <h1 className="pixel-font shrink-0 text-xl font-bold text-cyan-200 sm:text-2xl">任務ブリーフィング</h1>
            <p className="truncate text-xs text-slate-200 sm:text-sm">{title}</p>
          </div>
        </header>

        <PixelPanel className="min-h-0 overflow-hidden !p-0">
          <div
            data-testid="learning-topic-scroll"
            role="region"
            aria-label="教材本文"
            tabIndex={0}
            className="h-full min-h-0 overflow-y-auto overscroll-contain px-4 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cyan-200 sm:px-6"
          >
            {topics.map((topic, index) => (
              <article
                key={topic.id}
                className="border-b border-cyan-300/35 py-4 last:border-b-0 sm:py-5"
                aria-labelledby={`${topic.id}-title`}
              >
                <div className="mb-4 flex items-start gap-3">
                  <span
                    className="pixel-font mt-0.5 border border-cyan-300/55 px-2 py-1 text-xs font-bold text-cyan-200"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h2 id={`${topic.id}-title`} className="pixel-font text-lg font-bold text-yellow-100 sm:text-xl">
                      {topic.title}
                    </h2>
                    <section className="mt-3">
                      <h3 className="pixel-font text-sm font-bold text-cyan-200 sm:text-base">説明</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                        {topic.explanation}
                      </p>
                    </section>
                  </div>
                </div>

                <div className="grid gap-4 border-t border-dashed border-cyan-300/30 pt-4 lg:grid-cols-2 lg:gap-x-7">
                  <section>
                    <h3 className="pixel-font text-sm font-bold text-green-300 sm:text-base">判断ポイント</h3>
                    <ul className="mt-2 grid gap-1.5 text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                      {topic.keyPoints.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="text-green-300" aria-hidden="true">
                            ■
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="pixel-font text-sm font-bold text-cyan-200 sm:text-base">業務例</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-100 sm:text-base sm:leading-7">
                      {topic.workplaceExample}
                    </p>
                  </section>
                </div>

                <section className="mt-4 border-l-2 border-[#ff4f8b] bg-[#21091c]/65 px-3 py-3">
                  <h3 className="pixel-font text-sm font-bold text-[#ff70a6] sm:text-base">危険な誤解</h3>
                  <p className="mt-1 text-sm leading-6 text-pink-50 sm:text-base sm:leading-7">{topic.misconception}</p>
                </section>
              </article>
            ))}
          </div>
        </PixelPanel>

        <footer className="grid min-w-0 gap-2 border-2 border-cyan-300/70 bg-[#050714]/92 p-2 shadow-[0_0_20px_rgba(56,232,255,0.14)] backdrop-blur-sm sm:grid-cols-[minmax(0,1fr)_minmax(220px,0.34fr)] sm:items-stretch">
          <div className="min-w-0 border border-cyan-300/25 px-3 py-2">
            <p className="pixel-font text-[0.7rem] font-bold text-cyan-200 sm:text-xs">出典</p>
            <p
              aria-label="出典一覧"
              className="whitespace-normal break-words text-xs leading-5 text-slate-200 sm:text-sm"
            >
              {sourceLabels.map((label, index) => (
                <span key={label}>
                  {index > 0 ? <span aria-hidden="true"> / </span> : null}
                  <span>{`出典: ${label}`}</span>
                </span>
              ))}
            </p>
          </div>
          <PixelButton
            type="button"
            onClick={onStart}
            className="pixel-font border-yellow-200 bg-yellow-300 py-2 text-base !text-[#080a12] shadow-[4px_4px_0_#8f6f00,0_0_16px_rgba(255,230,109,0.35)] hover:bg-yellow-200 sm:text-lg"
          >
            演習へ
          </PixelButton>
        </footer>
      </section>
    </SceneBackground>
  );
}
