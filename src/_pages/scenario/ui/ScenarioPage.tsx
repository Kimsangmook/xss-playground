import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findScenario, SCENARIOS } from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import { JsonLdScript } from "@/shared/ui";
import { createScenarioJsonLd, createScenarioSeoMetadata } from "../seo";
import { ScenarioContent } from "./ScenarioContent";

interface Props {
  params: { locale: string; slug: string };
}

export const generateStaticParams = () =>
  SCENARIOS.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: Props): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createScenarioSeoMetadata(params.locale, params.slug);
};

export const ScenarioPage = ({ params }: Props) => {
  const { locale, slug } = params;
  if (!isLocale(locale) || !findScenario(slug)) notFound();

  return (
    <>
      <JsonLdScript data={createScenarioJsonLd(locale, slug)} />
      <ScenarioContent slug={slug} />
    </>
  );
};
