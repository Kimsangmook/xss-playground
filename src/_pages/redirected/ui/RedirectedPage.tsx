import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRedirectedContext, getScenarioI18n } from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import { ButtonLink, Card, Page } from "@/shared/ui";
import { I18N } from "../i18n";
import { createRedirectedSeoMetadata } from "../seo";
import { ArrivalReport } from "./ArrivalReport";
import styles from "./Redirected.module.css";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createRedirectedSeoMetadata(locale);
};

export const RedirectedPage = async ({ params, searchParams }: Props) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = I18N[locale];
  const { from, surface } = await searchParams;
  const { scenario } = getRedirectedContext(from, surface);

  if (!scenario) {
    return (
      <Page width="prose">
        <h1>{t.emptyTitle}</h1>
        <p className="summary">{t.emptySummary}</p>
        <ButtonLink variant="primary" size="lg" href={`/${locale}#scenarios`}>
          {t.backHome}
        </ButtonLink>
      </Page>
    );
  }

  return (
    <Page>
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>

      <div className={styles.layout}>
        <ArrivalReport
          locale={locale}
          scenarioTitle={getScenarioI18n(locale, scenario)?.title ?? scenario}
        />

        <Card title={t.nextHeading} className={styles.next}>
          <ol>
            {t.nextSteps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className={styles.actions}>
            {/* 단추가 약속한 방어 방법이 있는 자리로 바로 보낸다. */}
            <ButtonLink
              variant="primary"
              size="lg"
              href={`/${locale}/scenarios/${scenario}#defense`}
            >
              {t.backScenario}
            </ButtonLink>
            <ButtonLink size="lg" href={`/${locale}#scenarios`}>
              {t.backHome}
            </ButtonLink>
          </div>
          <Link href={`/${locale}/skills`}>{t.askAi}</Link>
        </Card>
      </div>
      <p className={styles.privacy}>{t.privacy}</p>
    </Page>
  );
};
