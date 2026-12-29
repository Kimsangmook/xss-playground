import type { Locale } from "@/i18n/types";

const escapeAttribute = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&#39;");

export const embedCode = (
  origin: string,
  slug: string,
  locale: Locale,
  title: string,
  {
    sandbox = "allow-scripts",
    delay,
  }: {
    sandbox?: "allow-scripts" | "";
    delay?: number;
  } = {}
) => {
  const url = new URL(`/embed/${encodeURIComponent(slug)}`, origin);
  url.searchParams.set("lang", locale);
  if (delay !== undefined) url.searchParams.set("delay", String(delay));
  return `<iframe src="${escapeAttribute(url.href)}" title="${escapeAttribute(
    `XSS Playground - ${title}`
  )}" sandbox="${sandbox}" width="600" height="420" loading="lazy" referrerpolicy="no-referrer"></iframe>`;
};
