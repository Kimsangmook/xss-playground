import { findScenario, getScenarioI18n } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import { createSeoMetadata, getLocalizedUrl } from "@/shared/seo";

/** 시나리오 이름만으로는 무엇을 하는 화면인지 검색 결과에서 알기 어려워 덧붙인다. */
const TITLE_SUFFIX: Record<Locale, string> = {
  ko: "XSS 테스트 코드",
  en: "XSS Test Code",
  ja: "XSS テストコード",
  zh: "XSS 测试代码",
};

export const createScenarioSeoMetadata = (locale: Locale, slug: string) => {
  const dict = getDictionary(locale);
  const scenario = findScenario(slug);
  const meta = getScenarioI18n(locale, slug);

  if (!scenario || !meta) return { robots: { index: false, follow: false } };

  return createSeoMetadata({
    locale,
    path: `/scenarios/${slug}`,
    title: `${meta.title} - ${TITLE_SUFFIX[locale]}`,
    description: meta.summary,
    keywords: [
      ...dict.site.keywords,
      meta.title,
      scenario.category,
      "XSS scenario",
      "security test",
    ],
  });
};

export const createScenarioJsonLd = (locale: Locale, slug: string) => {
  const dict = getDictionary(locale);
  const scenario = findScenario(slug);
  const meta = getScenarioI18n(locale, slug);
  const url = getLocalizedUrl(locale, `/scenarios/${slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: meta?.title ?? "XSS Playground scenario",
    url,
    description: meta?.summary ?? dict.site.description,
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
    about: scenario
      ? {
          "@type": "Thing",
          name: scenario.category,
        }
      : undefined,
  };
};
