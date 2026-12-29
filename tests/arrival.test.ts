import { describe, expect, it } from "vitest";
import { isTracked } from "@/_app/analytics/isTracked";
import {
  getRedirectedContext,
  parseArrivalHash,
  SCENARIOS,
} from "@/entities/scenario";

const at = (value: string) => `#at=${encodeURIComponent(value)}`;

describe("분석과 광고", () => {
  it("도착 화면과 임베드에서는 켜지 않는다", () => {
    const off = [
      "/ko/redirected",
      "/zh/redirected/",
      "/embed",
      "/embed/sop-probe",
    ];
    const on = ["/ko", "/en/scenarios/sop-probe", "/ja/embed-notes"];
    expect(off.filter(isTracked)).toEqual([]);
    expect(on.filter(isTracked)).toEqual(on);
  });
});

describe("도착 화면이 읽는 값", () => {
  it("실행된 곳의 origin과 결과를 읽는다", () => {
    expect(
      parseArrivalHash(`${at("http://localhost:4000")}&result=blocked`)
    ).toEqual({
      place: { kind: "site", origin: "http://localhost:4000" },
      result: "blocked",
    });
  });

  it("파일과 격리된 iframe을 구분한다", () => {
    expect(parseArrivalHash("#at=null").place.kind).toBe("opaque");
    expect(parseArrivalHash(at("file://")).place.kind).toBe("opaque");
  });

  it.each([
    "",
    "#",
    "#at=",
    at("javascript:alert(1)"),
    at("data:text/html,x"),
    at("<img src=x onerror=alert(1)>"),
    at("https://site.test/path?token=secret"),
    at("https://user:pass@site.test"),
    at(`https://${"a".repeat(300)}.test`),
    "#at=%E0%A4%A",
  ])("origin이 아닌 값은 버린다: %s", hash => {
    expect(parseArrivalHash(hash)).toEqual({
      place: { kind: "unknown" },
      result: undefined,
    });
  });

  it("모르는 결과 값은 버린다", () => {
    expect(parseArrivalHash("#result=<b>hi</b>").result).toBeUndefined();
  });

  it("등록된 시나리오와 예전 이름만 받는다", () => {
    SCENARIOS.forEach(({ slug }) =>
      expect(getRedirectedContext(slug, undefined).scenario).toBe(slug)
    );
    expect(getRedirectedContext("blind-xss", "admin-log")).toEqual({
      source: "blind-xss",
      scenario: "blind-xss-workflow",
      surface: "admin-log",
    });
    [
      undefined,
      "",
      "nope",
      "__proto__",
      "constructor",
      ["top-redirect"],
    ].forEach(from => expect(getRedirectedContext(from, "popup")).toEqual({}));
    expect(
      getRedirectedContext("top-redirect", "popup").surface
    ).toBeUndefined();
  });
});
