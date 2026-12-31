import { describe, expect, it } from "vitest";
import { tokenize } from "@/shared/ui/highlight";

const classesOf = (code: string, syntax: Parameters<typeof tokenize>[1]) =>
  tokenize(code, syntax).map(
    token => `${code.slice(token.from, token.to)}:${token.className}`
  );

describe("코드 색 구분", () => {
  it("기본은 HTML로 읽는다", () => {
    expect(classesOf("<img alt>", undefined)).toContain("img:tok-tag");
  });

  it("JavaScript는 키워드와 문자열을 나눈다", () => {
    const found = classesOf(`const a = "x";`, "javascript");
    expect(found).toContain("const:tok-keyword");
    expect(found).toContain(`"x":tok-string`);
  });

  it("JSX는 태그 이름을 나눈다", () => {
    expect(classesOf("<div id={a} />", "jsx")).toContain("div:tok-tag");
  });

  it("text는 색을 넣지 않는다", () => {
    expect(tokenize("Set-Cookie: a=<b>", "text")).toEqual([]);
  });
});
