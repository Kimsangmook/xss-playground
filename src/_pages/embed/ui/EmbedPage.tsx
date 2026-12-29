import { notFound } from "next/navigation";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { findScenario, SCENARIOS } from "@/entities/scenario";
import { DEFAULT_LOCALE, type Locale, LOCALES } from "@/shared/config";
import { EmbedScenarioRouter } from "./EmbedScenarioRouter";
import { createEmbedSeoMetadata } from "../seo";

export const generateStaticParams = () =>
  SCENARIOS.filter(s => (s.surface ?? "iframe") === "iframe").map(s => ({
    slug: s.slug,
  }));

interface IProps {
  params: { slug: string };
}

export const generateMetadata = ({ params }: IProps): Metadata =>
  createEmbedSeoMetadata(params.slug);

export const EmbedPage = ({ params }: IProps) => {
  const scenario = findScenario(params.slug);
  if (!scenario) notFound();
  const requestedLocale = headers().get("x-locale") as Locale | null;
  const locale =
    requestedLocale && LOCALES.includes(requestedLocale)
      ? requestedLocale
      : DEFAULT_LOCALE;

  return (
    <EmbedScenarioRouter
      slug={params.slug}
      title={scenario.title}
      locale={locale}
    />
  );
};
