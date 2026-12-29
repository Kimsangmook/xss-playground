"use client";

import { useParams } from "next/navigation";
import { type Locale, pickLocale } from "@/shared/config";

/** 주소의 locale 조각을 읽는다. 잘못된 값이면 기본 언어를 쓴다. */
export const useLocale = (): Locale =>
  pickLocale(useParams<{ locale?: string }>()?.locale);
