import type { TPlacement } from "../model/testCodes";

/** <script> 안에 넣어도 태그가 닫히지 않는 문자열 리터럴 */
const toScriptString = (value: string) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

/** 입력을 안전하지 않게 넣는 예시. 코드가 어느 자리에서 실행되는지 보여 준다. */
const VULNERABLE: Record<
  Exclude<TPlacement, "svgFile">,
  (input: string) => string
> = {
  html: input => input,
  innerHTML: input => `<div id="target"></div>
<script>
  const input = ${toScriptString(input)};
  document.getElementById("target").innerHTML = input;
</script>`,
  jsString: input => `<script>
  const name = "${input}";
</script>`,
  style: input => `<style>
  .profile { color: ${input}; }
</style>`,
  attribute: input => `<input value="${input}">`,
  markdown: input => `<div id="target"></div>
<script>
  // Minimal renderer that does not check the link protocol
  const markdown = ${toScriptString(input)};
  document.getElementById("target").innerHTML =
    markdown.replace(/\\[(.+?)\\]\\((.+)\\)/, '<a href="$2">$1</a>');
</script>`,
};

export const getPlacementSample = (placement: TPlacement, input: string) =>
  placement === "svgFile" ? input : VULNERABLE[placement](input);

/** 내 프로젝트 없이도 바로 열어 볼 수 있는 HTML 파일 */
export const createTestFile = (placement: TPlacement, code: string) =>
  placement === "svgFile"
    ? { name: "xss-playground-test.svg", type: "image/svg+xml", content: code }
    : {
        name: "xss-playground-test.html",
        type: "text/html",
        content: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>XSS Playground local test</title>
</head>
<body>
${getPlacementSample(placement, code)}
</body>
</html>
`,
      };
