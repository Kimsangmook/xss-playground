import { findScenario, getScenarioI18n } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import { createSeoMetadata, getLocalizedUrl } from "@/shared/seo";

export const createScenarioSeoMetadata = (locale: Locale, slug: string) => {
  const dict = getDictionary(locale);
  const scenario = findScenario(slug);
  const meta = getScenarioI18n(locale, slug) ?? scenario;

  if (!scenario || !meta) return {};

  return createSeoMetadata({
    locale,
    path: `/scenarios/${slug}`,
    title: meta.title,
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
  const meta = scenario ? getScenarioI18n(locale, slug) ?? scenario : null;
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
