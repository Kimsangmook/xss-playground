"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import { copyText } from "@/shared/lib";
import { Button } from "./Button";
import styles from "./CopyButton.module.css";
import { Icon } from "./Icon";

const RESET_DELAY = 1800;

/** 단추에는 짧은 말을, 화면 낭독기에는 문장을 준다. */
const TEXT: Record<
  Locale,
  { copied: string; failed: string; copiedStatus: string; failedStatus: string }
> = {
  ko: {
    copied: "복사됨",
    failed: "복사 실패",
    copiedStatus: "복사했어요",
    failedStatus: "복사하지 못했어요",
  },
  en: {
    copied: "Copied",
    failed: "Failed",
    copiedStatus: "Copied",
    failedStatus: "Couldn’t copy",
  },
  ja: {
    copied: "コピー済み",
    failed: "コピー失敗",
    copiedStatus: "コピーしました",
    failedStatus: "コピーできませんでした",
  },
  zh: {
    copied: "已复制",
    failed: "复制失败",
    copiedStatus: "已复制",
    failedStatus: "未能复制",
  },
};

interface Props {
  value: string;
  label: string;
  variant?: "primary" | "secondary" | "quiet";
  size?: "sm" | "md" | "lg";
  /** 좁은 화면에서 글자를 숨기고 아이콘만 남긴다. 이름은 그대로 읽힌다. */
  compact?: boolean;
  /** 복사에 성공했을 때만 부른다. */
  onCopied?: () => void;
}

export const CopyButton = ({
  value,
  label,
  variant,
  size,
  compact,
  onCopied,
}: Props) => {
  const t = TEXT[useLocale()];
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const copied = await copyText(value);
    setState(copied ? "copied" : "failed");
    if (copied) onCopied?.();
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), RESET_DELAY);
  };

  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={compact ? `${styles.copy} ${styles.compact}` : styles.copy}
        data-state={state}
        data-variant={variant}
        onClick={handleCopy}
      >
        <span className={styles.icon}>
          <Icon name="copy" data-for="idle" />
          <Icon name="check" data-for="copied" />
          <Icon name="close" data-for="failed" />
        </span>
        {/* 세 상태의 글자를 한 칸에 겹쳐 가장 긴 폭을 미리 잡는다. */}
        <span className={styles.label}>
          <span data-for="idle">{label}</span>
          <span data-for="copied" aria-hidden="true">
            {t.copied}
          </span>
          <span data-for="failed" aria-hidden="true">
            {t.failed}
          </span>
        </span>
      </Button>
      <span role="status" className="visually-hidden">
        {state !== "idle" && `${label}: ${t[`${state}Status`]}`}
      </span>
    </>
  );
};
