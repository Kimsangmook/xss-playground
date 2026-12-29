import { describe, expect, it } from "vitest";
import {
  cleanIssueTitle,
  summarizeMarkdown,
} from "@/_pages/forum/lib/plainText";

describe("포럼 글 표시", () => {
  it("제목 앞의 분류 표시를 뗀다", () => {
    expect(cleanIssueTitle("[Discussion] Iframe allowlists")).toBe(
      "Iframe allowlists"
    );
    expect(cleanIssueTitle("[Discussion][XSS]  Nicknames")).toBe("Nicknames");
    expect(cleanIssueTitle("Array[0] in titles")).toBe("Array[0] in titles");
    expect(cleanIssueTitle("[Discussion]")).toBe("[Discussion]");
  });

  it("요약에서 마크다운 기호와 제목 줄을 걷어 낸다", () => {
    const body = [
      "## Background",
      "",
      "We render **ProseMirror** output with `DOMPurify`.",
      "- [ ] See [the docs](https://example.com/a)",
      "> quoted",
      "<!-- hidden -->",
    ].join("\n");
    expect(summarizeMarkdown(body, 280)).toBe(
      "We render ProseMirror output with DOMPurify. See the docs quoted"
    );
  });

  it("태그처럼 보이는 글자는 지우지 않고 그대로 둔다", () => {
    expect(summarizeMarkdown('<img src=x onerror="alert(1)"> text', 280)).toBe(
      '<img src=x onerror="alert(1)"> text'
    );
  });

  it("길면 자르고 말줄임표를 붙인다", () => {
    expect(summarizeMarkdown("가".repeat(300), 280)).toHaveLength(281);
  });
});
