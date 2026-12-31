import { expect, test } from "@playwright/test";
import { getScenarioI18n, SCENARIOS } from "../src/entities/scenario";
import { LOCALES } from "../src/shared/config";

/** 서버가 보낸 HTML에서 태그를 걷어 낸 글자 */
const textOf = (html: string) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");

test("모든 시나리오의 서버 HTML에 네 언어로 막는 법이 있다", async ({
  request,
}) => {
  test.setTimeout(120_000);
  const missing: string[] = [];
  for (const locale of LOCALES) {
    await Promise.all(
      SCENARIOS.map(async ({ slug }) => {
        const html = await (
          await request.get(`/${locale}/scenarios/${slug}`)
        ).text();
        const section = /<section id="defense"[\s\S]*?<\/section>/.exec(html);
        const items = section?.[0].match(/<li>/g) ?? [];
        const defense = getScenarioI18n(locale, slug)!.defense;
        // 접어 둔 변형 코드와 해설도 서버 HTML에 그대로 있어야 한다.
        const text = textOf(html);
        const explanation = getScenarioI18n(locale, slug)!.explanation ?? [];
        const plain = (value: string) => textOf(value).replace(/\s+/g, "");
        const page = text.replace(/\s+/g, "");
        if (
          items.length < 2 ||
          ![...defense, ...explanation].every(item =>
            page.includes(plain(item))
          )
        )
          missing.push(`${locale}/${slug}`);
      })
    );
  }
  expect(missing).toEqual([]);
});

test("막는 법은 테스트 코드 옆에, 좁은 화면에서는 바로 아래에 보인다", async ({
  page,
}) => {
  await page.goto("/ko/scenarios/top-redirect");
  const defense = page.locator("#defense");
  await expect(defense.getByRole("heading", { level: 2 })).toHaveText(
    "방어 방법"
  );
  expect(await defense.getByRole("listitem").count()).toBeGreaterThanOrEqual(2);
  await expect(defense.getByRole("table")).toBeVisible();
  const code = page.locator("section", { has: page.getByTestId("test-code") });
  const wide = [await code.boundingBox(), await defense.boundingBox()];
  expect(wide[1]!.x).toBeGreaterThan(wide[0]!.x + wide[0]!.width);
  expect(wide[1]!.y).toBe(wide[0]!.y);

  await page.setViewportSize({ width: 390, height: 844 });
  const [above, own, below] = [
    await code.boundingBox(),
    await defense.boundingBox(),
    await page.getByRole("heading", { name: "해설" }).boundingBox(),
  ];
  expect(own!.y).toBeGreaterThan(above!.y + above!.height - 1);
  expect(below!.y).toBeGreaterThan(own!.y + own!.height - 1);

  // HTML 시나리오는 표 대신 확인할 것을 보여 준다.
  await page.goto("/ko/scenarios/script-tag-injection");
  await expect(
    page.locator("#defense").getByRole("heading", { level: 3 })
  ).toHaveText("HTML 출력에서 확인할 것");
});

test("부가 내용은 접혀 있고 키보드와 주소의 #으로 열린다", async ({ page }) => {
  await page.goto("/ko/scenarios/script-tag-injection");
  const variants = page.locator("details#variants");
  const preview = page.locator("details#preview");
  await expect(variants).not.toHaveAttribute("open", "");
  await expect(preview.getByRole("textbox")).toBeHidden();

  // 펼쳐도 제목 줄은 움직이지 않는다.
  const summary = variants.locator("summary");
  const place = () =>
    summary.evaluate(node => {
      const box = node.getBoundingClientRect();
      return [box.top + window.scrollY, box.height];
    });
  const before = await place();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(variants).toHaveAttribute("open", "");
  await expect(variants.getByText("알림창 띄우기")).toBeVisible();
  expect(await place()).toEqual(before);
  await page.keyboard.press("Enter");
  await expect(variants).not.toHaveAttribute("open", "");

  await page.goto("/ko/scenarios/script-tag-injection#preview");
  await expect(preview).toHaveAttribute("open", "");
  await expect(preview.getByRole("textbox")).toBeVisible();

  // 같은 화면에서 #만 바뀌어도 열린다.
  await page.goto("/ko/scenarios/top-redirect");
  const embed = page.locator("details#embed");
  await expect(embed).not.toHaveAttribute("open", "");
  await page.evaluate(() => {
    window.location.hash = "embed";
  });
  await expect(embed).toHaveAttribute("open", "");
  await expect(embed.getByText("<iframe")).toBeVisible();
});

test("도착 화면의 단추는 시나리오의 막는 법으로 간다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(
    "/ko/redirected?from=top-redirect#at=http%3A%2F%2Flocalhost%3A4000&result=worked"
  );
  const button = page.getByRole("link", { name: "시나리오와 방어 방법 보기" });
  // 좁은 화면에서도 첫 화면 안에 있다.
  await expect(button).toBeInViewport();
  await button.click();
  await expect(page).toHaveURL(/\/ko\/scenarios\/top-redirect#defense$/);
  await expect(page.locator("#defense")).toBeInViewport();
});

