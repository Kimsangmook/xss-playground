import { describe, expect, it } from "vitest";
import { sitemap } from "@/_app/metadata";
import { createCheckSeoMetadata } from "@/_pages/check/seo";
import { createDefenseSeoMetadata } from "@/_pages/defense/seo";
import { createHomeSeoMetadata } from "@/_pages/home/seo";
import { createRedirectedSeoMetadata } from "@/_pages/redirected/seo";
import { createScenarioSeoMetadata } from "@/_pages/scenario/seo";
import { createSkillsSeoMetadata } from "@/_pages/skills/seo";
import { SCENARIOS } from "@/entities/scenario";
import { LOCALES, SITE_URL } from "@/shared/config";
import { getAbsoluteMetadataTitle } from "@/shared/seo";

const titleOf = (metadata: Parameters<typeof getAbsoluteMetadataTitle>[0]) =>
  getAbsoluteMetadataTitle(metadata, "");

describe("검색 노출", () => {
  it("홈과 시나리오는 색인하고, 제목에 XSS 테스트라는 말이 있다", () => {
    const words = { ko: "XSS 테스트", en: "XSS Test", ja: "XSS テスト" };
    LOCALES.forEach(locale => {
      const word = { ...words, zh: "XSS 测试" }[locale];
      const pages = [
        createHomeSeoMetadata(locale),
        ...SCENARIOS.map(({ slug }) => createScenarioSeoMetadata(locale, slug)),
      ];
      pages.forEach(page => {
        expect(page.robots).toMatchObject({ index: true, follow: true });
        expect(titleOf(page)).toContain(word);
      });
      expect(new Set(pages.map(titleOf)).size).toBe(pages.length);
    });
  });

  it("스킬 화면은 색인하고, 제목에 XSS와 도구 이름이 있다", () => {
    LOCALES.forEach(locale => {
      const page = createSkillsSeoMetadata(locale);
      expect(page.robots).toMatchObject({ index: true, follow: true });
      expect(titleOf(page)).toMatch(/XSS/);
      expect(titleOf(page)).toMatch(/Claude Code.*Codex/);
    });
  });

  it("점검 화면은 색인하고 사이트맵에 있다", () => {
    const urls = sitemap().map(({ url }) => url);
    LOCALES.forEach(locale => {
      const page = createCheckSeoMetadata(locale);
      expect(page.robots).toMatchObject({ index: true, follow: true });
      expect(titleOf(page)).toMatch(/XSS/);
      expect(urls).toContain(`${SITE_URL}/${locale}/check`);
    });
  });

  it("방어 방법 화면은 색인하고 사이트맵에 있다", () => {
    const urls = sitemap().map(({ url }) => url);
    LOCALES.forEach(locale => {
      const page = createDefenseSeoMetadata(locale);
      expect(page.robots).toMatchObject({ index: true, follow: true });
      expect(titleOf(page)).toMatch(/XSS/);
      expect(urls).toContain(`${SITE_URL}/${locale}/defense`);
    });
  });

  it("도착 화면은 noindex이고 대표 주소나 언어 짝을 알리지 않는다", () => {
    LOCALES.forEach(locale => {
      const page = createRedirectedSeoMetadata(locale);
      expect(page.robots).toMatchObject({ index: false, follow: false });
      expect(page.alternates).toBeUndefined();
    });
  });

  it("사이트맵에 테스트용 화면이 없고 같은 주소가 겹치지 않는다", () => {
    const urls = sitemap().map(({ url }) => url);
    expect(urls).toContain(`${SITE_URL}/ko`);
    expect(urls.filter(url => /\/(embed|redirected)/.test(url))).toEqual([]);
    expect(new Set(urls).size).toBe(urls.length);
  });
});
