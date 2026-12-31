import type { Locale } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  createSeoMetadata,
  getAbsoluteMetadataTitle,
  getLocalizedUrl,
} from "@/shared/seo";

export const createForumSeoMetadata = (locale: Locale) => {
  const dict = getDictionary(locale);
  const titleByLocale: Record<Locale, string> = {
    ko: "XSS 방어 포럼",
    en: "XSS Defense Forum",
    ja: "XSS 対策フォーラム",
    zh: "XSS 防御论坛",
  };
  const descriptionByLocale: Record<Locale, string> = {
    ko: "XSS를 막은 경험, DOMPurify 정책, iframe 허용 목록, 프로필 출력 문제를 GitHub Issues로 함께 논의합니다.",
    en: "Discuss real-world XSS defenses, DOMPurify configs, iframe embed allowlists, and profile-rendering risks on GitHub Issues.",
    ja: "XSS 対策の経験、DOMPurify の設定、iframe の許可リスト、プロフィール表示の問題を GitHub Issues で議論します。",
    zh: "通过 GitHub Issues 讨论 XSS 防御经验、DOMPurify 配置、iframe 白名单和个人资料展示问题。",
  };

  return createSeoMetadata({
    locale,
    path: "/forum",
    title: titleByLocale[locale],
    description: descriptionByLocale[locale],
    keywords: [
      ...dict.site.keywords,
      "XSS forum",
      "DOMPurify",
      "iframe allowlist",
      "security discussion",
    ],
  });
};

export const createForumJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  const metadata = createForumSeoMetadata(locale);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: getAbsoluteMetadataTitle(metadata, "XSS Defense Forum"),
    url: getLocalizedUrl(locale, "/forum"),
    description: metadata.description,
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
  };
};
