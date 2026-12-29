import { expect, test } from "@playwright/test";
import { SIM_TEXT } from "../src/features/xss-simulation/i18n";

const KO = SIM_TEXT.ko;

// headless shell은 sandbox iframe을 같은 프로세스에서 돌려 탭이 함께 멈춘다.
// 사용자가 쓰는 Chrome과 같은 방식으로 도는 전체 Chromium으로 확인한다.
test.use({ channel: "chromium" });

test("무한 반복으로 멈춘 실행은 자동으로 중지되고 다시 실행할 수 있다", async ({
  page,
}) => {
  await page.goto("/ko/simulator");
  await page.locator(".cm-content").click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.insertText("<script>while (true) {}</script>");
  const run = page.getByRole("button", { name: new RegExp(`^${KO.run}`) });
  await run.click();
  const verdict = page.getByTestId("verdict");
  await expect(verdict).toHaveAttribute("data-verdict", "hung", {
    timeout: 15_000,
  });
  await expect(page.locator("iframe")).toHaveCount(0);

  // 화면은 멈추지 않았고, 예시를 골라 다시 실행할 수 있다.
  await page.getByRole("button", { name: KO.reset }).click();
  await run.click();
  await expect(verdict).toHaveAttribute("data-verdict", "executed");
});
