import { expect, test } from "@playwright/test";

const appPath =
  process.env.GITHUB_PAGES === "true" && process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split("/")[1]}/`
    : "/";

/** Verifies that the browser page itself does not need vertical scrolling. */
async function expectDocumentFitsViewport(page: import("@playwright/test").Page): Promise<void> {
  const dimensions = await page.evaluate(() => ({
    bodyHeight: document.body.scrollHeight,
    documentHeight: document.documentElement.scrollHeight,
    viewportHeight: document.documentElement.clientHeight
  }));

  expect(dimensions.documentHeight, "document should not require vertical page scrolling").toBeLessThanOrEqual(
    dimensions.viewportHeight + 1
  );
  expect(dimensions.bodyHeight, "body should not require vertical page scrolling").toBeLessThanOrEqual(
    dimensions.viewportHeight + 1
  );
}

/** Verifies that one critical control is fully contained by the active viewport. */
async function expectElementFitsViewport(
  page: import("@playwright/test").Page,
  locator: import("@playwright/test").Locator
): Promise<void> {
  const box = await locator.boundingBox();
  const viewport = page.viewportSize();

  expect(box, "critical control should have a rendered boundary").not.toBeNull();
  expect(viewport, "test should use an explicit viewport").not.toBeNull();
  expect(box!.y, "critical control should start inside the viewport").toBeGreaterThanOrEqual(0);
  expect(box!.y + box!.height, "critical control should end inside the viewport").toBeLessThanOrEqual(
    viewport!.height + 1
  );
}

/** Verifies every rendered game control stays within the active viewport boundary. */
async function expectControlsFitViewport(page: import("@playwright/test").Page): Promise<void> {
  const controls = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("main button, main input, main select"))
      .filter((element) => {
        const style = window.getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      })
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          bottom: rect.bottom,
          label: element.getAttribute("aria-label") ?? element.textContent?.trim() ?? element.tagName,
          right: rect.right,
          top: rect.top
        };
      })
  );
  const viewport = page.viewportSize();

  expect(viewport, "test should use an explicit viewport").not.toBeNull();
  for (const control of controls) {
    expect(control.top, `${control.label} should start inside the viewport`).toBeGreaterThanOrEqual(0);
    expect(control.bottom, `${control.label} should end inside the viewport`).toBeLessThanOrEqual(viewport!.height + 1);
    expect(control.right, `${control.label} should end inside the viewport width`).toBeLessThanOrEqual(viewport!.width + 1);
  }
}

/** Completes the current simulated terminal while checking its completed layout. */
async function completeCurrentTerminal(page: import("@playwright/test").Page): Promise<void> {
  await expect(page.getByRole("heading", { name: "任務ブリーフィング" })).toBeVisible();
  await expectDocumentFitsViewport(page);
  await expectControlsFitViewport(page);
  await expectElementFitsViewport(page, page.getByRole("button", { name: "演習へ" }));
  await page.getByRole("button", { name: "演習へ" }).click();

  await expectElementFitsViewport(page, page.getByRole("button", { name: "解説を見直す" }));
  await expectElementFitsViewport(page, page.getByRole("textbox", { name: "コマンド入力" }));
  await expectElementFitsViewport(page, page.getByRole("button", { name: "実行", exact: true }));
  await page.getByRole("button", { name: "pwd", exact: true }).click();
  await page.getByRole("button", { name: "ls", exact: true }).click();
  await page.getByRole("button", { name: /^cat / }).click();
  await page.getByRole("button", { name: "git status", exact: true }).click();
  await expect(page.getByRole("button", { name: "演習クリア", exact: true })).toBeVisible();
  await expectDocumentFitsViewport(page);
  await expectControlsFitViewport(page);
  await page.getByRole("button", { name: "演習クリア", exact: true }).click();
}

test("core screens fit without horizontal overflow", async ({ page }) => {
  await page.goto(appPath);

  await expect(page.getByRole("button", { name: "はじめる" })).toBeVisible();
  await page.getByRole("button", { name: "はじめる" }).click();
  await expect(page.getByRole("heading", { name: "端末都市マップ" })).toBeVisible();

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(horizontalOverflow).toBe(false);
});

test("title and world map stay within one target viewport", async ({ page }) => {
  await page.goto(appPath);

  await expect(page.getByRole("button", { name: "はじめる" })).toBeVisible();
  await expectDocumentFitsViewport(page);

  await page.getByRole("button", { name: "はじめる" }).click();
  await expect(page.getByRole("heading", { name: "端末都市マップ" })).toBeVisible();
  await expectDocumentFitsViewport(page);
});

test("chapter introduction and terminal stay within one target viewport", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.clear());
  await page.goto(appPath);

  await page.getByRole("button", { name: "はじめる" }).click();
  await page.getByTestId("chapter-node-0").click();
  await expect(page.getByRole("heading", { name: "ネオンゲートへ" })).toBeVisible();
  await expectDocumentFitsViewport(page);

  await page.getByRole("button", { name: "進む" }).click();
  await expect(page.getByRole("heading", { name: "任務ブリーフィング" })).toBeVisible();
  await expect(page.getByText("模型端末演習 1")).toBeVisible();
  await expectDocumentFitsViewport(page);
  await expectElementFitsViewport(page, page.getByRole("button", { name: "演習へ" }));

  const topicScroll = await page.getByRole("region", { name: "教材本文" }).evaluate((region) => ({
    clientHeight: region.clientHeight,
    overflowY: window.getComputedStyle(region).overflowY,
    scrollHeight: region.scrollHeight
  }));
  expect(topicScroll.overflowY).toBe("auto");
  expect(topicScroll.scrollHeight, "two-topic briefing should scroll inside its content pane").toBeGreaterThan(
    topicScroll.clientHeight
  );

  await page.getByRole("button", { name: "演習へ" }).click();
  await expectElementFitsViewport(page, page.getByRole("button", { name: "解説を見直す" }));
  await expectElementFitsViewport(page, page.getByRole("textbox", { name: "コマンド入力" }));
  await expectElementFitsViewport(page, page.getByRole("button", { name: "実行", exact: true }));
  await expectControlsFitViewport(page);
});

test("chapter zero and settings keep every control within one target viewport", async ({ page }) => {
  test.setTimeout(60000);
  await page.addInitScript(() => window.localStorage.clear());
  await page.goto(appPath);

  await page.getByRole("button", { name: "設定", exact: true }).click();
  await expect(page.getByRole("heading", { name: "設定", exact: true })).toBeVisible();
  await expectDocumentFitsViewport(page);
  await expectControlsFitViewport(page);
  await page.getByRole("button", { name: "戻る", exact: true }).click();

  await page.getByRole("button", { name: "はじめる" }).click();
  await page.getByTestId("chapter-node-0").click();
  await page.getByRole("button", { name: "進む" }).click();

  for (let terminalIndex = 0; terminalIndex < 4; terminalIndex += 1) {
    await expect(page.getByRole("heading", { name: "任務ブリーフィング" })).toBeVisible();
    await expect(page.getByText(`模型端末演習 ${terminalIndex + 1}`)).toBeVisible();
    await expectDocumentFitsViewport(page);
    await expectControlsFitViewport(page);
    await completeCurrentTerminal(page);
  }

  for (let questionIndex = 0; questionIndex < 8; questionIndex += 1) {
    await expect(page.getByText(`REVIEW ${questionIndex + 1}/8`)).toBeVisible();
    await expectDocumentFitsViewport(page);
    await expectControlsFitViewport(page);
    await page.locator("button").nth(1).click();
    await expectDocumentFitsViewport(page);
    await expectControlsFitViewport(page);
    await page.getByRole("button", { name: questionIndex === 7 ? "復習完了" : "次の問題へ" }).click();
  }

  for (let questionIndex = 0; questionIndex < 8; questionIndex += 1) {
    await expect(page.getByText("INCIDENT RESPONSE")).toBeVisible();
    await expectDocumentFitsViewport(page);
    await expectControlsFitViewport(page);
    await page.locator("button").nth(1).click();
  }

  await expect(page.getByRole("button", { name: "勝利する" })).toBeVisible();
  await expectDocumentFitsViewport(page);
  await expectControlsFitViewport(page);
  await page.getByRole("button", { name: "勝利する" }).click();

  await expect(page.getByRole("heading", { name: "報酬を獲得" })).toBeVisible();
  await expectDocumentFitsViewport(page);
  await expectControlsFitViewport(page);
});
