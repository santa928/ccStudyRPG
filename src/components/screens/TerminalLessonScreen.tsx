"use client";

import { useState } from "react";

import { LearningBriefing } from "@/components/learning/LearningBriefing";
import { CommandChips } from "@/components/terminal/CommandChips";
import { FileTree } from "@/components/terminal/FileTree";
import { TerminalView } from "@/components/terminal/TerminalView";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelPanel } from "@/components/ui/PixelPanel";
import { SceneBackground } from "@/components/ui/SceneBackground";
import type { LearningTopic } from "@/domain/course/types";
import { runCommand } from "@/domain/terminal/terminalEngine";
import type { TerminalSession, VirtualDirectory } from "@/domain/terminal/types";

function listFiles(directory: VirtualDirectory, prefix = ""): readonly string[] {
  const files: string[] = [];

  for (const [name, node] of Object.entries(directory.children)) {
    const path = prefix ? `${prefix}/${name}` : name;
    if (node.type === "file") {
      files.push(path);
    } else {
      files.push(...listFiles(node, path));
    }
  }

  return files.sort();
}

function getTrainingFiles(root: VirtualDirectory): readonly string[] {
  const training = root.children.training;
  return training?.type === "directory" ? listFiles(training) : [];
}

function createLessonCommands(session: TerminalSession): readonly string[] {
  const trainingFiles = getTrainingFiles(session.files);
  const primaryFile = trainingFiles.find((file) => file !== "NOTES.md") ?? trainingFiles[0];

  return ["pwd", "ls", ...(primaryFile ? [`cat ${primaryFile}`] : []), "git status"];
}

function describeCommand(command: string): { readonly purpose: string; readonly read: string; readonly use: string } {
  if (command === "pwd") {
    return {
      purpose: "いまいる場所を確認する",
      read: "`/training` のような現在地が出ます。",
      use: "Claude Codeへログを渡す前に、どの場所で実行した結果か説明できます。"
    };
  }

  if (command === "ls") {
    return {
      purpose: "この場所にあるファイルを一覧する",
      read: "読めるファイル名とディレクトリ名が並びます。",
      use: "次に読むべきREADME、設定、ログ、テストファイルを見つけます。"
    };
  }

  if (command.startsWith("cat ")) {
    return {
      purpose: "ファイル本文を読む",
      read: "指定したファイルの中身がそのまま表示されます。",
      use: "Claude Codeへ依頼する前に、前提や制約を自分でも確認できます。"
    };
  }

  return {
    purpose: "変更中のファイルがあるか確認する",
    read: "ブランチ名、変更済みファイル、ステージ済みファイルが出ます。",
    use: "AIに作業を頼む前後で、他人や自分の変更を巻き戻さないために使います。"
  };
}

/**
 * 事前教材と模型端末を同じ演習内で切り替え、端末の進捗を保持する。
 */
