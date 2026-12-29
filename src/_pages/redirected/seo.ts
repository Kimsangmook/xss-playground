import type { Locale } from "@/shared/config";
import { createSeoMetadata } from "@/shared/seo";

export const createRedirectedSeoMetadata = (locale: Locale) => {
  const titleByLocale: Record<Locale, string> = {
    ko: "리다이렉트 테스트 도착 페이지",
    en: "Redirect Test Target",
    ja: "Redirect Test Target",
    zh: "Redirect Test Target",
  };
  const descriptionByLocale: Record<Locale, string> = {
    ko: "XSS Playground 의 top.location, delayed attack, chained attack 테스트가 외부 example.com 대신 도착하는 내부 페이지입니다.",
    en: "The internal target page used by XSS Playground top.location, delayed attack, and chained attack tests instead of external example.com.",
    ja: "XSS Playground の top.location、delayed attack、chained attack が外部 example.com の代わりに到達する内部ページです。",
    zh: "XSS Playground 的 top.location、delayed attack、chained attack 测试会到达此内部页面，而非外部 example.com。",
  };

  return createSeoMetadata({
    locale,
    path: "/redirected",
    title: titleByLocale[locale],
    description: descriptionByLocale[locale],
    robots: "noindex, nofollow",
  });
};