test("홈의 예전 앵커가 남아 있고 막는 법 링크가 방어 방법과 학습 노트로 간다", async ({
  page,
}) => {
  await page.goto("/ko");
  await expect(page.locator("#scenarios")).toBeVisible();
  const defense = page.locator("#defense-scenarios");
  await expect(defense.getByRole("heading")).toHaveText("방어 방법");
  const links = defense.getByRole("link");
  await expect(links).toHaveCount(5);
  const hrefs = await links.evaluateAll(items =>
    items.map(item => item.getAttribute("href"))
  );
  expect(hrefs).toEqual([
    "/ko/defense",
    "/ko/learn#by-output",
    "/ko/learn#threats",
    "/ko/learn#sanitize",
    "/ko/skills",
  ]);
  await links.nth(1).click();
  await expect(page).toHaveURL(/\/ko\/learn#by-output$/);
  await expect(page.locator("#by-output")).toBeInViewport();
  for (const id of ["threats", "sanitize"])
    await expect(page.locator(`#${id}`)).toHaveCount(1);

  // 접어 둔 소개도 열 수 있다.
  await page.goto("/ko#contributing");
  await expect(page.locator("details#contributing")).toHaveAttribute(
    "open",
    ""
  );
});

test("학습 노트의 목차와 시나리오 링크가 모두 열린다", async ({
  page,
  request,
}) => {
  await page.goto("/ko/learn");
  const toc = page.getByRole("navigation", { name: "이 글의 순서" });
  const targets = await toc
    .getByRole("link")
    .evaluateAll(items => items.map(item => item.getAttribute("href")!));
  expect(targets.length).toBeGreaterThanOrEqual(5);
  for (const target of targets)
    await expect(page.locator(target)).toHaveCount(1);

  const links = await page
    .locator('#surfaces a[href*="/scenarios/"]')
    .evaluateAll(items => items.map(item => item.getAttribute("href")!));
  expect(links.length).toBeGreaterThanOrEqual(6);
  for (const href of links)
    expect((await request.get(href)).status()).toBe(200);

  // 제목 수준을 건너뛰지 않는다.
  const levels = await page
    .locator("main :is(h1, h2, h3, h4)")
    .evaluateAll(items => items.map(item => Number(item.tagName[1])));
  expect(levels[0]).toBe(1);
  levels.forEach((level, index) => {
    if (index > 0) expect(level - levels[index - 1]).toBeLessThanOrEqual(1);
  });
});

test("포럼은 외부 글의 기호를 걷어 내고 글자로만 보여 준다", async ({
  page,
}) => {
  await page.route("https://api.github.com/**", route =>
    route.fulfill({
      json: [
        {
          id: 1,
          number: 4,
          title: "[Discussion] Iframe allowlists",
          body: '## Background\n\nWe use **DOMPurify**. <img src=x onerror="window.pwned=1">',
          state: "open",
          html_url: "https://github.com/Kimsangmook/xss-playground/issues/4",
          user: null,
          labels: [],
          comments: 1,
          created_at: "",
          updated_at: "",
        },
      ],
    })
  );
  await page.goto("/ko/forum");
  const card = page.getByRole("article");
  await expect(card.getByRole("heading")).toHaveText("#4 Iframe allowlists");
  await expect(card.locator("p").first()).toHaveText(
    'We use DOMPurify. <img src=x onerror="window.pwned=1">'
  );
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
  expect(await page.evaluate(() => "pwned" in window)).toBe(false);

  // 규칙은 토론 목록 아래에 하나로 모은다.
  const headings = await page.locator("main h2").allInnerTexts();
  expect(headings).toEqual(["열린 토론", "글 작성 전에"]);
  await expect(
    page.locator("#before-writing + ul").getByRole("listitem")
  ).toHaveCount(7);
});

test("방어 방법의 목차와 다시 확인 링크가 모두 열린다", async ({
  page,
  request,
}) => {
  await page.goto("/ko/defense");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "XSS 방어 방법"
  );
  const toc = page.getByRole("navigation", { name: "이 글의 순서" });
  const targets = await toc
    .getByRole("link")
    .evaluateAll(items => items.map(item => item.getAttribute("href")!));
  expect(targets.length).toBeGreaterThanOrEqual(8);
  for (const target of targets)
    await expect(page.locator(target)).toHaveCount(1);

  const links = await page
    .locator('article a[href^="/ko/scenarios/"]')
    .evaluateAll(items => [
      ...new Set(items.map(item => item.getAttribute("href")!)),
    ]);
  // 시나리오 31개가 모두 어느 구역에서든 이어진다.
  expect(links.length).toBe(31);
  for (const href of links)
    expect((await request.get(href)).status()).toBe(200);

  // 코드는 글자로만 보여 준다. 예시의 img가 요소로 생기지 않는다.
  await expect(page.locator("article img")).toHaveCount(0);
  await expect(page.locator("article script:not([type])")).toHaveCount(0);
});

test("시나리오의 방어 방법이 방어 방법 화면의 맞는 구역으로 간다", async ({
  page,
}) => {
  await page.goto("/ko/scenarios/javascript-url#defense");
  await page
    .locator("#defense")
    .getByRole("link", { name: /방어 방법 가이드/ })
    .click();
  await expect(page).toHaveURL(/\/ko\/defense#url$/);
  await expect(page.locator("#url")).toBeInViewport();
  await page
    .locator("#url")
    .getByRole("link", { name: "javascript: URL 프로토콜" })
    .click();
  await expect(page).toHaveURL(/\/ko\/scenarios\/javascript-url$/);

  // 구역 id는 시나리오마다 하나씩 실제로 있다.
  for (const [slug, id] of [
    ["top-redirect", "isolation"],
    ["post-message", "message"],
    ["svg-onload", "sanitize"],
    ["csrf-image", "extra"],
    ["delayed-attack", "principles"],
  ]) {
    await page.goto(`/ko/scenarios/${slug}`);
    const href = await page
      .locator("#defense")
      .getByRole("link", { name: /방어 방법 가이드/ })
      .getAttribute("href");
    expect(href).toBe(`/ko/defense#${id}`);
    await page.goto(href!);
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
