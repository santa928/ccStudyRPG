import { expect, test } from "@playwright/test";

const appPath =
  process.env.GITHUB_PAGES === "true" && process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split("/")[1]}/`
    : "/";

test("title screen and world map are reachable", async ({ page }) => {
  await page.goto(appPath);

  await expect(page.getByRole("heading", { name: "Claude Code Neon Quest" })).toBeVisible();
  await page.getByRole("button", { name: "はじめる" }).click();

  await expect(page.getByRole("heading", { name: "端末都市マップ" })).toBeVisible();
});

const terminalCountsByChapter = [4, 4, 6, 5, 5, 4, 5, 4, 6] as const;

async function answerReviewQuiz(page: import("@playwright/test").Page): Promise<void> {
  for (let questionIndex = 0; questionIndex < 8; questionIndex += 1) {
    await page.locator("button").nth(1).click();
    await page.getByRole("button", { name: questionIndex === 7 ? "復習完了" : "次の問題へ" }).click();
  }
}

async function clearTerminalLesson(
  page: import("@playwright/test").Page,
  expectedTopics: readonly string[] = []
): Promise<void> {
  await expect(page.getByRole("heading", { name: "任務ブリーフィング" })).toBeVisible();
  for (const topic of expectedTopics) {
    await expect(page.getByRole("heading", { name: topic })).toBeVisible();
  }
  await expect(page.getByRole("button", { name: "演習へ" })).toBeVisible();
  await page.getByRole("button", { name: "演習へ" }).click();

  await page.getByRole("button", { name: "pwd", exact: true }).click();
  await page.getByRole("button", { name: "ls", exact: true }).click();
  await page.getByRole("button", { name: /^cat / }).click();
  await page.getByRole("button", { name: "git status", exact: true }).click();
  await page.getByRole("button", { name: "演習クリア", exact: true }).click();
}

async function clearBattle(page: import("@playwright/test").Page): Promise<void> {
  for (let questionIndex = 0; questionIndex < 8; questionIndex += 1) {
    await page.locator("button").nth(1).click();
  }
  await page.getByRole("button", { name: "勝利する" }).click();
}

async function clearChapter(page: import("@playwright/test").Page, chapterIndex: number, terminalCount: number): Promise<void> {
  await page.getByTestId(`chapter-node-${chapterIndex}`).click();
  await page.getByRole("button", { name: "進む" }).click();

  for (let terminalIndex = 0; terminalIndex < terminalCount; terminalIndex += 1) {
    const expectedTopics =
      chapterIndex === 0 && terminalIndex === 0
        ? ["会話回答と作業エージェントの違い", "採用判断は人間が行う"]
        : [];
    await clearTerminalLesson(page, expectedTopics);
  }

  await answerReviewQuiz(page);
  await clearBattle(page);
  await page.getByRole("button", { name: "マップへ戻る" }).click();
  await expect(page.getByRole("heading", { name: "端末都市マップ" })).toBeVisible();
}

test.describe("full course progression", () => {
  test("lets cleared chapters be replayed from their opening scene", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop-chromium", "chapter replay is covered once");
    test.setTimeout(60000);

    await page.addInitScript(() => window.localStorage.clear());
    await page.goto(appPath);
    await page.getByRole("button", { name: "はじめる" }).click();

    await clearChapter(page, 0, terminalCountsByChapter[0]);
    await expect(page.getByTestId("chapter-node-0")).toContainText("再挑戦");

    await page.getByTestId("chapter-node-0").click();
    await expect(page.getByRole("heading", { name: "ネオンゲートへ" })).toBeVisible();
  });

  test("unlocks and completes all chapters through the playable UI", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop-chromium", "full progression is covered once");
    test.setTimeout(120000);

    await page.addInitScript(() => window.localStorage.clear());
    await page.goto(appPath);
    await page.getByRole("button", { name: "はじめる" }).click();

    for (const [chapterIndex, terminalCount] of terminalCountsByChapter.entries()) {
      await clearChapter(page, chapterIndex, terminalCount);
    }

    await expect(page.getByText("クリア")).toHaveCount(terminalCountsByChapter.length);
    await expect(page.getByRole("button", { name: "再挑戦" })).toHaveCount(terminalCountsByChapter.length);
  });
});
