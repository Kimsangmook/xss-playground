import { type Locale, SITE_AUTHOR } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import { createSeoMetadata, getLocalizedUrl } from "@/shared/seo";

const SIMULATOR_TITLE: Record<Locale, string> = {
  ko: "XSS 시뮬레이터 — 공격 코드를 격리된 화면에서 실행하고 방어 비교",
  en: "XSS Simulator — Run Attack Code in a Sandbox and Compare Defenses",
  ja: "XSS シミュレーター — 攻撃コードを隔離環境で実行して対策を比較",
  zh: "XSS 模拟器 — 在隔离环境中运行攻击代码并比较防御",
};

const SIMULATOR_DESCRIPTION: Record<Locale, string> = {
  ko: "script 태그, onerror, 속성 탈출, javascript: 링크, innerHTML, postMessage 같은 XSS 코드를 격리된 iframe에서 실제로 실행해 보세요. 저장형·반사형·DOM 경로와 출력 위치, 이스케이프·CSP를 바꿔 가며 결과를 비교합니다. 쿠키와 토큰은 더미 값이고 외부 요청은 차단합니다.",
  en: "Run real XSS code such as script tags, onerror, attribute breakouts, javascript: links, innerHTML, and postMessage inside an isolated iframe. Switch between stored, reflected, and DOM paths, output contexts, escaping, and CSP to compare results. Cookies and tokens are fake, and outbound requests are blocked.",
  ja: "script タグ、onerror、属性からの脱出、javascript: リンク、innerHTML、postMessage などの XSS コードを、隔離された iframe で実際に実行できます。蓄積型・反射型・DOM の経路、出力箇所、エスケープ、CSP を切り替えて結果を比較します。Cookie とトークンはダミーで、外部へのリクエストはブロックします。",
  zh: "在隔离的 iframe 中真实运行 script 标签、onerror、属性逃逸、javascript: 链接、innerHTML、postMessage 等 XSS 代码。切换存储型、反射型和 DOM 路径、输出位置、转义与 CSP，比较运行结果。Cookie 和 token 都是假数据，外部请求会被拦截。",
};

export const createSimulatorSeoMetadata = (locale: Locale) => {
  const dict = getDictionary(locale);
  return createSeoMetadata({
    locale,
    path: "/simulator",
    title: SIMULATOR_TITLE[locale],
    description: SIMULATOR_DESCRIPTION[locale],
    keywords: [
      ...dict.site.keywords,
      "XSS simulator",
      "stored XSS demo",
      "reflected XSS demo",
      "DOM XSS demo",
      "XSS data flow",
      "XSS payload sandbox",
      "interactive security playground",
    ],
  });
};

export const createSimulatorJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    // SoftwareApplication 으로 격상 — 인터랙티브 시뮬레이터의 본질에 가장 가까운 schema
    "@type": ["SoftwareApplication", "WebApplication"],
    name: SIMULATOR_TITLE[locale],
    url: getLocalizedUrl(locale, "/simulator"),
    description: SIMULATOR_DESCRIPTION[locale],
    inLanguage: locale,
    applicationCategory: "SecurityApplication",
    applicationSubCategory: "EducationalApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: SITE_AUTHOR.name,
      url: `https://github.com/${SITE_AUTHOR.github}`,
    },
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
  };
};
