import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { XssSimulationBoard } from "@/features/xss-simulation";
import { isLocale } from "@/shared/config";
import { JsonLdScript } from "@/shared/ui";
import { createSimulatorJsonLd, createSimulatorSeoMetadata } from "../seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createSimulatorSeoMetadata(locale);
};

export const SimulatorPage = async ({ params }: Props) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <JsonLdScript data={createSimulatorJsonLd(locale)} />
      <XssSimulationBoard locale={locale} />
    </>
  );
};
