import type { Locale } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  createSeoMetadata,
  getAbsoluteMetadataTitle,
  getLocalizedUrl,
} from "@/shared/seo";

export const createLearnSeoMetadata = (locale: Locale) => {
  const dict = getDictionary(locale);
  const titleByLocale: Record<Locale, string> = {
    ko: "XSS 학습 노트와 방어 체크리스트",
    en: "XSS Learning Notes and Defense Checklist",
    ja: "XSS 学習ノートと防御チェックリスト",
    zh: "XSS 学习笔记与防护清单",
  };
  const descriptionByLocale: Record<Locale, string> = {
    ko: "PayloadsAllTheThings, OWASP, MDN 자료를 바탕으로 XSS 공격 표면과 방어 정책을 실무 체크리스트로 정리한 학습 페이지입니다.",
    en: "A practical XSS learning page that summarizes attack surfaces and defense policies from PayloadsAllTheThings, OWASP, and MDN.",
    ja: "PayloadsAllTheThings、OWASP、MDN を参考に XSS の攻撃面と防御ポリシーを実務チェックリストとして整理した学習ページです。",
    zh: "基于 PayloadsAllTheThings、OWASP 与 MDN 整理 XSS 攻击面和防护策略的实践学习页。",
  };

  return createSeoMetadata({
    locale,
    path: "/learn",
    title: titleByLocale[locale],
    description: descriptionByLocale[locale],
    keywords: [
      ...dict.site.keywords,
      "XSS checklist",
      "PayloadsAllTheThings",
      "OWASP XSS Prevention",
      "DOM XSS prevention",
    ],
  });
};

export const createLearnJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  const metadata = createLearnSeoMetadata(locale);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    name: getAbsoluteMetadataTitle(metadata, "XSS Learning Notes"),
    url: getLocalizedUrl(locale, "/learn"),
    description: metadata.description,
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
  };
};
