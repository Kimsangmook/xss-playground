import { describe, expect, it } from "vitest";
import { createTextMatcher, searchByText } from "@/shared/lib";

const ITEMS = [
  {
    title: "script 태그 삽입",
    keywords: ["HTML 삽입", "script-tag-injection"],
  },
  { title: "innerHTML로 넣는 DOM XSS", keywords: ["DOM XSS"] },
  { title: "postMessage 스푸핑", keywords: ["innerHTML로 그리는 메시지"] },
];

describe("시나리오 검색", () => {
  it("검색어가 비어 있으면 모두 남기고 순서를 바꾸지 않는다", () => {
    expect(searchByText(ITEMS, "  ", "ko")).toEqual(ITEMS);
  });

  it("대소문자와 전각 문자를 가리지 않는다", () => {
    const matches = createTextMatcher("ＩＮＮＥＲhtml", "ko");
    expect(matches("innerHTML로 넣는 DOM XSS")).toBe(true);
    expect(matches("script 태그 삽입")).toBe(false);
  });

  it("띄어 쓴 낱말이 모두 들어 있어야 맞는다", () => {
    const titles = (query: string) =>
      searchByText(ITEMS, query, "ko").map(item => item.title);
    expect(titles("dom innerhtml")).toEqual(["innerHTML로 넣는 DOM XSS"]);
    expect(titles("dom 없는말")).toEqual([]);
  });

  it("제목이 맞는 것을 다른 글만 맞는 것보다 앞에 둔다", () => {
    const reversed = [...ITEMS].reverse();
    expect(
      searchByText(reversed, "innerhtml", "ko").map(item => item.title)
    ).toEqual(["innerHTML로 넣는 DOM XSS", "postMessage 스푸핑"]);
  });
});
