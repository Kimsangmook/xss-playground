import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const ROOT = path.resolve(__dirname, "..");
const FILES = [
  {
    id: "skill",
    name: "SKILL.md",
    url: "/skills/xss-check/SKILL.md",
    source: "skills/xss-check/SKILL.md",
  },
  {
    id: "agent",
    name: "xss-reviewer.md",
    url: "/skills/agents/xss-reviewer.md",
    source: "skills/agents/xss-reviewer.md",
  },
];
const sourceOf = (file: (typeof FILES)[number]) =>
  readFileSync(path.join(ROOT, file.source), "utf8");

const TITLES = {
  ko: "XSS 점검 스킬",
  en: "XSS check skill",
  ja: "XSS チェックスキル",
  zh: "XSS 检测技能",
};

for (const [locale, title] of Object.entries(TITLES)) {
  test(`${locale}: 스킬 화면이 오류나 외부 요청, 광고 없이 열린다`, async ({
    page,
    baseURL,
  }) => {
    const problems: string[] = [];
    page.on("pageerror", error => problems.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") problems.push(message.text());
    });
    page.on("request", request => {
      if (/^https?:/.test(request.url()) && !request.url().startsWith(baseURL!))
        problems.push(`외부 요청 ${request.url()}`);
    });

    const response = await page.goto(`/${locale}/skills`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://xss-playground.com/${locale}/skills`
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="ja"]')
    ).toHaveAttribute("href", "https://xss-playground.com/ja/skills");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "index, follow"
    );
    await expect(page.locator("ins.adsbygoogle")).toHaveCount(0);

    await expect(page.getByTestId("plugin-command")).toHaveText(
      "/plugin install xss-playground --marketplace kimsangmook/xss-playground"
    );
    await expect(page.getByTestId("codex-command")).toHaveText(
      /^codex plugin marketplace add kimsangmook\/xss-playground\s+codex plugin add xss-playground@xss-playground$/
    );
    await expect(page.getByTestId("skills-cli-command")).toHaveText(
      "npx skills add kimsangmook/xss-playground"
    );

    // 두 파일의 원문과 받는 명령이 화면에 글자로 있다.
    for (const file of FILES) {
      const card = page.getByTestId(`file-${file.id}`);
      await expect(card.locator("pre")).toHaveText(sourceOf(file));
      await expect(card.locator("pre *")).toHaveCount(0);
      await expect(card.locator("a[download]")).toHaveAttribute(
        "href",
        file.url
      );
    }
    // 접어 둔 칸에 있어 보이는 글자가 아니라 담긴 글자를 읽는다.
    const command = await page.getByTestId("install-command").textContent();
    expect(command!.split("\n")).toEqual([
      "mkdir -p .claude/skills/xss-check .claude/agents",
      "curl -fsSL https://xss-playground.com/skills/xss-check/SKILL.md -o .claude/skills/xss-check/SKILL.md",
      "curl -fsSL https://xss-playground.com/skills/agents/xss-reviewer.md -o .claude/agents/xss-reviewer.md",
    ]);

    // 메뉴에서 지금 위치로 표시된다.
    await expect(
      page.locator('.site-nav-desktop a[aria-current="page"]')
    ).toHaveAttribute("href", `/${locale}/skills`);

    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });
}

for (const file of FILES) {
  test(`${file.name}: 원문을 언어 주소로 보내지 않고 글자로 내준다`, async ({
    request,
  }) => {
    // 언어를 골라 둔 사람이나 영어가 아닌 브라우저에서도 같은 주소로 받는다.
    const response = await request.get(file.url, {
      maxRedirects: 0,
      headers: { cookie: "lang=ko", "accept-language": "ja" },
    });
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe(
      "text/plain; charset=utf-8"
    );
    expect(response.headers()["x-content-type-options"]).toBe("nosniff");
    expect(await response.text()).toBe(sourceOf(file));
  });
}

test("정해 둔 두 파일 말고는 내주지 않는다", async ({ request }) => {
  for (const url of [
    "/skills/README.md",
    "/skills/LICENSE",
    "/skills/xss-check/README.md",
    "/skills/agents/..%2F..%2Fpackage.json",
    "/evals/xss-check/answer-key.md",
  ]) {
    // 점이 없는 주소는 언어 주소로 넘어간 뒤에 404가 된다.
    const response = await request.get(url);
    expect(response.status(), url).toBe(404);
    expect(await response.text(), url).not.toContain("MIT License");
  }
});

test("쓰는 도구를 고르면 그 설치 방법만 보이고 아래 내용은 움직이지 않는다", async ({
  page,
}) => {
  await page.goto("/ko/skills");
  const picker = page.getByRole("group", { name: "사용하는 도구" });
  const top = () =>
    page
      .locator("#prompts-title")
      .evaluate(element => element.getBoundingClientRect().top + scrollY);
  await expect(page.getByTestId("plugin-command")).toBeVisible();
  await expect(page.getByTestId("codex-command")).toBeHidden();
  const before = await top();

  await picker.getByRole("button", { name: "Codex" }).click();
  await expect(page.getByTestId("codex-command")).toBeVisible();
  await expect(page.getByTestId("plugin-command")).toBeHidden();
  expect(await top()).toBe(before);

  // ChatGPT 안내의 링크는 접어 둔 파일을 펼친다.
  await picker.getByRole("button", { name: "다른 도구" }).click();
  await expect(page.getByTestId("file-skill")).toBeHidden();
  await page.getByRole("link", { name: "SKILL.md 다운로드" }).click();
  await expect(page.getByTestId("file-skill")).toBeVisible();
});

