import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TerminalLessonScreen } from "@/components/screens/TerminalLessonScreen";
import type { LearningTopic } from "@/domain/course/types";
import type { TerminalSession } from "@/domain/terminal/types";

const session: TerminalSession = {
  cwd: "/training",
  files: {
    type: "directory",
    children: {
      training: {
        type: "directory",
        children: {
          "README.md": { type: "file", content: "hello\n" }
        }
      }
    }
  },
  git: { branch: "main", stagedFiles: [], modifiedFiles: [] },
  history: []
};

const learningTopics: readonly LearningTopic[] = [
  {
    id: "chapter-0-topic-agent-role",
    chapterId: "chapter-0",
    title: "会話回答と作業エージェントの違い",
    explanation: "Claude Codeがファイルとコマンド結果を読みながら作業する役割を確認します。",
    keyPoints: ["作業範囲を依頼前に決める", "差分と検証結果を人が確認する"],
    workplaceExample: "社内リポジトリでは対象と完了条件を伝え、担当者が差分とテスト結果を確認します。",
    misconception: "依頼後は人間の確認が不要になると思い込むこと。",
    sourceRefLabel: "Claude Code overview"
  }
];

function renderLesson(showCommandChips = true) {
  return render(
    <TerminalLessonScreen
      chapterLabel="第0章 / 演習1"
      title="模型端末"
      initialSession={session}
      learningTopics={learningTopics}
      showCommandChips={showCommandChips}
      onComplete={() => undefined}
    />
  );
}

describe("TerminalLessonScreen", () => {
  it("moves from the briefing to the terminal and back", () => {
    renderLesson();

    expect(screen.getByText(learningTopics[0].title)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "演習へ" })).toBeInTheDocument();
    expect(screen.queryByLabelText("コマンド入力")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "演習へ" }));
    expect(screen.getByLabelText("コマンド入力")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "解説を見直す" }));
    expect(screen.getByText(learningTopics[0].title)).toBeInTheDocument();
    expect(screen.queryByLabelText("コマンド入力")).not.toBeInTheDocument();
  });

  it("explains command meaning before the learner runs terminal commands", () => {
    renderLesson();
    fireEvent.click(screen.getByRole("button", { name: "演習へ" }));

    expect(screen.getAllByText("pwd").length).toBeGreaterThan(0);
    expect(screen.getByText("いまいる場所を確認する")).toBeInTheDocument();
    expect(screen.getAllByText("ls").length).toBeGreaterThan(0);
    expect(screen.getByText("この場所にあるファイルを一覧する")).toBeInTheDocument();
    expect(screen.getAllByText("cat README.md").length).toBeGreaterThan(0);
    expect(screen.getByText("ファイル本文を読む")).toBeInTheDocument();
    expect(screen.getAllByText("git status").length).toBeGreaterThan(0);
    expect(screen.getByText("変更中のファイルがあるか確認する")).toBeInTheDocument();
  });

  it("runs command chips and prints output", () => {
    renderLesson();
    fireEvent.click(screen.getByRole("button", { name: "演習へ" }));

    fireEvent.click(screen.getByRole("button", { name: "pwd" }));
    expect(screen.getByText("/training")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "ls" }));
    fireEvent.click(screen.getByRole("button", { name: "cat README.md" }));
    fireEvent.click(screen.getByRole("button", { name: "git status" }));
    expect(screen.getByRole("button", { name: "演習クリア" })).toBeInTheDocument();
  });

  it("hides command chips when disabled", () => {
    renderLesson(false);
    fireEvent.click(screen.getByRole("button", { name: "演習へ" }));

    expect(screen.queryByRole("button", { name: "pwd" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("コマンド入力")).toBeInTheDocument();
  });
});
