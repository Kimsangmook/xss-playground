"use client";

import type { IPayloadExample } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import { copyHandlers, trackEvent } from "@/shared/lib";
import { CodeBlock, Disclosure } from "@/shared/ui";
import styles from "./Scenario.module.css";

const TEXT: Record<
  Locale,
  { title: string; hint: string; intro: string; copy: string }
> = {
  ko: {
    title: "필터를 더 시험하는 변형",
    hint: "알림창이나 표시로 실행 여부만 확인하는 코드",
    intro:
      "이동하지 않고 알림창이나 화면 표시로 실행 여부만 알려 줍니다. 필터가 어떤 모양을 놓치는지 비교할 때 쓰세요.",
    copy: "복사",
  },
  en: {
    title: "Variants for testing filters",
    hint: "Codes that only show whether they ran",
    intro:
      "These do not navigate. They only show whether they ran, with an alert or a marker. Use them to compare which forms your filter misses.",
    copy: "Copy",
  },
  ja: {
    title: "フィルターを試すバリエーション",
    hint: "実行されたかどうかだけを示すコード",
    intro:
      "移動はせず、アラートや目印で実行されたかどうかだけを示します。フィルターがどの形を見逃すかを比べるときに使います。",
    copy: "コピー",
  },
  zh: {
    title: "用于测试过滤器的变体",
    hint: "只显示是否运行的代码",
    intro:
      "这些代码不会跳转，只用弹窗或标记显示是否运行。可用来比较过滤器漏掉了哪些形式。",
    copy: "复制",
  },
};

/** 필터를 더 시험하는 변형 코드. 가끔만 쓰므로 접어 둔다. */
interface Props {
  slug: string;
  payloads: IPayloadExample[];
}

export const PayloadVariants = ({ slug, payloads }: Props) => {
  const t = TEXT[useLocale()];

  return (
    <Disclosure
      id="variants"
      title={t.title}
      hint={t.hint}
      data-only-standalone
    >
      <p>{t.intro}</p>
      <ul className={styles.variants}>
        {payloads.map(payload => (
          <li key={payload.value}>
            <CodeBlock
              editor
              label={payload.label}
              copyLabel={t.copy}
              {...copyHandlers(method =>
                trackEvent("variant_copy", { scenario: slug, method })
              )}
            >
              {payload.value}
            </CodeBlock>
            {payload.note && <p>{payload.note}</p>}
          </li>
        ))}
      </ul>
    </Disclosure>
  );
};
