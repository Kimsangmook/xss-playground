import { expect, type Page, test } from "@playwright/test";

type TCall = [string, string, Record<string, string>];

/** GA 대신 받아 둔다. 화면을 새로 열면 비워진다. */
const calls = (page: Page) =>
  page.evaluate(() => (window as unknown as { gaCalls: TCall[] }).gaCalls);

test.beforeEach(async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.addInitScript(() => {
    const gaCalls: unknown[][] = [];
    Object.assign(window, {
      gaCalls,
      gtag: (...args: unknown[]) => gaCalls.push(args),
    });
  });
});

test("홈 목록에서 복사한 테스트 코드를 남긴다", async ({ page }) => {
  await page.goto("/ko");
  const item = page.locator("#scenarios li", {
    has: page.locator('a[href="/ko/scenarios/dom-innerhtml-sink"]'),
  });
  await item.getByRole("button").click();
  await expect
    .poll(() => calls(page))
    .toEqual([
      [
        "event",
        "test_code_copy",
        {
          scenario: "dom-innerhtml-sink",
          mode: expect.stringMatching(/^(move|click|observe)$/),
          place: "list",
          method: "button",
        },
      ],
    ]);
});

test("상세 화면의 복사와 다운로드를 종류별로 남긴다", async ({ page }) => {
  await page.goto("/ko/scenarios/post-message");
  const code = page.getByTestId("test-code");
  const panel = page.locator("section", { has: code });
  const scenario = "post-message";
  const mode = expect.stringMatching(/^(move|click|observe)$/);
  const copied = (method: string) => [
    "event",
    "test_code_copy",
    { scenario, mode, place: "scenario", method },
  ];

  await panel.getByRole("button", { name: "테스트 코드 복사" }).click();
  await expect.poll(() => calls(page)).toEqual([copied("button")]);

  await code.selectText();
  await page.keyboard.press("ControlOrMeta+C");
  await Promise.all([
    page.waitForEvent("download"),
    panel.getByRole("button", { name: "테스트 파일 다운로드" }).click(),
  ]);
  await page.locator("#embed summary").click();
  await page
    .locator("#embed")
    .getByRole("button", { name: "임베드 코드 복사" })
    .click();
  await expect
    .poll(() => calls(page))
    .toEqual([
      copied("button"),
      copied("selection"),
      ["event", "test_code_download", { scenario, mode }],
      ["event", "embed_code_copy", { scenario, method: "button" }],
    ]);
});

test("변형 코드 복사를 남긴다", async ({ page }) => {
  await page.goto("/ko/scenarios/dom-innerhtml-sink");
  await page.locator("#variants summary").click();
  await page
    .locator("#variants")
    .getByRole("button", { name: "복사" })
    .first()
    .click();
  await expect
    .poll(() => calls(page))
    .toEqual([
      [
        "event",
        "variant_copy",
        { scenario: "dom-innerhtml-sink", method: "button" },
      ],
    ]);
});

test("시뮬레이터로 들어간 링크를 구분해 남긴다", async ({ page }) => {
  const open = async (path: string, scope: string, place: string) => {
    await page.goto(path);
    if (scope === "#mobile-navigation")
      await page.getByRole("button", { name: "메뉴 열기" }).click();
    await page.locator(`${scope} a[href="/ko/simulator"]`).click();
    await expect(page).toHaveURL(/\/ko\/simulator$/);
    expect(await calls(page)).toEqual([["event", "simulator_open", { place }]]);
  };

  await open("/ko", 'section[aria-labelledby="home-title"]', "home_hero");
  await open("/ko", ".site-nav-desktop", "navigation");
  await open(
    "/ko/skills",
    'section[aria-labelledby="flow-title"]',
    "skills_flow"
  );
  await page.setViewportSize({ width: 390, height: 800 });
  await open("/ko", "#mobile-navigation", "navigation");
});

test("시뮬레이터 실행을 남기되 적은 코드는 보내지 않는다", async ({ page }) => {
  await page.goto("/ko/simulator");
  const editor = page.locator(".cm-content");
  await expect(editor).toBeVisible();
  // 화면을 열거나 예시만 고르면 남기지 않는다.
  expect(await calls(page)).toEqual([]);

  await page.getByRole("button", { name: /^실행/ }).click();
  await editor.click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.insertText("<b>secret-value</b>");
  await page.keyboard.press("ControlOrMeta+Enter");

  await expect.poll(async () => (await calls(page)).length).toBe(2);
  const [first, second] = await calls(page);
  expect(first).toEqual([
    "event",
    "simulator_run",
    {
      example: "script-tag",
      code_edited: "no",
      flow: expect.any(String),
      context: "html",
      defense: "none",
    },
  ]);
  expect(second).toEqual([
    "event",
    "simulator_run",
    { ...first[2], code_edited: "yes" },
  ]);
  expect(JSON.stringify(second)).not.toContain("secret-value");
});
