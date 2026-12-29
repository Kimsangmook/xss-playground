"use client";

import type { Locale } from "@/shared/config";
import { EmbedContextProvider } from "../model/EmbedContext";
import { SCENARIO_EMBEDS } from "./scenarioEmbeds";

interface Props {
  slug: string;
  locale: Locale;
}

export const EmbedScenarioRouter = ({ slug, locale }: Props) => {
  const Embed = SCENARIO_EMBEDS[slug];

  return (
    <EmbedContextProvider slug={slug} locale={locale}>
      <Embed />
    </EmbedContextProvider>
  );
};
