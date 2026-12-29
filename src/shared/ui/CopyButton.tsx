"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import { copyText } from "@/shared/lib";
import { Button } from "./Button";

const RESET_DELAY = 1800;

const TEXT: Record<Locale, { copied: string; failed: string }> = {
  ko: { copied: "복사했어요", failed: "복사하지 못했어요" },
  en: { copied: "Copied", failed: "Couldn’t copy" },
  ja: { copied: "コピーしました", failed: "コピーできませんでした" },
  zh: { copied: "已复制", failed: "复制失败" },
};

interface Props {
  value: string;
  label: string;
  variant?: "primary" | "secondary" | "quiet";
  size?: "sm" | "md" | "lg";
}

export const CopyButton = ({ value, label, variant, size }: Props) => {
  const t = TEXT[useLocale()];
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    setState((await copyText(value)) ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), RESET_DELAY);
  };

  return (
    <Button variant={variant} size={size} onClick={handleCopy}>
      <span aria-live="polite">{state === "idle" ? label : t[state]}</span>
    </Button>
  );
};
