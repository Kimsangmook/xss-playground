import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/shared/config";
import { Callout, JsonLdScript, Page } from "@/shared/ui";
import { I18N } from "../i18n";
import { createCheckJsonLd, createCheckSeoMetadata } from "../seo";
import { ServiceCheck } from "./ServiceCheck";

interface Props {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createCheckSeoMetadata(locale);
};

/** 서비스에 있는 기능을 골라 테스트 코드로 확인하고, 결과를 정리하는 화면 */
export const CheckPage = async ({ params }: Props) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = I18N[locale];

  return (
    <Page width="prose">
      <JsonLdScript data={createCheckJsonLd(locale)} />
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>
      <Callout as="aside" tone="warn" title={t.scopeTitle}>
        {t.scopeBody}
      </Callout>
      <ServiceCheck locale={locale} />
    </Page>
  );
};
