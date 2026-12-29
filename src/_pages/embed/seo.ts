import type { Metadata } from "next";
import { getScenarioI18n } from "@/entities/scenario";
import { DEFAULT_LOCALE } from "@/shared/config";
import { getRobots } from "@/shared/seo";

export const createEmbedSeoMetadata = (slug: string): Metadata => {
  const meta = getScenarioI18n(DEFAULT_LOCALE, slug);
  const title = meta
    ? `${meta.title} embed | XSS Playground`
    : "Embed scenario | XSS Playground";

  return {
    title: { absolute: title },
    description:
      meta?.summary ??
      "Embeddable XSS Playground scenario for authorized security testing.",
    robots: getRobots("noindex, nofollow"),
  };
};
