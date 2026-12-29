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
    ja: "XSS 防御フォーラム",
    zh: "XSS 防护论坛",
  };
  const descriptionByLocale: Record<Locale, string> = {
    ko: "XSS를 막은 경험, DOMPurify 정책, iframe 허용 목록, 프로필 출력 문제를 GitHub Issues로 함께 논의합니다.",
    en: "Use GitHub Issues as a forum for XSS defense stories, DOMPurify policy, iframe embed allowlists, and profile-rendering risks.",
    ja: "XSS を防いだ経験、DOMPurify のポリシー、iframe の許可リスト、プロフィール表示の問題を GitHub Issues で議論します。",
    zh: "通过 GitHub Issues 讨论 XSS 防护经验、DOMPurify 策略、iframe 允许列表和个人资料显示问题。",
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
    "@type": "DiscussionForumPosting",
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
