import { type Locale, SITE_AUTHOR } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import { createSeoMetadata, getLocalizedUrl } from "@/shared/seo";

const SIMULATOR_TITLE: Record<Locale, string> = {
  ko: "XSS 시뮬레이터 — 저장형·반사형·DOM 기반 데이터 흐름",
  en: "XSS Simulator — Stored, Reflected, and DOM-Based Flows",
  ja: "XSS シミュレーター — 蓄積型・反射型・DOM ベースのデータフロー",
  zh: "XSS 模拟器 — 存储型、反射型与 DOM 型数据流",
};

const SIMULATOR_DESCRIPTION: Record<Locale, string> = {
  ko: "저장형·반사형·DOM 기반 XSS에서 입력이 렌더링까지 이동하는 경로를 살펴보세요. 소스와 예상 결과를 텍스트로 비교하며, 입력 코드를 실행하거나 외부 요청을 보내지 않습니다.",
  en: "Trace how input reaches rendering in stored, reflected, and DOM-based XSS. Compare source and expected outcomes as text without running input code or sending external requests.",
  ja: "蓄積型・反射型・DOM ベースの XSS で、入力が描画に届くまでの流れをたどります。入力コードの実行や外部へのリクエストを行わず、ソースと予測結果をテキストで比較できます。",
  zh: "追踪存储型、反射型和 DOM 型 XSS 中的输入如何进入渲染过程。以文本比较源代码和预期结果，无需执行输入代码或发送外部请求。",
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
