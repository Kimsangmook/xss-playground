import type { Locale } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  createSeoMetadata,
  getAbsoluteMetadataTitle,
  getLocalizedUrl,
} from "@/shared/seo";
import { I18N } from "./i18n";

export const createDefenseSeoMetadata = (locale: Locale) =>
  createSeoMetadata({
    locale,
    path: "/defense",
    title: I18N[locale].seoTitle,
    description: I18N[locale].seoDescription,
    keywords: [
      ...getDictionary(locale).site.keywords,
      "XSS prevention",
      "DOMPurify",
      "dangerouslySetInnerHTML",
      "Content Security Policy",
    ],
  });

export const createDefenseJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  const metadata = createDefenseSeoMetadata(locale);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    name: getAbsoluteMetadataTitle(metadata, I18N[locale].title),
    url: getLocalizedUrl(locale, "/defense"),
    description: metadata.description,
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
  };
};
