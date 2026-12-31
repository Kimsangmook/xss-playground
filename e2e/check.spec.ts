import { expect, type Page, test } from "@playwright/test";
import { createTestFile, getPlacementSample } from "../src/entities/scenario";
import { type ILocalSite, startLocalSite } from "./localSite";

let site: ILocalSite;
test.beforeAll(async () => {
  site = await startLocalSite();
});
test.afterAll(() => site.close());

const pickAll = async (page: Page) => {
  for (const box of await page.getByRole("checkbox").all()) await box.check();
};

const copyCode = async (page: Page, id: string) => {
  await page
    .getByTestId(`check-${id}`)
    .getByRole("button", { name: "코드 복사" })
    .click();
  return page.evaluate(() => navigator.clipboard.readText());
};

test("홈과 메뉴에서 점검 화면으로 간다", async ({ page }) => {
  await page.goto("/ko");
  await page.getByRole("link", { name: "내 서비스 점검하기" }).click();
  await expect(page).toHaveURL(/\/ko\/check$/);
  await expect(
    page.locator('.site-nav-desktop a[aria-current="page"]')
  ).toHaveText("점검");
});

test("복사한 코드가 취약한 자리마다 실행되고 안내한 신호가 보인다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ko/check");
  await pickAll(page);

  const wrap = {
    post: (code: string) => getPlacementSample("html", code),
    search: (code: string) => getPlacementSample("innerHTML", code),
    refill: (code: string) => getPlacementSample("attribute", code),
    admin: (code: string) => getPlacementSample("html", code),
    link: (code: string) => `<a href="${code}">profile</a>`,
    markdown: (code: string) => getPlacementSample("markdown", code),
    initialData: (code: string) => getPlacementSample("jsString", code),
    upload: (code: string) => createTestFile("svgFile", code).content,
  };
  for (const [id, place] of Object.entries(wrap)) {
    const code = await copyCode(page, id);
    const local = await context.newPage();
    const type = id === "upload" ? "image/svg+xml" : "text/html";
    await local.goto(site.publish(place(code), { type }), {
      waitUntil: "commit",
    });
    if (["post", "search", "refill", "admin"].includes(id)) {
      await expect(local.locator("body > a").first(), id).toHaveText(
        /^XSS Playground/
      );
    } else {
      if (id === "link" || id === "markdown")
        await local.locator("a").first().click();
      await expect(local, id).toHaveURL(/\/ko\/redirected\?from=/);
    }
    await local.close();
  }
});

test("표시한 결과로 막는 법과 AI 요청을 정리하고 결과는 보내지 않는다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.addInitScript(() => {
    const gaCalls: unknown[][] = [];
    Object.assign(window, {
      gaCalls,
      gtag: (...args: unknown[]) => gaCalls.push(args),
    });
  });
  await page.goto("/ko/check");
  const summary = page.getByTestId("check-summary");
  await expect(summary).toContainText("3곳 중 0곳을 확인했습니다");

  const mark = (id: string, name: string) =>
    page
      .getByTestId(`check-${id}`)
      .getByRole("button", { name, exact: true })
      .click();
  for (const id of ["post", "search", "link"]) await mark(id, "실행 안 됨");
  await expect(summary).toContainText("확인한 3곳에서는 실행되지 않았습니다");
  await expect(summary).toContainText("안전하다는 뜻은 아닙니다");

  await mark("post", "실행됨");
  await expect(summary).toContainText("3곳 중 1곳에서 실행됐습니다");
  await expect(
    page.getByRole("link", { name: "댓글, 게시글: 방어 방법 보기" })
  ).toHaveAttribute("href", "/ko/scenarios/event-handler-attribute#defense");

  const prompt = page.getByTestId("check-prompt");
  await expect(prompt).toContainText("실행된 곳:\n- 댓글, 게시글");
  await page.getByRole("button", { name: "프롬프트 복사" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    await prompt.textContent()
  );
  // 결과를 고른 것은 GA에 남기지 않는다.
  expect(
    await page.evaluate(
      () => (window as unknown as { gaCalls: unknown[][] }).gaCalls
    )
  ).toEqual([["event", "check_prompt_copy", { method: "button" }]]);

  // 기능을 모두 빼면 결과 대신 안내를 보여 준다.
  for (const box of await page.getByRole("checkbox").all()) await box.uncheck();
  await expect(summary).toHaveCount(0);
  await expect(page.getByText("하나 이상 선택해 주세요")).toBeVisible();
});

test("업로드 점검은 SVG 파일을 내려받는다", async ({ page }) => {
  await page.goto("/ko/check");
  await page.getByRole("checkbox", { name: /파일 업로드/ }).check();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "SVG 파일 다운로드" }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("xss-playground-test.svg");
});

for (const locale of ["ko", "en", "ja", "zh"]) {
  test(`${locale}: 좁은 화면에서 가로로 넘치지 않는다`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}/check`);
    await pickAll(page);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth
      )
    ).toBe(true);
  });
}
