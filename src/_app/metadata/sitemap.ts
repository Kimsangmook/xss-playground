import type { MetadataRoute } from "next";
import { SCENARIOS } from "@/entities/scenario";
import { DEFAULT_LOCALE, LOCALES, SITE_URL } from "@/shared/config";

const languageAlternates = (path = "") =>
  Object.fromEntries([
    ...LOCALES.map(locale => [locale, `${SITE_URL}/${locale}${path}`]),
    ["x-default", `${SITE_URL}/${DEFAULT_LOCALE}${path}`],
  ]);

export const sitemap = (): MetadataRoute.Sitemap => {
  // lastModified는 넣지 않는다. 배포 시각은 글이 바뀐 때가 아니라 검색엔진이 믿지 않는다.
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    // 홈
    entries.push({
      url: `${SITE_URL}/${locale}`,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languageAlternates() },
    });

    // simulator (XSS Simulation Board)
    entries.push({
      url: `${SITE_URL}/${locale}/simulator`,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: languageAlternates("/simulator"),
      },
    });

    for (const page of [
      { path: "/check", priority: 0.9 },
      { path: "/defense", priority: 0.9 },
      { path: "/learn", priority: 0.8 },
      { path: "/skills", priority: 0.7 },
      { path: "/forum", priority: 0.5 },
      { path: "/privacy", priority: 0.2 },
    ]) {
      entries.push({
        url: `${SITE_URL}/${locale}${page.path}`,
        changeFrequency: "monthly",
        priority: page.priority,
        alternates: {
          languages: languageAlternates(page.path),
        },
      });
    }

    // 시나리오 페이지들
    for (const s of SCENARIOS) {
      entries.push({
        url: `${SITE_URL}/${locale}/scenarios/${s.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: languageAlternates(`/scenarios/${s.slug}`),
        },
      });
    }
  }

  return entries;
};
