import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRedirectedContext, getScenarioI18n } from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import { I18N } from "../i18n";
import { createRedirectedSeoMetadata } from "../seo";
import { ArrivalReport } from "./ArrivalReport";

interface Props {
  params: { locale: string };
  searchParams?: Record<string, string | string[] | undefined>;
}

export const generateMetadata = ({ params }: Props): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createRedirectedSeoMetadata(params.locale);
};

export const RedirectedPage = ({ params, searchParams = {} }: Props) => {
  if (!isLocale(params.locale)) notFound();
  const { locale } = params;
  const t = I18N[locale];
  const { scenario } = getRedirectedContext(
    searchParams.from,
    searchParams.surface
  );

  if (!scenario) {
    return (
      <>
        <h1>{t.emptyTitle}</h1>
        <p className="summary">{t.emptySummary}</p>
        <Link className="button-link" href={`/${locale}#scenarios`}>
          {t.backHome}
        </Link>
      </>
    );
  }

  return (
    <>
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>

      <ArrivalReport
        locale={locale}
        scenarioTitle={getScenarioI18n(locale, scenario)?.title ?? scenario}
      />

      <h2>{t.nextHeading}</h2>
      <ol>
        {t.nextSteps.map(step => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="actions">
        <Link className="button-link" href={`/${locale}/scenarios/${scenario}`}>
          {t.backScenario}
        </Link>
        <Link className="button-link" href={`/${locale}#scenarios`}>
          {t.backHome}
        </Link>
      </div>
      <p className="summary">{t.privacy}</p>
    </>
  );
};
