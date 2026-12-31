import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findScenario, SCENARIOS } from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import { JsonLdScript } from "@/shared/ui";
import { createScenarioJsonLd, createScenarioSeoMetadata } from "../seo";
import { ScenarioContent } from "./ScenarioContent";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export const generateStaticParams = () =>
  SCENARIOS.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  return createScenarioSeoMetadata(locale, slug);
};

export const ScenarioPage = async ({ params }: Props) => {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !findScenario(slug)) notFound();

  return (
    <>
      <JsonLdScript data={createScenarioJsonLd(locale, slug)} />
      <ScenarioContent slug={slug} />
    </>
  );
};
