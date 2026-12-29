import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/shared/config";
import { Card, CardGrid, JsonLdScript, Page } from "@/shared/ui";
import { createLearnJsonLd, createLearnSeoMetadata } from "../seo";
import { I18N } from "../i18n";
import styles from "./Learn.module.css";

interface IProps {
  params: { locale: string };
}

export const generateMetadata = ({ params }: IProps): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createLearnSeoMetadata(params.locale);
};

export const LearnPage = ({ params }: IProps) => {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = I18N[locale];

  return (
    <Page>
      <JsonLdScript data={createLearnJsonLd(locale)} />
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>

      <div className={styles.columns}>
        <Card title={t.methodologyTitle}>
          <ol>
            {t.methodology.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Card>
        <Card title={t.defensesTitle}>
          <ul>
            {t.defenses.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>

      <h2>{t.surfacesTitle}</h2>
      <CardGrid minWidth={320}>
        {t.surfaces.map(surface => (
          <Card
            key={surface.title}
            as="article"
            compact
            title={surface.title}
            headingLevel="h3"
          >
            <p>{surface.body}</p>
          </Card>
        ))}
      </CardGrid>

      <h2>{t.storiesTitle}</h2>
      <CardGrid minWidth={420}>
        {t.stories.map(story => (
          <Card
            key={story.title}
            as="article"
            compact
            title={story.title}
            headingLevel="h3"
          >
            <p>{story.body}</p>
          </Card>
        ))}
      </CardGrid>

      <p className={styles.links}>
        <strong>{t.referencesTitle}</strong>
        {t.references.map(source => (
          <a
            key={source.href}
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {source.label}
          </a>
        ))}
      </p>
    </Page>
  );
};
