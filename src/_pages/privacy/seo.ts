import type { Locale } from "@/shared/config";
import { createSeoMetadata } from "@/shared/seo";
import { I18N } from "./i18n";

export const createPrivacySeoMetadata = (locale: Locale) =>
  createSeoMetadata({
    locale,
    path: "/privacy",
    title: I18N[locale].title,
    description: I18N[locale].summary,
  });
