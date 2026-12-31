import {
  chromium,
  expect,
  type Locator,
  type Page,
  test,
} from "@playwright/test";
import { getScenarioI18n, SCENARIOS } from "../src/entities/scenario";

const titleOf = (slug: string) => getScenarioI18n("ko", slug)!.title;

/**
 * 화면이 떠도 React가 이벤트를 연결하기 전이면 입력이 사라진다.
 * 대상이 보일 때까지 입력을 다시 보낸다.
 */
const actUntilVisible = (act: () => Promise<void>, target: Locator) =>
  expect(async () => {
    if (!(await target.isVisible())) await act();
    await expect(target).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 15_000 });

test("/ 키로 검색 창을 열고 키보드만으로 시나리오로 간다", async ({ page }) => {
  await page.goto("/ko/learn");
  const dialog = page.getByRole("dialog", { name: "시나리오 검색" });
  await actUntilVisible(() => page.keyboard.press("/"), dialog);
  const input = dialog.getByRole("combobox");
  await expect(input).toBeFocused();
  // 열린 동안 뒤 화면은 움직이지 않는다.
  await page.mouse.move(5, 500);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(dialog.getByRole("option")).toHaveCount(SCENARIOS.length);

  await input.fill("iframe");
  const options = dialog.getByRole("option");
  await expect(options.first()).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowDown");
  await expect(options.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowUp");
  await expect(options.first()).toHaveAttribute("aria-selected", "true");

  // 제목이 맞는 시나리오가 맨 앞에 온다.
  await input.fill("innerHTML");
  await expect(options.first()).toContainText(titleOf("dom-innerhtml-sink"));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/ko\/scenarios\/dom-innerhtml-sink$/);
  await expect(dialog).toBeHidden();
});

