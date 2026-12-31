import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getScenarioI18n } from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import { Badge, JsonLdScript, Page } from "@/shared/ui";
import { I18N } from "../i18n";
import { SURFACE_SCENARIOS } from "../model/surfaceScenarios";
import { createLearnJsonLd, createLearnSeoMetadata } from "../seo";
import styles from "./Learn.module.css";

interface IProps {
  params: { locale: string };
}

export const generateMetadata = ({ params }: IProps): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createLearnSeoMetadata(params.locale);
};

/** 목차가 있는 한 편의 글. 홈과 포럼이 #threats, #by-output, #sanitize로 이리 보낸다. */
export const LearnPage = ({ params }: IProps) => {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = I18N[locale];

  const sections = [
    { id: "threats", title: t.threats.title },
    { id: "method", title: t.method.title },
    { id: "by-output", title: t.byOutput.title },
    { id: "surfaces", title: t.surfaces.title },
    { id: "sanitize", title: t.sanitize.title },
    { id: "stories", title: t.stories.title },
    { id: "references", title: t.references.title },
  ];

  return (
    <Page width="prose">
      <JsonLdScript data={createLearnJsonLd(locale)} />
      <article className={styles.article}>
        <h1>{t.title}</h1>
        <p className="summary">{t.summary}</p>

        <nav className={styles.toc} aria-labelledby="learn-toc">
          <strong id="learn-toc">{t.tocLabel}</strong>
          <ol>
            {sections.map(section => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="threats" aria-labelledby="threats-title">
          <h2 id="threats-title">{t.threats.title}</h2>
          <p>{t.threats.intro}</p>
          <dl className={styles.terms}>
            {t.threats.items.map(item => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="method" aria-labelledby="method-title">
          <h2 id="method-title">{t.method.title}</h2>
          <ol>
            {t.method.steps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            <Link href={`/${locale}/skills`}>{t.method.skillLink}</Link>
          </p>
        </section>

        <section id="by-output" aria-labelledby="by-output-title">
          <h2 id="by-output-title">{t.byOutput.title}</h2>
          <p>{t.byOutput.intro}</p>
          {t.byOutput.groups.map(group => (
            <div key={group.surface} className={styles.group}>
              <h3>{group.label}</h3>
              <p className={styles.rule}>{group.rule}</p>
              <dl className={styles.terms}>
                {group.examples.map(example => (
                  <div key={example.title}>
                    <dt>
                      {example.title}
                      <Badge>{t.byOutput.categories[example.category]}</Badge>
                    </dt>
                    <dd>{example.check}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <div className={styles.group}>
            <h3>{t.byOutput.commonLabel}</h3>
            <ul>
              {t.byOutput.common.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p>
            <Link href={`/${locale}/defense#by-output`}>{t.defenseLink}</Link>
          </p>
        </section>

        <section id="surfaces" aria-labelledby="surfaces-title">
          <h2 id="surfaces-title">{t.surfaces.title}</h2>
          {t.surfaces.items.map((surface, index) => (
            <div key={surface.title} className={styles.group}>
              <h3>{surface.title}</h3>
              <p>{surface.body}</p>
              <p className={styles.related}>
                <span>{t.surfaces.relatedLabel}</span>
                {(SURFACE_SCENARIOS[index] ?? []).map(slug => (
                  <Link key={slug} href={`/${locale}/scenarios/${slug}`}>
                    {getScenarioI18n(locale, slug)?.title ?? slug}
                  </Link>
                ))}
              </p>
            </div>
          ))}
        </section>

        <section id="sanitize" aria-labelledby="sanitize-title">
          <h2 id="sanitize-title">{t.sanitize.title}</h2>
          <p>{t.sanitize.intro}</p>
          <dl className={styles.terms}>
            {t.sanitize.items.map(item => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <p>
            <Link href={`/${locale}/defense#sanitize`}>{t.defenseLink}</Link>
          </p>
        </section>

        <section id="stories" aria-labelledby="stories-title">
          <h2 id="stories-title">{t.stories.title}</h2>
          {t.stories.items.map(story => (
            <div key={story.title} className={styles.group}>
              <h3>{story.title}</h3>
              <p>{story.body}</p>
            </div>
          ))}
          <p>
            <Link href={`/${locale}/forum`}>{t.stories.forumLink}</Link>
          </p>
        </section>

        <section id="references" aria-labelledby="references-title">
          <h2 id="references-title">{t.references.title}</h2>
          <ul className={styles.references}>
            {t.references.links.map(source => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </Page>
  );
};
