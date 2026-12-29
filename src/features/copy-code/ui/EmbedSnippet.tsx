"use client";

import { useState } from "react";
import { embedCode, getScenarioI18n } from "@/entities/scenario";
import { getDictionary, useLocale } from "@/shared/i18n";
import { useSiteOrigin } from "@/shared/lib";
import { Button, Callout, Card, CodeBlock, CopyButton } from "@/shared/ui";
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

const SANDBOX_VALUES = ["allow-scripts", ""] as const;

export const EmbedSnippet = ({ slug }: IEmbedSnippetProps) => {
  const locale = useLocale();
  const dict = getDictionary(locale);
  const sp = dict.scenarioPage;
  const t = TEXT[locale];

  const origin = useSiteOrigin();
  const [sandbox, setSandbox] =
    useState<(typeof SANDBOX_VALUES)[number]>("allow-scripts");
  const title = getScenarioI18n(locale, slug)?.title ?? slug;

  const snippet = embedCode(origin, slug, locale, title, { sandbox });

  return (
    <Card title={sp.embedSnippet} data-only-standalone>
      <p>{t.description}</p>
      <div className={styles.modes} role="group" aria-label={t.modes}>
        {SANDBOX_VALUES.map(value => (
          <Button
            key={value}
            aria-pressed={sandbox === value}
            onClick={() => setSandbox(value)}
          >
            {value === "" ? t.locked : t.scripts}
          </Button>
        ))}
      </div>
      {sandbox === "" && <Callout>{t.lockedNote}</Callout>}
      <CodeBlock>{snippet}</CodeBlock>
      <div className={styles.actions}>
        <CopyButton value={snippet} label={sp.copySnippet} />
      </div>
    </Card>
  );
};
