import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_CATEGORIES,
  getScenarioI18n,
  SCENARIOS,
} from "@/entities/scenario";
import { isLocale, SITE_AUTHOR, SOCIAL } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  AdSlot,
  Badge,
  ButtonLink,
  Callout,
  Card,
  CardGrid,
  JsonLdScript,
} from "@/shared/ui";
import { homeCopy } from "../i18n/homeCopy";
import { homeDefense } from "../i18n/homeDefense";
import { createHomeJsonLd, createHomeSeoMetadata } from "../seo";
import styles from "./Home.module.css";
import { ScenarioCatalog } from "./ScenarioCatalog";

interface Props {
  params: { locale: string };
}

interface ILinkListProps {
  title?: string;
  links: { label: string; href: string }[];
}

const LinkList = ({ title, links }: ILinkListProps) => (
  <p className={styles.links}>
    {title && <strong>{title}</strong>}
    {links.map(link => (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {link.label}
      </a>
    ))}
  </p>
);

export const generateMetadata = ({ params }: Props): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createHomeSeoMetadata(params.locale);
};

export const HomePage = ({ params }: Props) => {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const dict = getDictionary(locale);
  const copy = homeCopy[locale];
  const defense = homeDefense[locale];

  // 같은 분류끼리 모아 보여 준다.
  const items = [...SCENARIOS]
    .sort(
      (a, b) =>
        ALL_CATEGORIES.indexOf(a.category) - ALL_CATEGORIES.indexOf(b.category)
    )
    .map(({ slug, category }) => {
      const meta = getScenarioI18n(locale, slug);
      return {
        slug,
        category,
        title: meta?.title ?? slug,
        summary: meta?.summary ?? "",
      };
    });
  const categories = ALL_CATEGORIES.filter(key =>
    SCENARIOS.some(scenario => scenario.category === key)
  ).map(key => ({ key, label: dict.categories[key] ?? key }));

  return (
    <>
      <JsonLdScript data={createHomeJsonLd(locale)} />

      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <h1 id="home-title">{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className={styles.heroActions}>
            <ButtonLink variant="primary" size="lg" href="#scenarios">
              {copy.pick}
            </ButtonLink>
            <ButtonLink size="lg" href={`/${locale}/simulator`}>
              {defense.simulator}
            </ButtonLink>
            <ButtonLink variant="quiet" size="lg" href={`/${locale}/learn`}>
              {defense.learn}
            </ButtonLink>
          </div>
        </div>
        <div className={styles.steps}>
          <h2>{copy.stepsTitle}</h2>
          <ol>
            {copy.steps.map(step => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Callout as="aside" tone="warn" title={defense.scopeTitle}>
        {defense.scopeBody}
      </Callout>

      <section
        id="scenarios"
        className={styles.section}
        aria-labelledby="scenarios-title"
      >
        <h2 id="scenarios-title">{dict.home.scenariosHeading}</h2>
        <p className={styles.sectionIntro}>{copy.catalogIntro}</p>
        <ScenarioCatalog
          locale={locale}
          items={items}
          categories={categories}
        />
      </section>

      <AdSlot slot="home-mid" />

      <section
        id="defense-scenarios"
        className={styles.section}
        aria-labelledby="defense-title"
      >
        <h2 id="defense-title">{copy.defenseTitle}</h2>
        <p className={styles.sectionIntro}>{copy.defenseIntro}</p>
        <CardGrid minWidth={320}>
          {defense.topics.map(topic => (
            <Card
              key={topic.title}
              as="article"
              compact
              title={topic.title}
              headingLevel="h3"
            >
              <p className={styles.topicMeta}>
                <Badge tone="accent">{defense.surfaces[topic.surface]}</Badge>
                <Badge>{defense.categories[topic.category]}</Badge>
              </p>
              <p>{topic.check}</p>
            </Card>
          ))}
        </CardGrid>
      </section>

      <section className={styles.section} aria-labelledby="threats-title">
        <h2 id="threats-title">{dict.home.threatsHeading}</h2>
        <p className={styles.sectionIntro}>{dict.home.threatsIntro}</p>
        <CardGrid minWidth={320}>
          {dict.home.threats.map(item => (
            <Card
              key={item.title}
              as="article"
              compact
              title={item.title}
              headingLevel="h3"
            >
              <p>{item.body}</p>
            </Card>
          ))}
        </CardGrid>
        <LinkList
          title={dict.home.referencesHeading}
          links={dict.home.references}
        />
      </section>

      <section className={styles.section} aria-labelledby="sanitize-title">
        <h2 id="sanitize-title">{dict.home.sanitizationHeading}</h2>
        <p className={styles.sectionIntro}>{dict.home.sanitizationIntro}</p>
        <CardGrid minWidth={320}>
          {dict.home.sanitizationCards.map(item => (
            <Card
              key={item.title}
              as="article"
              compact
              title={item.title}
              headingLevel="h3"
            >
              <p>{item.body}</p>
            </Card>
          ))}
        </CardGrid>
        <LinkList
          title={dict.home.sanitizationLinksHeading}
          links={dict.home.sanitizationLinks}
        />
      </section>

      <AdSlot slot="home-bottom" />

      <div className={`${styles.section} ${styles.about}`}>
        <Card aria-labelledby="about-author-heading">
          <div className={styles.author}>
            <img
              src={SITE_AUTHOR.profileImage}
              alt={SITE_AUTHOR.name}
              width={72}
              height={72}
            />
            <div>
              <h2 id="about-author-heading">
                {dict.home.aboutHeading} — {SITE_AUTHOR.name}
              </h2>
              <p>{SITE_AUTHOR.role}</p>
            </div>
          </div>
          {dict.home.aboutBody.map(text => (
            <p key={text}>{text}</p>
          ))}
          <p className={styles.links}>
            <a
              href={SOCIAL.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.nav.github}
            </a>
            {SITE_AUTHOR.email && (
              <a href={`mailto:${SITE_AUTHOR.email}`}>{dict.home.contact}</a>
            )}
          </p>
        </Card>

        <Card title={dict.home.intentHeading}>
          {dict.home.intentBody.map(text => (
            <p key={text}>{text}</p>
          ))}
          <h3>{dict.home.howToUseHeading}</h3>
          <ol>
            {dict.home.howToUseSteps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Card>

        <Card title={dict.home.contributingHeading}>
          {dict.home.contributingBody.map(text => (
            <p key={text}>{text}</p>
          ))}
          <LinkList links={dict.home.contributingLinks} />
        </Card>
      </div>
    </>
  );
};
