import type { Metadata } from "next";
import {
  BAIDU,
  DEFAULT_LOCALE,
  GOOGLE,
  type Locale,
  LOCALES,
  SEARCH_ENGINES,
  SITE_AUTHOR,
  SITE_URL,
} from "@/shared/config";
import { getDictionary } from "@/shared/i18n";

export type TRobots =
  | "index, follow"
  | "index, nofollow"
  | "noindex, follow"
  | "noindex, nofollow";

const OG_LOCALE: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_US",
  ja: "ja_JP",
  zh: "zh_CN",
};

/** 링크를 공유할 때 보이는 1200x630 그림 */
const SITE_IMAGE = { path: "/og.png", width: 1200, height: 630 };

const getSiteUrl = (path = "") => `${SITE_URL}${path}`;

export const getLocalizedUrl = (locale: Locale, path = "") =>
  `${SITE_URL}/${locale}${path}`;

export const getImageUrl = () => getSiteUrl(SITE_IMAGE.path);

const getOgImage = (alt: string) => ({
  url: getImageUrl(),
  width: SITE_IMAGE.width,
  height: SITE_IMAGE.height,
  alt,
});

/** 홈의 검색 제목. 찾는 말("XSS 테스트 사이트")을 앞에, 이름을 뒤에 둔다. */
export const getSiteTitle = (locale: Locale) => {
  const { site } = getDictionary(locale);
  return `${site.title} | ${site.name}`;
};

export const getRobots = (robots: TRobots): Metadata["robots"] => ({
  index: robots.includes("index") && !robots.includes("noindex"),
  follow: robots.includes("follow") && !robots.includes("nofollow"),
  googleBot: {
    index: robots.includes("index") && !robots.includes("noindex"),
    follow: robots.includes("follow") && !robots.includes("nofollow"),
  },
});

export const getAbsoluteMetadataTitle = (
  metadata: Metadata,
  fallback: string
) => {
  const title = metadata.title;
  if (typeof title === "string") return title;
  if (
    title &&
    typeof title === "object" &&
    "absolute" in title &&
    typeof title.absolute === "string"
  ) {
    return title.absolute;
  }
  return fallback;
};

const getTitle = ({
  locale,
  title,
  absoluteTitle,
}: {
  locale: Locale;
  title?: string;
  absoluteTitle?: string;
}) => {
  const dict = getDictionary(locale);
  if (absoluteTitle) return absoluteTitle;
  if (!title || title === dict.site.name) {
    return getSiteTitle(locale);
  }
  return `${title} | ${dict.site.name}`;
};

/**
 * 기본 hreflang(`ko`, `en`, `ja`, `zh`) 외에 지역 변형을 추가해 검색엔진 시그널을 강화.
 *
 * - `zh-CN`  : Baidu 가 `zh` 보다 `zh-CN` 을 정확히 매칭
 * - `en-IN`  : 인도 Google 인덱싱이 region-specific hreflang 에 가중치
 * - `en-US`, `en-GB` : 기존 영어 변형 보강 (옵셔널이지만 충돌 없음)
 *
 * 모두 같은 URL 을 가리키게 두므로 콘텐츠 중복 없이 지역 시그널만 추가.
 */
const REGIONAL_ALIASES: Record<Locale, string[]> = {
  ko: ["ko-KR"],
  en: ["en-US", "en-GB", "en-IN"],
  ja: ["ja-JP"],
  zh: ["zh-CN", "zh-Hans"],
};

export const buildLanguageAlternates = (path = "") => {
  const entries: Array<[string, string]> = [];
  for (const locale of LOCALES) {
    const url = getLocalizedUrl(locale, path);
    entries.push([locale, url]);
    for (const alias of REGIONAL_ALIASES[locale]) {
      entries.push([alias, url]);
    }
  }
  entries.push(["x-default", getLocalizedUrl(DEFAULT_LOCALE, path)]);
  return Object.fromEntries(entries);
};

interface ISeoMetadataProps {
  locale: Locale;
  path?: string;
  title?: string;
  absoluteTitle?: string;
  description?: string;
  keywords?: string[];
  robots?: TRobots;
}

export const createSeoMetadata = ({
  locale,
  path = "",
  title,
  absoluteTitle,
  description,
  keywords,
  robots = "index, follow",
}: ISeoMetadataProps): Metadata => {
  const dict = getDictionary(locale);
  const resolvedTitle = getTitle({ locale, title, absoluteTitle });
  const resolvedDescription = description ?? dict.site.description;
  const url = getLocalizedUrl(locale, path);

  return {
    title: { absolute: resolvedTitle },
    description: resolvedDescription,
    keywords: keywords ?? dict.site.keywords,
    // 색인하지 않는 화면에 대표 주소와 언어 짝을 알리면 noindex와 신호가 엇갈린다.
    alternates: robots.startsWith("noindex")
      ? undefined
      : { canonical: url, languages: buildLanguageAlternates(path) },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: dict.site.name,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter(l => l !== locale).map(l => OG_LOCALE[l]),
      type: "website",
      images: [getOgImage(resolvedTitle)],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [getImageUrl()],
    },
    robots: getRobots(robots),
  };
};

/**
 * locale 무관하게 모든 페이지에서 공유되는 검색엔진 verification 메타.
 * 환경변수로 값이 들어왔을 때만 출력 (빈 값은 next 가 자동 omit).
 */
const buildVerification = (): Metadata["verification"] => {
  const other: Record<string, string | string[]> = {};
  if (BAIDU.verification) other["baidu-site-verification"] = BAIDU.verification;
  if (SEARCH_ENGINES.naver)
    other["naver-site-verification"] = SEARCH_ENGINES.naver;
  if (SEARCH_ENGINES.bing) other["msvalidate.01"] = SEARCH_ENGINES.bing;
  return {
    google: GOOGLE.searchConsole || undefined,
    yandex: SEARCH_ENGINES.yandex || undefined,
    other: Object.keys(other).length > 0 ? other : undefined,
  };
};

export const createLocaleBaseMetadata = (locale: Locale): Metadata => {
  const dict = getDictionary(locale);

  return {
    title: {
      default: getSiteTitle(locale),
      template: `%s | ${dict.site.name}`,
    },
    description: dict.site.description,
    keywords: dict.site.keywords,
    applicationName: dict.site.name,
    authors: [{ name: SITE_AUTHOR.name }],
    creator: SITE_AUTHOR.name,
    publisher: SITE_AUTHOR.name,
    category: "technology",
    openGraph: {
      siteName: dict.site.name,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter(l => l !== locale).map(l => OG_LOCALE[l]),
      type: "website",
      images: [getOgImage(getSiteTitle(locale))],
    },
    twitter: {
      card: "summary_large_image",
      images: [getImageUrl()],
    },
    robots: getRobots("index, follow"),
    verification: buildVerification(),
  };
};