test("검색 창의 Esc는 검색어를 먼저 지우고, 다시 누르면 닫는다", async ({
  page,
}) => {
  await page.goto("/ko");
  const search = page.getByRole("button", { name: "시나리오 검색" }).first();
  const dialog = page.getByRole("dialog", { name: "시나리오 검색" });
  await actUntilVisible(() => search.click({ timeout: 1_000 }), dialog);
  const input = dialog.getByRole("combobox");
  await input.fill("없는시나리오");
  await expect(dialog.getByRole("status")).toHaveText(
    "일치하는 시나리오가 없습니다."
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await expect(input).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("글을 쓰는 중에는 / 키가 검색 창을 열지 않는다", async ({ page }) => {
  await page.goto("/ko");
  const search = page.locator("#scenarios").getByRole("searchbox");
  await search.click();
  await page.keyboard.type("a/b");
  await expect(search).toHaveValue("a/b");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("홈 목록을 검색어와 분류로 거르고 한 번에 되돌린다", async ({ page }) => {
  await page.goto("/ko");
  const catalog = page.locator("#scenarios");
  const chips = catalog.getByRole("group", { name: "분류" });
  const all = chips.getByRole("button").first();
  await expect(all).toHaveAttribute("aria-pressed", "true");

  // 칩은 한 번의 Tab으로 들어와 화살표로 옮겨 다닌다.
  await all.focus();
  await page.keyboard.press("ArrowRight");
  const second = chips.getByRole("button").nth(1);
  await expect(second).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(second).toHaveAttribute("aria-pressed", "true");
  const count = Number(await second.locator("span").innerText());
  await expect(catalog.getByRole("listitem")).toHaveCount(count);

  await catalog.getByRole("searchbox").fill("없는시나리오");
  await expect(catalog.getByRole("listitem")).toHaveCount(0);
  await expect(catalog.getByRole("status").first()).toHaveText(
    "조건에 맞는 시나리오가 없습니다."
  );
  await catalog.getByRole("button", { name: "검색어 지우기" }).click();
  await expect(catalog.getByRole("searchbox")).toBeFocused();
  await expect(catalog.getByRole("listitem")).toHaveCount(count);

  await catalog.getByRole("button", { name: "초기화" }).click();
  await expect(catalog.getByRole("listitem")).toHaveCount(SCENARIOS.length);
});

test("긴 테스트 코드는 접혀 있고 모두 보기로 편다", async ({ page }) => {
  await page.goto("/ko/scenarios/post-message");
  const code = page.getByTestId("test-code");
  const toggle = page.getByRole("button", { name: /모두 보기/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const folded = (await code.boundingBox())!.height;
  const collapse = page.getByRole("button", { name: "접기" });
  await actUntilVisible(() => toggle.click({ timeout: 1_000 }), collapse);
  await expect(collapse).toHaveAttribute("aria-expanded", "true");
  expect((await code.boundingBox())!.height).toBeGreaterThan(folded);

  // 짧은 코드에는 접기 단추가 없다.
  await page.goto("/ko/scenarios/script-tag-injection");
  await expect(page.getByTestId("test-code")).toBeVisible();
  await expect(page.getByRole("button", { name: /모두 보기/ })).toHaveCount(0);
});

test("복사 단추는 폭이 변하지 않고 결과를 알린다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ko/scenarios/script-tag-injection");
  const button = page.getByRole("button", { name: "테스트 코드 복사" });
  const before = (await button.boundingBox())!.width;
  await button.click();
  await expect(
    page.getByRole("status").filter({ hasText: "테스트 코드 복사: 복사했어요" })
  ).toBeVisible();
  await expect(button).toHaveAttribute("data-state", "copied");
  expect((await button.boundingBox())!.width).toBe(before);
});

test("확인 방법은 화살표 키로 바꾼다", async ({ page }) => {
  await page.goto("/ko/scenarios/dom-innerhtml-sink");
  const modes = page.getByRole("group", { name: "확인 방법" });
  const [first, second] = [
    modes.getByRole("button").first(),
    modes.getByRole("button").nth(1),
  ];
  await expect(first).toHaveAttribute("aria-pressed", "true");
  const code = await page.getByTestId("test-code").innerText();
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(second).toBeFocused();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("test-code")).not.toHaveText(code);
});

test("좁은 화면에서도 검색 창이 화면 안에 들어온다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ko/scenarios/post-message");
  const search = page.getByRole("button", { name: "시나리오 검색" });
  const dialog = page.getByRole("dialog", { name: "시나리오 검색" });
  await actUntilVisible(() => search.click({ timeout: 1_000 }), dialog);
  const box = (await dialog.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(390);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true);
});

test("시뮬레이터에 들어가도 메뉴가 움직이지 않는다", async ({ baseURL }) => {
  // 기본 설정은 스크롤바를 숨긴다. 자리를 차지하는 스크롤바로 확인한다.
  const browser = await chromium.launch({
    ignoreDefaultArgs: ["--hide-scrollbars"],
  });
  const edges = (page: Page) =>
    page.evaluate(() => {
      const box = (selector: string) =>
        document.querySelector(selector)!.getBoundingClientRect();
      return {
        left: box(".site-nav-bar .site-brand").left,
        right: box(".site-language").right,
        height: box(".site-nav").height,
      };
    });

  try {
    for (const width of [1050, 1280, 1920]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(`${baseURL}/ko/learn`);
      const before = await edges(page);
      await page.locator('.site-nav-links a[href="/ko/simulator"]').click();
      await expect(page.locator("[data-simulator]")).toBeVisible();
      expect(await edges(page), `${width}px`).toEqual(before);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("화면의 스타일이 공통 스타일보다 우선한다", async ({ page }) => {
  // CSS를 불러오는 순서가 바뀌면 base.css가 화면별 여백과 크기를 덮어쓴다.
  await page.goto("/ko/check");
  await expect(page.locator(".main h2").nth(1)).toHaveCSS("margin-top", "0px");
});
