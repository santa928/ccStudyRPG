import { describe, expect, it } from "vitest";

import { chapter5Pack } from "@/content/chapters/chapter-5";
import { courseRegistry } from "@/domain/course/registry";
import type { LearningTopicId, QuizId } from "@/domain/course/types";

/** Returns one bundled topic and fails the active test when the ID is missing. */
function getTopic(id: LearningTopicId) {
  const topic = courseRegistry.learningTopics.find((candidate) => candidate.id === id);
  expect(topic, `${id} should exist`).toBeDefined();
  return topic!;
}

/** Returns one bundled quiz and fails the active test when the ID is missing. */
function getQuiz(id: QuizId) {
  const quiz = courseRegistry.quizzes.find((candidate) => candidate.id === id);
  expect(quiz, `${id} should exist`).toBeDefined();
  return quiz!;
}

/** Resolves the authored label selected by one bundled quiz. */
function getCorrectLabel(id: QuizId): string {
  const quiz = getQuiz(id);
  return quiz.choices.find((choice) => choice.id === quiz.correctChoiceId)?.label ?? "";
}

describe("authored chapter progression", () => {
  it("advances request design beyond the chapter zero contract", () => {
    const chapterZeroQuiz = getQuiz("chapter-0-quiz-4");
    const chapterOneQuiz = getQuiz("chapter-1-quiz-2");
    const chapterOneTopic = getTopic("chapter-1-topic-request-context");

    expect(chapterOneQuiz.prompt).not.toBe(chapterZeroQuiz.prompt);
    expect(chapterOneQuiz.prompt).toContain("症状");
    expect(chapterOneTopic.explanation).toContain("既存パターン");
    expect(chapterOneTopic.explanation).toContain("避ける手段");
  });

  it("separates conceptual observation, impact analysis, and terminal evidence", () => {
    const impactTopic = getTopic("chapter-1-topic-investigate-first");
    const terminalTopic = getTopic("chapter-2-topic-observe-before-edit");
    const conceptQuiz = getQuiz("chapter-0-quiz-6");
    const impactQuiz = getQuiz("chapter-1-quiz-7");
    const terminalQuiz = getQuiz("chapter-2-quiz-5");

    expect(impactTopic.explanation).toContain("呼び出し関係");
    expect(impactTopic.explanation).toContain("影響範囲");
    expect(terminalTopic.explanation).toContain("`pwd`");
    expect(terminalTopic.explanation).toContain("`ls`");
    expect(terminalTopic.explanation).toContain("`cat`");

    expect(conceptQuiz.prompt).toContain("確認コマンドの役割");
    expect(getCorrectLabel(conceptQuiz.id)).toContain("現在地");

    expect(impactQuiz.prompt).toContain("影響範囲");
    expect(getCorrectLabel(impactQuiz.id)).toContain("呼び出し元");

    expect(terminalQuiz.prompt).toContain("/training");
    expect(terminalQuiz.prompt).toContain("README.md");
    expect(terminalQuiz.prompt).toContain("package.json");
    expect(getCorrectLabel(terminalQuiz.id)).toContain("cat package.json");
  });

  it("distinguishes data-handling rules from a reproducible terminal transcript", () => {
    const policyTopic = getTopic("chapter-1-topic-safe-log-sharing");
    const terminalTopic = getTopic("chapter-2-topic-share-output-safely");

    expect(policyTopic.explanation).toContain("会社のデータ取扱規則");
    expect(terminalTopic.explanation).toContain("実行ディレクトリ");
    expect(terminalTopic.explanation).toContain("終了コード");
    expect(terminalTopic.explanation).toContain("最初の原因行");
    expect(terminalTopic.sourceRefLabel).toBe("Claude Code security");
  });

  it("labels pwd and cd as shell knowledge supported by the terminal model", () => {
    for (const id of ["chapter-2-topic-pwd-location", "chapter-2-topic-cd-location"] as const) {
      const topic = getTopic(id);
      expect(topic.explanation).toContain("Claude Code固有");
      expect(topic.sourceRefLabel).toBe("How Claude Code works");
    }
  });

  it("explains every element of the chapter zero request contract answer", () => {
    const quiz = getQuiz("chapter-0-quiz-4");

    expect(quiz.explanation).toContain("ゴール");
    expect(quiz.explanation).toContain("制約");
    expect(quiz.explanation).toContain("確認方法");
  });
});

describe("chapter five storage scopes", () => {
  it("identifies auto memory as machine-local storage outside the repository", () => {
    const topic = getTopic("chapter-5-topic-promote-decisions");
    const training = chapter5Pack.terminalSessions["chapter-5-terminal-4"].files.children.training;

    expect(training?.type).toBe("directory");
    if (training?.type !== "directory") {
      return;
    }

    const autoMemory = training.children["auto-memory"];
    expect(autoMemory?.type).toBe("directory");
    if (autoMemory?.type === "directory") {
      expect(autoMemory.children["MEMORY.md"]?.type).toBe("file");
    }
    expect(training.children["MEMORY.md"]).toBeUndefined();
    expect(topic.explanation).toContain("~/.claude/projects/<project>/memory/MEMORY.md");
    expect(topic.explanation).toContain("Git管理外");
    expect(topic.explanation).toContain("機械ローカル");
  });

  it("names user, shared project, and local project settings separately", () => {
    const topic = getTopic("chapter-5-topic-scope-separation");

    for (const path of [
      "~/.claude/CLAUDE.md",
      "~/.claude/settings.json",
      "./CLAUDE.md",
      ".claude/rules/",
      ".claude/settings.json",
      ".claude/settings.local.json"
    ]) {
      expect(topic.explanation).toContain(path);
    }
    expect(topic.explanation).toContain("チーム共有");
    expect(topic.explanation).toContain("個人設定");
  });
});
