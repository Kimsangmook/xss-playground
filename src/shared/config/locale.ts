export type Locale = "ko" | "en" | "ja" | "zh";

export const LOCALES: Locale[] = ["ko", "en", "ja", "zh"];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABEL: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  ja: "日本語",
  zh: "中文",
};

/** 사용자가 고른 언어를 기억하는 쿠키. 미들웨어가 읽어 주소의 언어를 맞춘다. */
export const LOCALE_COOKIE = "lang";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && LOCALES.includes(value as Locale);

export const pickLocale = (value: unknown): Locale =>
  isLocale(value) ? value : DEFAULT_LOCALE;
