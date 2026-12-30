/**
 * 사이트 전역 설정. 환경변수로 채워지는 값들과 빌드타임 고정값을 한 곳에서.
 */

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

export const SITE_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://xss-playground.com"
);

export const SITE_AUTHOR = {
  name: process.env.NEXT_PUBLIC_AUTHOR_NAME ?? "Sangmook Kim",
  role: "Frontend Engineer",
  email: process.env.NEXT_PUBLIC_AUTHOR_EMAIL ?? "",
  github: process.env.NEXT_PUBLIC_AUTHOR_GITHUB ?? "Kimsangmook",
  profileImage: "/profile.jpg",
};

export const SOCIAL = {
  githubRepo: `https://github.com/${SITE_AUTHOR.github}/xss-playground`,
};

export const GOOGLE = {
  /** GA4 Measurement ID, 예: G-XXXXXXXXXX */
  ga: process.env.NEXT_PUBLIC_GA_ID ?? "",
  /** AdSense publisher ID. 운영 배포에서만 next.config.js가 채운다. */
  adsense: process.env.NEXT_PUBLIC_ADSENSE_ID ?? "",
  /** AdSense 광고 단위 번호 */
  adSlots: { homeMid: "4048143219", scenarioSide: "9300469897" },
  /** Search Console verification meta content */
  searchConsole: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
};

/** Baidu Ziyuan(站长资源平台) verification meta content. 중국 검색 인덱싱 신청 시 발급. */
export const BAIDU = {
  verification: process.env.NEXT_PUBLIC_BAIDU_VERIFICATION ?? "",
};

/** Naver / Yandex / Bing 등 추가 검색엔진 verification 슬롯 */
export const SEARCH_ENGINES = {
  // 소유 확인 값은 HTML에 그대로 공개되는 값이다. public/naver*.html과 함께 지우지 않는다.
  naver:
    process.env.NEXT_PUBLIC_NAVER_VERIFICATION ??
    "e6b27a9e22510109c7685fba10523f498bd13505",
  yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? "",
  bing: process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "",
};
