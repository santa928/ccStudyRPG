import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { LearningBriefing } from "@/components/learning/LearningBriefing";
import type { LearningTopic } from "@/domain/course/types";

const topics: readonly LearningTopic[] = [
  {
    id: "chapter-0-topic-agent-role",
    chapterId: "chapter-0",
    title: "会話回答と作業エージェントの違い",
    explanation:
      "Claude Codeは会話に答えるだけでなく、許可された範囲でファイルやコマンド結果を確認しながら作業を進めるエージェントです。",
    keyPoints: ["依頼前に任せる範囲を決める", "実行結果と差分を人が確認する"],
    workplaceExample:
      "既存機能の修正では、対象ファイルと受け入れ条件を伝え、生成された差分とテスト結果を担当者が確認します。",
    misconception:
      "Claude Codeへ依頼すれば、人間の確認なしに安全で正しい変更が完成すると思い込むこと。",
    sourceRefLabel: "Claude Code overview"
  },
  {
    id: "chapter-0-topic-safe-start",
    chapterId: "chapter-0",
    title: "安全な作業開始",
    explanation:
      "作業前に現在地と変更状態を確認すると、自分や他の担当者が進めている変更を誤って上書きする危険を減らせます。",
    keyPoints: ["作業ディレクトリを確認する", "未コミット差分を確認する"],
    workplaceExample:
      "引き継いだリポジトリでは、実装を始める前に現在のブランチと変更ファイルを確認します。",
    misconception: "変更状態を確認せず、表示されたファイルをすべて不要な差分だと決めつけること。",
    sourceRefLabel: "Claude Code common workflows"
  }
];

describe("LearningBriefing", () => {
  it("shows lesson concepts in the fixed briefing layout", () => {
    render(
      <LearningBriefing
        chapterLabel="第0章 / 演習1"
        title="模型端末演習 1"
        topics={topics}
        onStart={() => undefined}
      />
    );

    expect(screen.getByRole("heading", { name: "任務ブリーフィング" })).toBeInTheDocument();
    expect(screen.getByText("第0章 / 演習1")).toBeInTheDocument();
    expect(screen.getByText("模型端末演習 1")).toBeInTheDocument();
    expect(screen.getByText("学ぶ")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("試す")).not.toHaveAttribute("aria-current");
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getAllByRole("heading", { name: "判断ポイント" })).toHaveLength(2);
    expect(screen.getAllByRole("heading", { name: "業務例" })).toHaveLength(2);
    expect(screen.getAllByRole("heading", { name: "危険な誤解" })).toHaveLength(2);
    for (const topic of topics) {
      expect(screen.getByRole("heading", { name: topic.title })).toBeInTheDocument();
      expect(screen.getByText(topic.explanation)).toBeInTheDocument();
      for (const keyPoint of topic.keyPoints) {
        expect(screen.getByText(keyPoint)).toBeInTheDocument();
      }
      expect(screen.getByText(topic.workplaceExample)).toBeInTheDocument();
      expect(screen.getByText(topic.misconception)).toBeInTheDocument();
      expect(screen.getByText(`出典: ${topic.sourceRefLabel}`)).toBeInTheDocument();
    }

    expect(screen.getByTestId("learning-briefing")).toHaveClass(
      "h-dvh",
      "grid-rows-[auto_minmax(0,1fr)_auto]"
    );
    const contentRegion = screen.getByRole("region", { name: "教材本文" });
    expect(contentRegion).toHaveAttribute("tabindex", "0");
    expect(contentRegion).toHaveClass(
      "min-h-0",
      "overflow-y-auto",
      "focus-visible:outline",
      "focus-visible:outline-2",
      "focus-visible:outline-cyan-200"
    );
    const sourceList = screen.getByLabelText("出典一覧");
    expect(sourceList).toHaveClass("whitespace-normal", "break-words");
    expect(sourceList).not.toHaveClass("truncate");

    const startButton = screen.getByRole("button", { name: "演習へ" });
    expect(startButton).toHaveClass("!text-[#080a12]");
    expect(contentRegion).not.toContainElement(startButton);
    expect(startButton.closest("footer")).not.toBeNull();
  });

  it("starts the terminal exercise from the fixed action button", () => {
    const onStart = vi.fn();
    render(
      <LearningBriefing chapterLabel="第0章 / 演習1" title="模型端末演習 1" topics={topics} onStart={onStart} />
    );

    fireEvent.click(screen.getByRole("button", { name: "演習へ" }));

    expect(onStart).toHaveBeenCalledOnce();
  });
});
