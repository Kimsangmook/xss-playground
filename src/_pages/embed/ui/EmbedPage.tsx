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
  params: Promise<{ slug: string }>;
}

export const generateMetadata = async ({ params }: IProps): Promise<Metadata> =>
  createEmbedSeoMetadata((await params).slug);

export const EmbedPage = async ({ params }: IProps) => {
  const { slug } = await params;
  if (!findScenario(slug)) notFound();
  const requestedLocale = (await headers()).get("x-locale") as Locale | null;
  const locale =
    requestedLocale && LOCALES.includes(requestedLocale)
      ? requestedLocale
      : DEFAULT_LOCALE;

  return <EmbedScenarioRouter slug={slug} locale={locale} />;
};
