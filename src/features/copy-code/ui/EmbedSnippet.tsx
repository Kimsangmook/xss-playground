"use client";

import { useState } from "react";
import { embedCode, getScenarioI18n } from "@/entities/scenario";
import { getDictionary, useLocale } from "@/shared/i18n";
import { copyHandlers, trackEvent, useSiteOrigin } from "@/shared/lib";
import { Callout, CodeBlock, SegmentedControl } from "@/shared/ui";
import styles from "./CopyCode.module.css";

interface IEmbedSnippetProps {
  slug: string;
}

const TEXT = {
  ko: {
    modes: "sandbox 설정",
    description: "아래 iframe 코드로 시뮬레이션을 임베드할 수 있습니다.",
    scripts: "스크립트만 허용",
    locked: "모든 제한 적용",
    lockedNote: "스크립트가 차단되어 시뮬레이션 버튼이 작동하지 않습니다.",
  },
  en: {
    modes: "Sandbox setting",
    description: "Use this iframe code to embed the simulation.",
    scripts: "Allow scripts only",
    locked: "Apply all restrictions",
    lockedNote:
      "This sandbox blocks scripts and disables the simulation buttons.",
  },
  ja: {
    modes: "sandbox の設定",
    description: "以下の iframe コードでシミュレーションを埋め込めます。",
    scripts: "スクリプトのみ許可",
    locked: "すべての制限を適用",
    lockedNote:
      "スクリプトがブロックされ、シミュレーションのボタンは動作しません。",
  },
  zh: {
    modes: "sandbox 设置",
    description: "使用以下 iframe 代码嵌入模拟场景。",
    scripts: "仅允许脚本",
    locked: "应用所有限制",
    lockedNote: "沙盒会阻止脚本，模拟按钮将无法使用。",
  },
} as const;

export const EmbedSnippet = ({ slug }: IEmbedSnippetProps) => {
  const locale = useLocale();
  const dict = getDictionary(locale);
  const sp = dict.scenarioPage;
  const t = TEXT[locale];

  const origin = useSiteOrigin();
  const [sandbox, setSandbox] = useState<"allow-scripts" | "">("allow-scripts");
  const title = getScenarioI18n(locale, slug)?.title ?? slug;

  const snippet = embedCode(origin, slug, locale, title, { sandbox });

  return (
    <>
      <p>{t.description}</p>
      <div className={styles.modes}>
        <SegmentedControl
          label={t.modes}
          value={sandbox === "" ? "locked" : "scripts"}
          onChange={next =>
            setSandbox(next === "locked" ? "" : "allow-scripts")
          }
          options={[
            { value: "scripts", label: t.scripts },
            { value: "locked", label: t.locked },
          ]}
        />
      </div>
      {sandbox === "" && <Callout>{t.lockedNote}</Callout>}
      <CodeBlock
        editor
        label="HTML"
        copyLabel={sp.copySnippet}
        {...copyHandlers(method =>
          trackEvent("embed_code_copy", { scenario: slug, method })
        )}
      >
        {snippet}
      </CodeBlock>
    </>
  );
};
