import { expect, type Page, test } from "@playwright/test";
import { SIM_TEXT } from "../src/features/xss-simulation/i18n";
import { startLocalSite } from "./localSite";

const PAGES = [
  "/ko",
  "/ko/check",
  "/ko/defense",
  "/ko/learn",
  "/ko/simulator",
  "/ko/skills",
  "/ko/forum",
  "/ko/privacy",
  "/ko/redirected?from=svg-onload",
  "/ko/scenarios/dom-innerhtml-sink",
  "/ko/scenarios/phishing-form",
];

/** 정책이 막은 것을 모은다. */
const collectViolations = async (page: Page) => {
  const found: string[] = [];
  await page.exposeFunction("reportViolation", (text: string) => {
    found.push(text);
  });
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", event => {
      const { reportViolation } = window as unknown as {
        reportViolation: (text: string) => void;
      };
      reportViolation(`${event.effectiveDirective} ${event.blockedURI}`);
    });
  });
  return found;
};

test("화면마다 새 nonce로 CSP를 걸고, 우리 스크립트는 막히지 않는다", async ({
  page,
}) => {
  const violations = await collectViolations(page);
  const nonces = new Set<string>();
  for (const url of PAGES) {
    const response = await page.goto(url);
    const csp = (await response!.headerValue("content-security-policy")) ?? "";
    const nonce = /script-src 'nonce-([^']+)' 'strict-dynamic';/.exec(csp)?.[1];
    expect(nonce, url).toBeTruthy();
    expect(csp, url).toContain("object-src 'none'");
    expect(csp, url).toContain("base-uri 'none'");
    expect(csp, url).not.toContain("unsafe");
    nonces.add(nonce!);
    await page.waitForLoadState("networkidle");
  }
  expect(nonces.size).toBe(PAGES.length);
  expect(violations).toEqual([]);
});

test("화면에 끼어든 인라인 코드는 실행되지 않는다", async ({ page }) => {
  const violations = await collectViolations(page);
  await page.goto("/ko");
  await page.evaluate(() => {
    const box = document.createElement("div");
    box.innerHTML = `<img src="data:," onerror="window.pwned=1"><a id="js" href="javascript:window.pwned=1">x</a>`;
    document.body.append(box);
    document.querySelector<HTMLElement>("#js")?.click();
  });
  await expect.poll(() => violations.length).toBeGreaterThanOrEqual(2);
  expect(await page.evaluate(() => "pwned" in window)).toBe(false);
});

test("다른 화면에서 넘어와도 시뮬레이터가 코드를 실행한다", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/ko/learn");
  await page.locator('.site-nav-links a[href="/ko/simulator"]').click();
  await expect(page.locator(".cm-content")).toBeVisible();
  await page
    .getByRole("button", { name: new RegExp(`^${SIM_TEXT.ko.run}`) })
    .click();
  await expect(page.getByTestId("verdict").first()).toHaveAttribute(
    "data-verdict",
    "executed"
  );
});

test("시뮬레이터의 바깥 문서는 다른 사이트에서 쓸 수 없다", async ({
  page,
  baseURL,
}) => {
  const frame = `${baseURL}/simulator/frame.html`;
  const response = await page.goto(frame);
  expect(await page.evaluate(() => window.origin)).toBe("null");
  expect(response!.headers()["x-robots-tag"]).toContain("noindex");
  // 새 창으로 열고 보낸 코드도 받지 않는다.
  await page.evaluate(() =>
    window.postMessage(
      {
        type: "run",
        config: { key: "k", html: "x", message: null, title: "" },
      },
      "*"
    )
  );
  await page.waitForTimeout(200);
  await expect(page.locator("iframe")).toHaveCount(0);

  const site = await startLocalSite();
  await page.goto(
    site.publish(`<iframe src="${frame}" width="400" height="300"></iframe>`)
  );
  await expect.poll(() => page.frames()[1]?.url()).toMatch(/^chrome-error:/);
  site.close();
});
