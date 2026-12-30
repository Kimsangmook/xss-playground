import { expect, test } from "@playwright/test";
import { SCENARIOS } from "../src/entities/scenario";

const HOSTILE = encodeURIComponent('<img src=x onerror="window.pwned=1">');

test("도착 화면은 주소의 값을 HTML로 그리거나 다른 곳으로 넘기지 않는다", async ({
  page,
}) => {
  const url = `/ko/redirected?from=${HOSTILE}&next=https://evil.invalid#at=${HOSTILE}&result=${HOSTILE}`;
  await page.goto(url);
  await expect(page.locator("h1")).toHaveText("확인할 테스트가 없습니다");
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
  expect(await page.evaluate(() => "pwned" in window)).toBe(false);
  await expect(page.locator('a[href*="evil"]')).toHaveCount(0);

  await page.goto(`/ko/redirected?from=top-redirect#at=${HOSTILE}`);
  await expect(page.getByTestId("arrival-place")).toHaveText("알 수 없음");
});

test("언어를 바꿔도 도착 정보가 남는다", async ({ page }) => {
  await page.goto(
    "/ko/redirected?from=sop-probe#at=http%3A%2F%2Flocalhost%3A4000&result=blocked"
  );
  await page.locator(".site-language").getByText("English").click();
  await expect(page).toHaveURL(/\/en\/redirected\?from=sop-probe#at=/);
  await expect(page.getByTestId("arrival-place")).toHaveText(
    "http://localhost:4000"
  );
  await expect(page.getByTestId("arrival-result")).toHaveText("Blocked");
});

test("코드가 넘긴 실행 위치를 어떤 요청에도 담지 않는다", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", request =>
    requests.push(`${request.url()} ${request.postData() ?? ""}`)
  );
  await page.goto("/ko/redirected?from=sop-probe#at=http%3A%2F%2Fprivate.test");
  await expect(page.getByTestId("arrival-place")).toHaveText(
    "http://private.test"
  );
  await page.waitForLoadState("networkidle");
  expect(requests.filter(line => line.includes("private.test"))).toEqual([]);
});

test("# 뒤가 바뀌면 도착 정보도 바뀐다", async ({ page }) => {
  await page.goto("/ko/redirected?from=sop-probe#at=null&result=worked");
  await expect(page.getByTestId("arrival-result")).toHaveText("동작함");
  await page.evaluate(() => {
    window.location.hash = "at=null&result=blocked";
  });
  await expect(page.getByTestId("arrival-result")).toHaveText("차단됨");
});

test("ads.txt와 개인정보 안내가 열린다", async ({ page, request }) => {
  const adsTxt = await request.get("/ads.txt");
  expect(await adsTxt.text()).toMatch(/^google\.com, pub-\d+, DIRECT, \w+\n$/);
  await page.goto("/ko");
  await page.getByRole("link", { name: "개인정보 안내" }).click();
  await expect(page.locator("h1")).toHaveText("개인정보 안내");
});

test("없는 시나리오는 404 안내를 보여 준다", async ({ page }) => {
  const response = await page.goto("/ko/scenarios/nope");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
});

for (const { slug, surface = "iframe" } of SCENARIOS) {
  test(`${slug}: 상세와 임베드가 오류나 외부 요청 없이 열린다`, async ({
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

    await page.goto(`/en/scenarios/${slug}`);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);

    const response = await page.goto(`/embed/${slug}?lang=en`);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["content-security-policy"]).toContain(
      "frame-ancestors 'self' *"
    );
    if (surface !== "iframe")
      await expect(page.locator(".embed-page a")).toHaveAttribute(
        "href",
        `/en/scenarios/${slug}`
      );
    const count = await page.locator(".embed-actions button").count();
    for (let i = 0; i < count; i += 1)
      await page.locator(".embed-actions button").nth(i).click();
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });
}

test("고른 언어를 기억하고, 주소의 언어가 다르면 고른 언어로 보낸다", async ({
  page,
  context,
  baseURL,
}) => {
  // 고른 적이 없으면 주소의 언어를 그대로 보여 준다.
  await page.goto("/ja/learn");
  await expect(page).toHaveURL(/\/ja\/learn$/);

  await page.goto("/ko/scenarios/top-redirect");
  await page.locator(".site-language").getByText("English").click();
  await expect(page).toHaveURL(/\/en\/scenarios\/top-redirect$/);
  const saved = (await context.cookies()).find(
    cookie => cookie.name === "lang"
  );
  expect(saved?.value).toBe("en");

  // 다른 언어 주소로 직접 들어오면 고른 언어의 같은 화면으로 간다.
  await page.goto("/ko/redirected?from=sop-probe#at=null&result=worked");
  await expect(page).toHaveURL(
    /\/en\/redirected\?from=sop-probe#at=null&result=worked$/
  );
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);

  // 스크립트 없이 언어 링크를 따라가도 그 언어를 기억한다.
  const response = await context.request.get("/ja/learn", {
    headers: {
      referer: `${baseURL}/en/learn`,
      "sec-fetch-mode": "navigate",
    },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(200);
  await page.goto("/ko/learn");
  await expect(page).toHaveURL(/\/ja\/learn$/);

  // 알 수 없는 값은 무시한다.
  await context.addCookies([{ name: "lang", value: "xx", url: baseURL! }]);
  await page.goto("/ko/learn");
  await expect(page).toHaveURL(/\/ko\/learn$/);
});

test("테스트용 화면만 검색 결과에서 빠진다", async ({ request }) => {
  const read = async (path: string) => {
    const response = await request.get(path);
    const html = await response.text();
    return {
      header: response.headers()["x-robots-tag"] ?? "",
      meta: /<meta name="robots" content="([^"]*)"/.exec(html)?.[1] ?? "",
      canonical: html.includes('rel="canonical"'),
    };
  };
  for (const path of ["/embed/top-redirect", "/ko/redirected?from=sop-probe"])
    expect(await read(path), path).toEqual({
      header: "noindex, nofollow",
      meta: "noindex, nofollow",
      canonical: false,
    });
  for (const path of ["/ko", "/ko/scenarios/top-redirect", "/ko/simulator"])
    expect(await read(path), path).toEqual({
      header: "",
      meta: "index, follow",
      canonical: true,
    });
});

test("네이버 소유 확인 태그와 파일이 있다", async ({ request }) => {
  const file = "naverc2da99504f10472528aa3582ae1cf7d7.html";
  const response = await request.get(`/${file}`, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(await response.text()).toBe(`naver-site-verification: ${file}`);
  expect(await (await request.get("/")).text()).toMatch(
    /<meta name="naver-site-verification" content="\w{40}"/
  );
});
