import type { MetadataRoute } from "next";
import { SCENARIOS } from "@/entities/scenario";
import { DEFAULT_LOCALE, LOCALES, SITE_URL } from "@/shared/config";

const languageAlternates = (path = "") =>
  Object.fromEntries([
    ...LOCALES.map(locale => [locale, `${SITE_URL}/${locale}${path}`]),
    ["x-default", `${SITE_URL}/${DEFAULT_LOCALE}${path}`],
  ]);

export const sitemap = (): MetadataRoute.Sitemap => {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    // 홈
    entries.push({
      url: `${SITE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languageAlternates() },
    });

    // simulator (XSS Simulation Board)
    entries.push({
      url: `${SITE_URL}/${locale}/simulator`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: languageAlternates("/simulator"),
      },
    });

    for (const page of [
      { path: "/learn", priority: 0.8 },
      { path: "/skills", priority: 0.7 },
      { path: "/forum", priority: 0.5 },
      { path: "/privacy", priority: 0.2 },
    ]) {
      entries.push({
        url: `${SITE_URL}/${locale}${page.path}`,
        lastModified: now,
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
        lastModified: now,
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
