import { expect, test } from "@playwright/test";

/** 줄, 따옴표, 엔티티가 그대로 넘어가는지 볼 값 */
const TRICKY = `<img src=x onerror="a('1')">\n  &lt;b&gt; \\u003c\t끝\n\n</script>`;

test("테스트 코드는 색과 줄 번호가 붙어도 원문 그대로 복사된다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ko/scenarios/post-message");
  const code = page.getByTestId("test-code");
  await expect(code.locator(".tok-tag").first()).toBeVisible();
  await page.getByRole("button", { name: /모두 보기/ }).click();

  await page.getByRole("button", { name: "테스트 코드 복사" }).click();
  const read = () => page.evaluate(() => navigator.clipboard.readText());
  await expect.poll(read).toContain("<script>");
  const original = await read();
  expect(await code.textContent()).toBe(original);

  await page.evaluate(() => navigator.clipboard.writeText(""));
  await code.selectText();
  await page.keyboard.press("ControlOrMeta+C");
  await expect.poll(async () => (await read()).trimEnd()).toBe(original);
});

test("입력 미리보기는 편집기로 적은 코드를 그대로 보여 준다", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ko/scenarios/script-tag-injection");
  await page.locator("#preview summary").click();
  const editor = page.locator("#preview .cm-content");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.evaluate(text => navigator.clipboard.writeText(text), TRICKY);
  await page.keyboard.press("ControlOrMeta+V");
  await page.getByRole("button", { name: "텍스트 미리보기" }).click();
  expect(await page.locator("#preview pre").first().textContent()).toBe(TRICKY);
});

test("Tab은 커서 자리에 두 칸을 넣고 상태 줄이 위치를 알린다", async ({
  page,
}) => {
  await page.goto("/ko/scenarios/script-tag-injection");
  await page.locator("#preview summary").click();
  const editor = page.locator("#preview .cm-content");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.type("ab");
  await page.keyboard.press("Tab");
  await page.keyboard.type("c");
  expect(await editor.textContent()).toBe("ab  c");
  await expect(page.locator("#preview").getByText("줄 1, 칸 6")).toBeVisible();
});
