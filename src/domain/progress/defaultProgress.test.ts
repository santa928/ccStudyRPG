import { describe, expect, it } from "vitest";

import type { Chapter, ChapterId } from "@/domain/course/types";
import { createDefaultProgress } from "@/domain/progress/defaultProgress";

const chapterIds: readonly ChapterId[] = [
  "chapter-0",
  "chapter-1",
  "chapter-2",
  "chapter-3",
  "chapter-4",
  "chapter-5",
  "chapter-6",
  "chapter-7",
  "chapter-8"
];

function createChapter(id: ChapterId, order: number): Chapter {
  return {
    id,
    order,
    title: order === 0 ? "端末都市ネオンゲート" : `第${order}章`,
    districtName: order === 0 ? "ネオンゲート" : `第${order}区`,
    summary: "Claude Codeの学習章",
    backgroundId: `bg-${id}`,
    firstSceneId: `${id}-scene-1`,
    ...(order === 0 ? {} : { requiredChapterId: chapterIds[order - 1] }),
    sceneIds: [`${id}-scene-1`],
    rewardIds: [`reward-${id}-badge`],
    sourceRefs: [
      {
        label: "Claude Code overview",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        usedFor: "Claude Codeの位置づけ"
      }
    ]
  };
}

const chapters: readonly Chapter[] = chapterIds.map((chapterId, index) => createChapter(chapterId, index));

describe("createDefaultProgress", () => {
  it("unlocks only the first chapter and starts at its first scene", () => {
    const progress = createDefaultProgress(chapters);

    expect(progress.currentChapterId).toBe("chapter-0");
    expect(progress.currentSceneId).toBe("chapter-0-scene-1");
    expect(progress.level).toBe(1);
    expect(progress.chapters["chapter-0"].unlocked).toBe(true);
    expect(progress.chapters["chapter-1"].unlocked).toBe(false);
    expect(progress.chapters["chapter-8"].currentSceneId).toBe("chapter-8-scene-1");
  });

  it("rejects incomplete chapter data before returning a typed chapter record", () => {
    expect(() => createDefaultProgress(chapters.slice(0, 8))).toThrow("章データが不足しています");
  });
});
