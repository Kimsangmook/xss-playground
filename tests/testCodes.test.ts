import { describe, expect, it } from "vitest";
import {
  createTestCode,
  createTestFile,
  getPlacementSample,
  SCENARIOS,
  TEST_GUIDE,
} from "@/entities/scenario";
import { LOCALES } from "@/shared/config";

const ORIGIN = "https://playground.test";
const ALL = SCENARIOS.flatMap(({ slug }) =>
  LOCALES.map(locale => ({
    slug,
    locale,
    testCode: createTestCode(slug, ORIGIN, locale),
  }))
);

/** 값을 읽거나 몰래 보내는 데 쓰이는 표현. 테스트 코드에는 있을 이유가 없다. */
const FORBIDDEN = [
  /document\.cookie/,
  /(local|session)Storage\s*(\.\s*\w|\[)/,
  /indexedDB/,
  /sendBeacon|XMLHttpRequest|WebSocket|EventSource/,
  /clipboard\.read|getData\(/,
  /location\.(search|pathname|hash)/,
  /document\.(URL|referrer|documentElement)/,
  /\.value\b|FormData/,
  /innerText|outerHTML/,
  /eval\(|new Function|import\(/,
];

describe("테스트 코드", () => {
  it("모든 시나리오와 언어에 코드와 안내가 있다", () => {
    expect(ALL.filter(({ testCode }) => !testCode?.variants.length)).toEqual(
      []
    );
    expect(Object.keys(TEST_GUIDE).sort()).toEqual(
      SCENARIOS.map(({ slug }) => slug).sort()
    );
  });

  it("그 시나리오와 언어의 도착 화면으로 이어진다", () => {
    const wrong = ALL.flatMap(({ slug, locale, testCode }) =>
      testCode!.variants
        .filter(({ code }) => {
          const target = `${ORIGIN}/${locale}/redirected`;
          const isForm = code.includes(`name="from" value="${slug}"`);
          return isForm
            ? !code.includes(`action="${target}"`)
            : !code.includes(`${target}?from=${slug}`);
        })
        .map(({ mode }) => `${slug}/${locale}/${mode}`)
    );
    expect(wrong).toEqual([]);
  });

  it("도착 화면과 예약된 .invalid 주소 말고는 어디에도 연결하지 않는다", () => {
    const hosts = ALL.flatMap(({ testCode }) =>
      testCode!.variants.flatMap(({ code }) =>
        [...code.matchAll(/(?:https?:)?\/\/([\w.-]+\.\w+)/g)].map(m => m[1])
      )
    );
    const outside = [...new Set(hosts)].filter(
      host =>
        host !== "playground.test" &&
        host !== "www.w3.org" &&
        !host.endsWith(".example.invalid")
    );
    expect(outside).toEqual([]);
  });

  it("쿠키, 저장소 값, 입력값, 전체 주소를 읽지 않는다", () => {
    const found = ALL.flatMap(({ slug, testCode }) =>
      testCode!.variants.flatMap(({ code }) =>
        FORBIDDEN.filter(rule => rule.test(code)).map(
          rule => `${slug}: ${rule}`
        )
      )
    );
    expect(found).toEqual([]);
  });

  it("예시 페이지의 script가 입력 때문에 일찍 닫히지 않는다", () => {
    const input = "<img src=x></script><b>";
    expect(getPlacementSample("innerHTML", input)).not.toContain(input);
    expect(getPlacementSample("markdown", input)).not.toContain(input);
  });

  it("SVG 시나리오는 SVG 파일로 받는다", () => {
    const { placement, variants } = createTestCode(
      "file-upload-preview-xss",
      ORIGIN,
      "ko"
    )!;
    expect(createTestFile(placement, variants[0].code)).toMatchObject({
      type: "image/svg+xml",
      content: variants[0].code,
    });
  });
});
