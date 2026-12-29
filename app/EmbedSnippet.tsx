"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { findScenario } from "@/lib/scenarios";
import { SITE_URL } from "@/lib/site";
import { getDictionary } from "@/i18n";
import { DEFAULT_LOCALE, type Locale, LOCALES } from "@/i18n/types";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { copyText } from "@/lib/clientClipboard";
import { embedCode } from "./embed/[slug]/embedCode";

interface IEmbedSnippetProps {
  slug: string;
}

const TEXT = {
  ko: {
    description: "아래 iframe 코드로 시뮬레이션을 임베드할 수 있습니다.",
    scripts: "스크립트만 허용",
    locked: "모든 제한 적용",
    lockedNote: "스크립트가 차단되어 시뮬레이션 버튼이 작동하지 않습니다.",
  },
  en: {
    description: "Use this iframe code to embed the simulation.",
    scripts: "Allow scripts only",
    locked: "Apply all restrictions",
    lockedNote:
      "This sandbox blocks scripts and disables the simulation buttons.",
  },
  ja: {
    description: "以下の iframe コードでシミュレーションを埋め込めます。",
    scripts: "スクリプトのみ許可",
    locked: "すべての制限を適用",
    lockedNote:
      "スクリプトがブロックされ、シミュレーションのボタンは動作しません。",
  },
  zh: {
    description: "使用以下 iframe 代码嵌入模拟场景。",
    scripts: "仅允许脚本",
    locked: "应用所有限制",
    lockedNote: "沙盒会阻止脚本，模拟按钮将无法使用。",
  },
} as const;

const SANDBOX_VALUES = ["allow-scripts", ""] as const;

const pickLocale = (raw: unknown): Locale => {
  if (typeof raw === "string" && LOCALES.includes(raw as Locale)) {
    return raw as Locale;
  }
  return DEFAULT_LOCALE;
};

export const EmbedSnippet = ({ slug }: IEmbedSnippetProps) => {
  const params = useParams<{ locale?: string }>();
  const locale = pickLocale(params?.locale);
  const dict = getDictionary(locale);
  const sp = dict.scenarioPage;
  const t = TEXT[locale];

  const [origin, setOrigin] = useState<string>(SITE_URL);
  const [sandbox, setSandbox] =
    useState<(typeof SANDBOX_VALUES)[number]>("allow-scripts");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );
  const scenario = findScenario(slug);
  const title = getScenarioI18n(locale, slug)?.title ?? scenario?.title ?? slug;

  useEffect(() => {
    if (typeof window !== "undefined") setOrigin(window.location.origin);
  }, []);

  const snippet = embedCode(origin, slug, locale, title, { sandbox });

  const handleCopy = async () => {
    const copied = await copyText(snippet);
    setCopyState(copied ? "copied" : "failed");
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  const copyLabel =
    copyState === "copied"
      ? sp.copied
      : copyState === "failed"
      ? sp.copyFailed
      : sp.copySnippet;

  return (
    <div className="card" data-only-standalone>
      <strong>{sp.embedSnippet}</strong>
      <p style={{ color: "var(--text-dim)", margin: "6px 0 0" }}>
        {t.description}
      </p>
      <div className="actions" style={{ marginTop: 10 }}>
        {SANDBOX_VALUES.map(value => (
          <button
            key={value}
            aria-pressed={sandbox === value}
            onClick={() => setSandbox(value)}
            style={
              sandbox === value
                ? { borderColor: "var(--accent)", color: "var(--accent)" }
                : undefined
            }
          >
            {value === "" ? t.locked : t.scripts}
          </button>
        ))}
      </div>
      {sandbox === "" && (
        <div className="callout" style={{ marginBottom: 10 }}>
          {t.lockedNote}
        </div>
      )}
      <pre>{snippet}</pre>
      <div className="actions">
        <button onClick={handleCopy} aria-live="polite">
          {copyLabel}
        </button>
      </div>
    </div>
  );
};