export function TerminalLessonScreen({
  chapterLabel,
  title,
  initialSession,
  learningTopics,
  backgroundId,
  showCommandChips = true,
  onComplete
}: Readonly<{
  chapterLabel: string;
  title: string;
  initialSession: TerminalSession;
  learningTopics: readonly LearningTopic[];
  backgroundId?: string;
  showCommandChips?: boolean;
  onComplete: () => void;
}>) {
  const [phase, setPhase] = useState<"briefing" | "terminal">("briefing");
  const [session, setSession] = useState(initialSession);
  const [input, setInput] = useState("");
  const lessonCommands = createLessonCommands(initialSession);
  const completedCommands = lessonCommands.filter((command) =>
    session.history.some((entry) => entry.command === command && entry.success)
  );
  const completed = completedCommands.length === lessonCommands.length;
  const activeCommand = lessonCommands.find((command) => !completedCommands.includes(command)) ?? lessonCommands.at(-1)!;
  const activeGuide = describeCommand(activeCommand);

  function execute(command: string): void {
    const result = runCommand(session, command);
    setSession(result.session);
    setInput("");
  }

  if (phase === "briefing") {
    return (
      <LearningBriefing
        chapterLabel={chapterLabel}
        title={title}
        topics={learningTopics}
        backgroundId={backgroundId}
        onStart={() => setPhase("terminal")}
      />
    );
  }

  return (
    <SceneBackground backgroundId={backgroundId}>
      <section className="mx-auto grid h-dvh min-h-0 max-w-6xl grid-rows-[auto_minmax(0,1fr)] gap-2 overflow-hidden px-3 py-3 lg:grid-cols-[250px_minmax(0,1fr)] lg:grid-rows-1 lg:gap-3">
        <PixelPanel className="min-h-0 overflow-y-auto p-3">
          <div className="mb-2 grid gap-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="pixel-font truncate text-[0.65rem] text-cyan-200">{chapterLabel}</p>
                <h1 className="text-lg font-bold leading-tight text-yellow-200 sm:text-xl">{title}</h1>
              </div>
              <span className="shrink-0 text-xs text-cyan-200">
                {completedCommands.length}/{lessonCommands.length}
              </span>
            </div>
            <PixelButton className="w-full px-2 py-2 text-xs" onClick={() => setPhase("briefing")}>
              解説を見直す
            </PixelButton>
          </div>
          <p className="text-xs leading-5 text-cyan-100 sm:text-sm sm:leading-6">
            模型端末は、実PCを触らずにコマンドの意味と出力の読み方を練習する安全な仮想端末です。
          </p>
          <div className="mt-1 grid grid-cols-2 gap-x-2 gap-y-1 text-[0.65rem] leading-4 text-slate-200 lg:mt-2 lg:grid-cols-1">
            {lessonCommands.filter((command) => command !== activeCommand).map((command) => (
              <p key={command}>
                <code className="text-yellow-100">{command}</code>
                <span className="ml-1">{describeCommand(command).purpose}</span>
              </p>
            ))}
          </div>
          <p className="mt-2 hidden text-sm leading-6 text-slate-200 sm:block">
            達成条件: 候補コマンドを順に実行し、現在地、ファイル一覧、本文、変更状態を説明できる状態にする
          </p>
          <div className="mt-3 hidden lg:block">
            <FileTree root={session.files} />
          </div>
        </PixelPanel>
        <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)_auto_auto_auto] gap-2">
          <PixelPanel className="p-3">
            <div className="mb-2 flex items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-yellow-200 sm:text-base">コマンド解析</h2>
              <span className="text-[0.65rem] text-cyan-200 sm:text-xs">NEXT COMMAND</span>
            </div>
            <article className="grid gap-1 border border-cyan-300/40 bg-black/25 p-2 text-xs leading-5 sm:grid-cols-[minmax(130px,0.45fr)_1fr] sm:gap-x-4 sm:text-sm sm:leading-6">
              <div>
                <code className="text-yellow-100">{activeCommand}</code>
                <p className="font-bold text-cyan-100">{activeGuide.purpose}</p>
              </div>
              <div>
                <p className="text-slate-200">{activeGuide.read}</p>
                <p className="text-slate-300">{activeGuide.use}</p>
              </div>
            </article>
          </PixelPanel>
          <TerminalView session={session} />
          {showCommandChips && <CommandChips commands={lessonCommands} onCommand={execute} />}
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              execute(input);
            }}
          >
            <input
              className="min-h-11 min-w-0 flex-1 border border-cyan-300 bg-black px-3 py-2 font-mono text-green-100"
              value={input}
              onChange={(event) => setInput(event.currentTarget.value)}
              aria-label="コマンド入力"
            />
            <PixelButton className="shrink-0 px-3 py-2" type="submit">
              実行
            </PixelButton>
          </form>
          {completed && <PixelButton onClick={onComplete}>演習クリア</PixelButton>}
        </div>
      </section>
    </SceneBackground>
  );
}
