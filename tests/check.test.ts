import { describe, expect, it } from "vitest";
import { buildPrompt } from "@/_pages/check/lib/buildPrompt";
import {
  CHECK_IDS,
  CHECK_SCENARIO,
  createCheckCode,
} from "@/_pages/check/model/checks";
import { createTestCode, findScenario, TEST_GUIDE } from "@/entities/scenario";
import { LOCALES } from "@/shared/config";

const ORIGIN = "https://playground.test";

describe("점검 화면", () => {
  it("기능마다 있는 시나리오의 테스트 코드를 그대로 쓴다", () => {
    CHECK_IDS.forEach(id => {
      const slug = CHECK_SCENARIO[id];
      expect(findScenario(slug), id).toBeTruthy();
      LOCALES.forEach(locale => {
        const { code } = createCheckCode(id, ORIGIN, locale)!;
        const source = createTestCode(slug, ORIGIN, locale)!.variants;
        expect(source.some(variant => variant.code.includes(code))).toBe(true);
        expect(code).toContain(`${ORIGIN}/${locale}/redirected?from=${slug}`);
        expect(TEST_GUIDE[slug][locale].blocked).toBeTruthy();
      });
    });
  });

  it("다른 사람이 여는 자리에는 바로 이동하는 코드를 주지 않는다", () => {
    (["post", "search", "refill", "admin"] as const).forEach(id =>
      expect(createCheckCode(id, ORIGIN, "ko")!.mode).toBe("observe")
    );
  });

  it("링크 입력칸에는 태그 없이 주소만 준다", () => {
    expect(createCheckCode("link", ORIGIN, "ko")!.code).toMatch(
      /^javascript:void\([^<>"]+\)$/
    );
  });

  it("결과를 나눠 요청에 적고, 고르지 않은 기능의 결과는 넣지 않는다", () => {
    const prompt = buildPrompt("ko", ["search", "post", "link"], {
      post: "ran",
      search: "notRun",
      upload: "ran",
    });
    expect(prompt).toMatch(
      /실행된 곳:\n- 댓글, 게시글: \S+\/ko\/scenarios\/event-handler-attribute#defense\n\n실행되지 않은 곳:\n- 검색어, URL 파라미터\n\n아직 확인하지 않은 곳:\n- 링크 입력란\n/
    );
    expect(prompt).not.toContain("파일 업로드");
  });
});
