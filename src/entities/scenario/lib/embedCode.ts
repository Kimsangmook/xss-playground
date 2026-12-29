import type { Locale } from "@/shared/config";
import { escapeHtml } from "@/shared/lib";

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
  return `<iframe src="${escapeHtml(url.href)}" title="${escapeHtml(
    `XSS Playground - ${title}`
  )}" sandbox="${sandbox}" width="600" height="420" loading="lazy" referrerpolicy="no-referrer"></iframe>`;
};
