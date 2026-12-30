import { type Locale, SITE_AUTHOR } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  createSeoMetadata,
  getImageUrl,
  getLocalizedUrl,
  getSiteTitle,
} from "@/shared/seo";

export const createHomeSeoMetadata = (locale: Locale) => {
  const dict = getDictionary(locale);
  return createSeoMetadata({
    locale,
    absoluteTitle: getSiteTitle(locale),
    description: dict.site.description,
  });
};

export const createHomeJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: dict.site.name,
    url: getLocalizedUrl(locale),
    description: dict.site.description,
    inLanguage: locale,
    image: getImageUrl(),
    author: {
      "@type": "Person",
      name: SITE_AUTHOR.name,
      jobTitle: SITE_AUTHOR.role,
      url: `https://github.com/${SITE_AUTHOR.github}`,
    },
  };
};
