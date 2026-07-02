import { chapterPacks } from "@/content/chapters";
import { rewards } from "@/content/shared/rewards";

/** 画面表示と事前検証が参照する全章統合レジストリ。 */
export const courseRegistry = {
  chapters: chapterPacks.map((pack) => pack.chapter),
  scenes: chapterPacks.flatMap((pack) => pack.scenes),
  quizzes: chapterPacks.flatMap((pack) => pack.quizzes),
  battles: chapterPacks.flatMap((pack) => pack.battles),
  terminalSessions: Object.assign({}, ...chapterPacks.map((pack) => pack.terminalSessions)),
  learningTopics: chapterPacks.flatMap((pack) => pack.learningTopics),
  terminalBriefings: Object.assign({}, ...chapterPacks.map((pack) => pack.terminalBriefings)),
  rewards
} as const;