test("보고서 예시가 실제 시나리오의 막는 법으로 이어진다", async ({ page }) => {
  await page.goto("/ko/skills");
  await page.getByTestId("report-example").getByRole("link").click();
  await expect(page).toHaveURL(/scenarios\/dom-innerhtml-sink#defense$/);
  await expect(page.locator("#defense")).toBeVisible();
});

test("원문을 복사하고 내려받아도 화면이 움직이지 않는다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ko/skills#files");

  for (const file of FILES) {
    const card = page.getByTestId(`file-${file.id}`);
    // 누를 때 화면이 스크롤되면 자리가 달라 보이므로 먼저 옮겨 둔다.
    await card.getByRole("button", { name: "복사" }).scrollIntoViewIfNeeded();
    const before = await card.boundingBox();
    const next = await page.locator("#install").boundingBox();

    await card.getByRole("button", { name: "복사" }).click();
    await expect(card.locator('button[data-state="copied"]')).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      sourceOf(file)
    );
    expect(await card.boundingBox()).toEqual(before);
    expect(await page.locator("#install").boundingBox()).toEqual(next);

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      card.getByRole("link", { name: "다운로드" }).click(),
    ]);
    expect(download.suggestedFilename()).toBe(file.name);
    expect(readFileSync(await download.path(), "utf8")).toBe(sourceOf(file));
    await expect(page).toHaveURL(/\/ko\/skills#files$/);
  }

  // 접어 둔 원문은 펼치면 상자 안에서 스크롤한다.
  const skill = page.getByTestId("file-skill");
  await skill.getByRole("button", { name: /모두 보기/ }).click();
  const box = await skill.locator("pre").boundingBox();
  expect(box!.height).toBeLessThanOrEqual(322);
});

test("다운로드와 복사를 방법별로 GA에 남기고 복사한 글은 보내지 않는다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.addInitScript(() => {
    const calls: unknown[][] = [];
    Object.assign(window, {
      gaCalls: calls,
      gtag: (...args: unknown[]) => calls.push(args),
    });
  });
  await page.goto("/ko/skills#files");
  const calls = () =>
    page.evaluate(
      () => (window as unknown as { gaCalls: unknown[][] }).gaCalls
    );
  const expected: unknown[][] = [];
  const add = (name: string, file_name: string, method: string) =>
    expected.push(["event", name, { file_name, method }]);

  for (const file of FILES) {
    const card = page.getByTestId(`file-${file.id}`);
    await Promise.all([
      page.waitForEvent("download"),
      card.getByRole("link", { name: "다운로드" }).click(),
    ]);
    add("skill_download", file.name, "button");
    await card.getByRole("button", { name: "복사" }).click();
    add("skill_copy", file.name, "button");
    await expect.poll(calls).toEqual(expected);
  }

  // 선택한 글이 없으면 남기지 않고, 직접 선택해 복사하면 남긴다.
  const command = page.getByTestId("install-command");
  await command.focus();
  await page.keyboard.press("ControlOrMeta+C");
  await command.selectText();
  await page.keyboard.press("ControlOrMeta+C");
  add("skill_copy", "install-command", "selection");
  await expect.poll(calls).toEqual(expected);

  await page
    .locator('section[aria-labelledby="prompts-title"]')
    .getByRole("button", { name: "복사" })
    .first()
    .click();
  add("skill_copy", "prompt-1", "button");
  await expect.poll(calls).toEqual(expected);
});

test("홈에서 스킬 화면으로 간다", async ({ page }) => {
  await page.goto("/ko");
  await page
    .locator("#defense-scenarios")
    .getByRole("link", { name: "AI 코딩 도구로 내 코드 점검하기" })
    .click();
  await expect(page).toHaveURL(/\/ko\/skills$/);
});

test("메뉴와 학습 노트에서 스킬 화면으로 간다", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ko/learn");
  await page
    .locator("#method")
    .getByRole("link", { name: /XSS 점검 스킬/ })
    .click();
  await expect(page).toHaveURL(/\/ko\/skills$/);

  await page.goto("/ko");
  await page
    .locator(".site-nav-desktop")
    .getByRole("link", { name: "스킬" })
    .click();
  await expect(page.locator("h1")).toHaveText("XSS 점검 스킬");

  // 좁은 화면에서는 서랍 메뉴에 있다.
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/ko");
  await page.getByRole("button", { name: "메뉴 열기" }).click();
  await page
    .locator("#mobile-navigation")
    .getByRole("link", { name: "스킬" })
    .click();
  await expect(page).toHaveURL(/\/ko\/skills$/);
});

for (const width of [1040, 1080, 1280, 1400, 1440]) {
  test(`${width}px: 메뉴가 네 언어에서 한 줄에 들어가고 검색 칸과 겹치지 않는다`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 700 });
    for (const locale of Object.keys(TITLES)) {
      await page.goto(`/${locale}/skills`);
      const gap = await page.evaluate(() => {
        const links = document.querySelector(".site-nav-links")!;
        const last = links.lastElementChild!.getBoundingClientRect();
        const search = document
          .querySelector(".site-search-button")!
          .getBoundingClientRect();
        return {
          overflow: links.scrollWidth - links.clientWidth,
          toSearch: Math.round(search.left - last.right),
          page: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      expect(gap.overflow, locale).toBe(0);
      expect(gap.toSearch, locale).toBeGreaterThanOrEqual(8);
      // 스크롤바가 자리를 차지하는 환경에서는 음수가 된다.
      expect(gap.page, locale).toBeLessThanOrEqual(0);
    }
  });
}
