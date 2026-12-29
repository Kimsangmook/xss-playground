export type Locale = "ko" | "en" | "ja" | "zh";

export const LOCALES: Locale[] = ["ko", "en", "ja", "zh"];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABEL: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  ja: "日本語",
  zh: "中文",
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && LOCALES.includes(value as Locale);

export const pickLocale = (value: unknown): Locale =>
  isLocale(value) ? value : DEFAULT_LOCALE;
