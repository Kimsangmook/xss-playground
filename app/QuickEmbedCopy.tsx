"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_LOCALE, type Locale, LOCALES } from "@/i18n/types";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { copyText } from "@/lib/clientClipboard";

interface IQuickEmbedCopyProps {
  slug: string;
  title: string;
}

const escapeAttribute = (value: string) => value.replace(/"/g, "&quot;");

const pickLocale = (raw: unknown): Locale => {
  if (typeof raw === "string" && LOCALES.includes(raw as Locale)) {
    return raw as Locale;
  }
  return DEFAULT_LOCALE;
};

const TEXT: Record<
  Locale,
  { copy: string; copied: string; failed: string; caution: string }
> = {
  ko: {
    copy: "임베드 복사",
    copied: "복사됨!",
    failed: "복사 실패",
    caution: "sandbox 제한 없음 · 동작 확인용",
  },
  en: {
    copy: "Copy embed",
    copied: "Copied!",
    failed: "Copy failed",
    caution: "no sandbox restrictions · behavior test only",
  },
  ja: {
    copy: "Embed をコピー",
    copied: "コピー済み!",
    failed: "コピー失敗",
    caution: "sandbox 制限なし · 挙動確認用",
  },
  zh: {
    copy: "复制 Embed",
    copied: "已复制!",
    failed: "复制失败",
    caution: "无 sandbox 限制 · 仅用于行为测试",
  },
};

export const QuickEmbedCopy = ({ slug, title }: IQuickEmbedCopyProps) => {
  const params = useParams<{ locale?: string }>();
  const locale = pickLocale(params?.locale);
  const localizedTitle = getScenarioI18n(locale, slug)?.title ?? title;
  const t = TEXT[locale];

  const [origin, setOrigin] = useState(SITE_URL);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const url = `${origin}/embed/${slug}?lang=${locale}`;
  const snippet = `<iframe src="${url}" title="XSS Playground - ${escapeAttribute(
    localizedTitle
  )}" width="600" height="420" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;

  const copy = async () => {
    const copied = await copyText(snippet);
    setCopyState(copied ? "copied" : "failed");
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  const buttonLabel =
    copyState === "copied"
      ? t.copied
      : copyState === "failed"
      ? t.failed
      : t.copy;

  return (
    <div className="quick-copy">
      <span className="quick-copy-caution">{t.caution}</span>
      <pre aria-label={`${localizedTitle} embed snippet`}>{snippet}</pre>
      <button onClick={copy} aria-live="polite">
        {buttonLabel}
      </button>
    </div>
  );
};
