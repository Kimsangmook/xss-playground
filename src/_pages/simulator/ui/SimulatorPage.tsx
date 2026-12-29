import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { XssSimulationBoard } from "@/features/xss-simulation";
import { isLocale } from "@/shared/config";
import { JsonLdScript } from "@/shared/ui";
import { createSimulatorJsonLd, createSimulatorSeoMetadata } from "../seo";

interface Props {
  params: { locale: string };
}

export const generateMetadata = ({ params }: Props): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createSimulatorSeoMetadata(params.locale);
};

export const SimulatorPage = ({ params }: Props) => {
  if (!isLocale(params.locale)) notFound();

  return (
    <>
      <JsonLdScript data={createSimulatorJsonLd(params.locale)} />
      <XssSimulationBoard locale={params.locale} />
    </>
  );
};
