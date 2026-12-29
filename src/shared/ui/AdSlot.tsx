"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { GOOGLE, type Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import styles from "./AdSlot.module.css";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** 광고 이름표는 구글이 허용한 말만 쓴다. */
const LABEL: Record<Locale, string> = {
  ko: "광고",
  en: "Advertisements",
  ja: "広告",
  zh: "广告",
};

/** 이 시간 안에 광고 스크립트가 답하지 않으면 막힌 것으로 본다. */
const BLOCKED_AFTER_MS = 4000;

interface Props {
  name: keyof typeof GOOGLE.adSlots;
  /** side: 본문 옆 300×250, wide: 본문 사이 가로로 긴 자리 */
  shape: "side" | "wide";
}

/**
 * 광고 한 칸. 계정 ID가 없으면 아무것도 그리지 않는다.
 * 스크립트도 여기서 불러와 광고가 없는 화면에는 들어가지 않는다.
 */
export const AdSlot = ({ name, shape }: Props) => {
  const label = LABEL[useLocale()];
  const slot = useRef<HTMLModElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [blocked, setBlocked] = useState(false);

  // 다른 사이트의 iframe 안에서는 광고를 띄우지 않는다.
  useEffect(() => {
    setEnabled(Boolean(GOOGLE.adsense) && window.self === window.top);
  }, []);

  useEffect(() => {
    if (!enabled || !slot.current?.offsetWidth) return;
    if (slot.current.dataset.adsbygoogleStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // 광고를 못 불러와도 화면은 그대로 쓴다.
    }
  }, [enabled]);

  // 광고 차단기를 쓰면 빈자리를 남기지 않고 접는다.
  useEffect(() => {
    if (!enabled) return;
    const timer = setTimeout(() => {
      const answered = slot.current?.dataset.adsbygoogleStatus;
      if (!answered || !slot.current?.offsetWidth) setBlocked(true);
    }, BLOCKED_AFTER_MS);
    return () => clearTimeout(timer);
  }, [enabled]);

  if (!GOOGLE.adsense || blocked) return null;

  return (
    <div className={`${styles.root} ${styles[shape]}`} data-ad={name}>
      {enabled && (
        <>
          <Script
            id="adsense"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${GOOGLE.adsense}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
          <span className={styles.label}>{label}</span>
          <ins
            ref={slot}
            className={`adsbygoogle ${styles.slot}`}
            data-ad-client={GOOGLE.adsense}
            data-ad-slot={GOOGLE.adSlots[name]}
          />
        </>
      )}
    </div>
  );
};
