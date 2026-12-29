"use client";

import { getScenarioI18n } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { EmbedContextProvider } from "../model/EmbedContext";
import { SCENARIO_EMBEDS } from "./scenarioEmbeds";

/** iframe이 아니라 HTML/DOM 출력 위치를 다루는 시나리오의 안내 */
const NO_EMBED = {
  ko: {
    body: "이 시나리오는 iframe이 아니라 입력을 출력하는 자리에서 확인합니다.",
    link: "테스트 코드 보기",
  },
  en: {
    body: "Test this scenario where your page outputs user input, not in an iframe.",
    link: "See the test code",
  },
  ja: {
    body: "このシナリオは iframe ではなく、入力を出力する場所で確認します。",
    link: "テストコードを見る",
  },
  zh: {
    body: "此场景应在页面输出用户输入的位置测试，而不是在 iframe 中。",
    link: "查看测试代码",
  },
} as const;

interface Props {
  slug: string;
  locale: Locale;
}

export const EmbedScenarioRouter = ({ slug, locale }: Props) => {
  const Embed = SCENARIO_EMBEDS[slug];

  if (!Embed) {
    return (
      <div className="embed-page">
        <strong>{getScenarioI18n(locale, slug)?.title}</strong>
        <p>{NO_EMBED[locale].body}</p>
        <a
          href={`/${locale}/scenarios/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {NO_EMBED[locale].link}
        </a>
      </div>
    );
  }

  return (
    <EmbedContextProvider slug={slug} locale={locale}>
      <Embed />
    </EmbedContextProvider>
  );
};
