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
    ko: "GitHub Issues 를 포럼처럼 사용해 XSS 대응 경험, DOMPurify 정책, iframe embed allowlist, 프로필 렌더링 이슈를 논의합니다.",
    en: "Use GitHub Issues as a forum for XSS defense stories, DOMPurify policy, iframe embed allowlists, and profile-rendering risks.",
    ja: "GitHub Issues をフォーラムとして使い、XSS 防御経験、DOMPurify policy、iframe embed allowlist、profile rendering risk を議論します。",
    zh: "使用 GitHub Issues 作为论坛，讨论 XSS 防护经验、DOMPurify 策略、iframe embed allowlist 与资料渲染风险。",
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
