import type { Locale } from "@/shared/config";
import { createSeoMetadata } from "@/shared/seo";
import { I18N } from "./i18n";

export const createRedirectedSeoMetadata = (locale: Locale) =>
  createSeoMetadata({
    locale,
    path: "/redirected",
    title: I18N[locale].seoTitle,
    description: I18N[locale].seoDescription,
    robots: "noindex, nofollow",
  });
