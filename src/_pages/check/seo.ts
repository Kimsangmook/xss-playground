import type { Locale } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  createSeoMetadata,
  getAbsoluteMetadataTitle,
  getLocalizedUrl,
} from "@/shared/seo";
import { I18N } from "./i18n";

export const createCheckSeoMetadata = (locale: Locale) =>
  createSeoMetadata({
    locale,
    path: "/check",
    title: I18N[locale].seoTitle,
    description: I18N[locale].seoDescription,
  });

export const createCheckJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  const metadata = createCheckSeoMetadata(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: getAbsoluteMetadataTitle(metadata, dict.site.name),
    url: getLocalizedUrl(locale, "/check"),
    description: metadata.description,
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
  };
};
