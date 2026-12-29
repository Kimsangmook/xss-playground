import type { Metadata } from "next";
import { findScenario, getScenarioI18n } from "@/entities/scenario";
import { DEFAULT_LOCALE } from "@/shared/config";
import { getRobots } from "@/shared/seo";

export const createEmbedSeoMetadata = (slug: string): Metadata => {
  const scenario = findScenario(slug);
  const meta = getScenarioI18n(DEFAULT_LOCALE, slug) ?? scenario;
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
