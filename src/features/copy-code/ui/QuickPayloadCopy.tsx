"use client";

import { useState } from "react";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import { copyText } from "@/shared/lib";

interface IQuickPayloadCopyProps {
  payload: string;
  title: string;
}

const TEXT: Record<Locale, { copy: string; copied: string; failed: string }> = {
  ko: { copy: "페이로드 복사", copied: "복사됨!", failed: "복사 실패" },
  en: { copy: "Copy payload", copied: "Copied!", failed: "Copy failed" },
  ja: {
    copy: "Payload をコピー",
    copied: "コピー済み!",
    failed: "コピー失敗",
  },
  zh: { copy: "复制 Payload", copied: "已复制!", failed: "复制失败" },
};

export const QuickPayloadCopy = ({
  payload,
  title,
}: IQuickPayloadCopyProps) => {
  const locale = useLocale();
  const t = TEXT[locale];

  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  const copy = async () => {
    const copied = await copyText(payload);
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
      <pre aria-label={`${title} payload snippet`}>{payload}</pre>
      <button onClick={copy} aria-live="polite">
        {buttonLabel}
      </button>
    </div>
  );
};
