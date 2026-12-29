import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRedirectedContext } from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import { createRedirectedSeoMetadata } from "../seo";
import { I18N } from "../i18n";

interface IProps {
  params: { locale: string };
  searchParams?: Record<string, string | string[] | undefined>;
}

export const generateMetadata = ({ params }: IProps): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createRedirectedSeoMetadata(params.locale);
};

export const RedirectedPage = ({ params, searchParams = {} }: IProps) => {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = I18N[locale];
  const { source, scenario, surface } = getRedirectedContext(
    searchParams.from,
    searchParams.surface
  );
  const returnPath = scenario
    ? `/${locale}/scenarios/${scenario}`
    : `/${locale}`;

  return (
    <>
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>

      <section className="card">
        <strong>{t.reached}</strong>
        <div className="kv">
          <div className="k">{t.from}</div>
          <code>{source ?? t.empty}</code>
          <div className="k">{t.surface}</div>
          <code>{surface ?? t.empty}</code>
        </div>
        <div className="callout">{t.note}</div>
        <Link className="button-link" href={returnPath}>
          {scenario ? t.backScenario : t.backHome}
        </Link>
      </section>
    </>
  );
};
