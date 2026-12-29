import { expect, type Locator, type Page, test } from "@playwright/test";
import {
  createTestCode,
  createTestFile,
  getScenarioI18n,
  SCENARIOS,
} from "../src/entities/scenario";
import { type ILocalSite, startLocalSite } from "./localSite";

let site: ILocalSite;
test.beforeAll(async () => {
  site = await startLocalSite();
});
test.afterAll(() => site.close());

/** 화면의 복사 버튼을 눌러 클립보드에 들어온 코드를 읽는다. */
const copyFromPage = async (page: Page, slug: string, variant: number) => {
  await page.goto(`/ko/scenarios/${slug}`);
  const panel = page.locator("section", {
    has: page.getByTestId("test-code"),
  });
  await expect(panel.getByTestId("test-code")).toContainText(
    new URL(page.url()).origin
  );
  const choices = panel.getByRole("group").getByRole("button");
  if ((await choices.count()) > 1) await choices.nth(variant).click();
  await panel.getByRole("button", { name: "테스트 코드 복사" }).click();
  return page.evaluate(() => navigator.clipboard.readText());
};

/** 눌러야 움직이는 코드에서 누를 곳 */
const clickTarget = (page: Page, slug: string): Locator => {
  if (slug === "data-url-wrapper")
    return page.frameLocator("iframe").getByRole("button");
  return page.locator("body a, body button").first();
};

/** 결과까지 정해져 있는 시나리오. 나머지는 브라우저 설정에 따라 달라진다. */
const RESULTS: Record<string, string> = {
  "post-message": "동작함",
  "parent-message-listener-probe": "차단됨",
  "sop-probe": "차단됨",
  "token-exfil": "차단됨",
  "beacon-exfil": "동작함",
  "csrf-image": "동작함",
  "history-pollution": "동작함",
  "clipboard-hijack": "동작함",
  "auto-download": "이동함",
};

const expectArrival = async (page: Page, slug: string, place: string) => {
  await expect(page).toHaveURL(
    new RegExp(`/ko/redirected\\?from=${slug}#at=`),
    { timeout: 15_000 }
  );
  await expect(page.getByTestId("arrival-scenario")).toHaveText(
    getScenarioI18n("ko", slug)!.title
  );
  await expect(page.getByTestId("arrival-place")).toHaveText(place);
  const result = page.getByTestId("arrival-result");
  if (RESULTS[slug]) await expect(result).toHaveText(RESULTS[slug]);
  else await expect(result).toHaveText(/이동함|동작함|차단됨/);
};

for (const { slug } of SCENARIOS) {
  const { placement, variants } = createTestCode(
    slug,
    "http://localhost",
    "ko"
  )!;
  variants.forEach(({ mode }, index) => {
    test(`${slug} (${mode}): 복사한 코드가 도착 화면까지 간다`, async ({
      page,
      context,
    }) => {
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      const code = await copyFromPage(page, slug, index);
      const file = createTestFile(placement, code);
      const url = site.publish(file.content, { type: file.type });

      const local = await context.newPage();
      await local.goto(url, { waitUntil: "commit" });

      if (mode === "move") return expectArrival(local, slug, site.origin);

      if (mode === "click" && slug !== "popup-spam") {
        await clickTarget(local, slug).click();
        // data: iframe은 바깥 주소를 읽을 수 없어 위치를 알리지 않는다.
        if (slug === "data-url-wrapper") {
          await expect(local).toHaveURL(/redirected\?from=data-url-wrapper/);
          await expect(local.getByTestId("arrival-place")).toHaveText(
            "알 수 없음"
          );
          return;
        }
        return expectArrival(local, slug, site.origin);
      }

      if (slug === "notification-permission") {
        await context.grantPermissions(["notifications"], {
          origin: site.origin,
        });
        await local.locator("#xss-playground").click();
      }
      if (slug === "clipboard-hijack") {
        await local.locator("p").selectText();
        await local.keyboard.press("ControlOrMeta+c");
      }
      const popup = context.waitForEvent("page");
      if (mode === "observe") await local.locator("body > a").click();
      else await clickTarget(local, slug).click();
      await expect(local).toHaveURL(new RegExp(`^${url}(#.*)?$`));
      await expectArrival(await popup, slug, site.origin);
    });
  });
}

test("이스케이프한 페이지에서는 코드가 글자로 남고 이동하지 않는다", async ({
  page,
  baseURL,
}) => {
  const { code } = createTestCode("script-tag-injection", baseURL!, "ko")!
    .variants[0];
  const url = site.publish(
    `<p>${code.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</p>`
  );
  await page.goto(url);
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(url);
  await expect(page.locator("p")).toHaveText(code);
});

test("CSP가 요청을 실제로 막을 때만 차단됨으로 보여 준다", async ({
  page,
  context,
  baseURL,
}) => {
  const csp = "default-src 'none'; script-src 'unsafe-inline'";
  const cases = ["beacon-exfil", "csrf-image"].flatMap(slug => [
    { slug, policy: { csp }, expected: "차단됨" },
    { slug, policy: { reportOnly: csp }, expected: "동작함" },
  ]);
  for (const { slug, policy, expected } of cases) {
    const { code } = createTestCode(slug, baseURL!, "ko")!.variants[0];
    await page.goto(site.publish(code, policy));
    const popup = context.waitForEvent("page");
    await page.locator("a").click();
    await expect((await popup).getByTestId("arrival-result")).toHaveText(
      expected
    );
  }
});

test("sandbox iframe 안에서 도착하면 바깥 이동이 막혔다고 알린다", async ({
  page,
  baseURL,
}) => {
  const { code } = createTestCode("script-tag-injection", baseURL!, "ko")!
    .variants[0];
  const srcdoc = code.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const cases = [
    { attribute: `src="${site.publish(code)}"`, place: site.origin },
    {
      attribute: `srcdoc="${srcdoc}"`,
      place: "내 컴퓨터의 파일 또는 격리된 iframe",
    },
  ];
  for (const { attribute, place } of cases) {
    await page.goto(
      site.publish(
        `<iframe sandbox="allow-scripts" ${attribute} width="900" height="900"></iframe>`
      )
    );
    const frame = page.frameLocator("iframe");
    await expect(frame.getByTestId("arrival-place")).toHaveText(place);
    await expect(frame.getByText("iframe 안에서 열렸습니다")).toBeVisible();
  }
});

test("홈에서 바로 복사할 수 있다", async ({ page, context, baseURL }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ko");
  const catalog = page.locator("#scenarios");
  await expect(catalog.getByRole("listitem")).toHaveCount(SCENARIOS.length);
  await catalog.getByRole("searchbox").fill("innerHTML");
  await expect(
    catalog.getByRole("link", {
      name: getScenarioI18n("ko", "dom-innerhtml-sink")!.title,
    })
  ).toBeVisible();
  await catalog.getByRole("button", { name: "코드 복사" }).first().click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    `${baseURL}/ko/redirected?from=`
  );
});
