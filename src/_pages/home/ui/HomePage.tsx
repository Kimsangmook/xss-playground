import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ALL_CATEGORIES,
  getScenarioI18n,
  SCENARIOS,
} from "@/entities/scenario";
import { SimulatorLink } from "@/features/open-simulator";
import { isLocale, SITE_AUTHOR, SOCIAL } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  AdSlot,
  ButtonLink,
  Callout,
  Disclosure,
  Icon,
  JsonLdScript,
} from "@/shared/ui";
import { homeCopy } from "../i18n/homeCopy";
import { createHomeJsonLd, createHomeSeoMetadata } from "../seo";
import styles from "./Home.module.css";
import { ScenarioCatalog } from "./ScenarioCatalog";

interface Props {
  params: Promise<{ locale: string }>;
}

interface ILinkListProps {
  links: { label: string; href: string }[];
}

const LinkList = ({ links }: ILinkListProps) => (
  <p className={styles.links}>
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

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createHomeSeoMetadata(locale);
};

export const HomePage = async ({ params }: Props) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const copy = homeCopy[locale];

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
  const [about, ...aboutRest] = dict.home.aboutBody;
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
            <ButtonLink variant="primary" size="lg" href={`/${locale}/check`}>
              {copy.check}
            </ButtonLink>
            <SimulatorLink button locale={locale} place="home_hero">
              {copy.simulator}
            </SimulatorLink>
          </div>
          <Link href={`/${locale}/skills`} className={styles.heroLink}>
            {copy.skillLink}
          </Link>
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

      <Callout as="aside" tone="warn" title={copy.scopeTitle}>
        {copy.scopeBody}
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

      <AdSlot name="homeMid" shape="wide" />

      {/* 방어 정리는 학습 노트로 옮겼다. 예전 주소의 #defense-scenarios는 여기로 온다. */}
      <section
        id="defense-scenarios"
        className={styles.section}
        aria-labelledby="defense-title"
      >
        <h2 id="defense-title">{copy.defenseTitle}</h2>
        <p className={styles.sectionIntro}>{copy.defenseIntro}</p>
        <ul className={styles.defenseLinks}>
          <li>
            <Link href={`/${locale}/defense`}>
              {copy.defenseGuideLink}
              <Icon name="chevron" />
            </Link>
          </li>
          {copy.defenseLinks.map(link => (
            <li key={link.hash}>
              <Link href={`/${locale}/learn#${link.hash}`}>
                {link.label}
                <Icon name="chevron" />
              </Link>
            </li>
          ))}
          <li>
            <Link href={`/${locale}/skills`}>
              {copy.skillLink}
              <Icon name="chevron" />
            </Link>
          </li>
        </ul>
      </section>

      <section
        className={`${styles.section} ${styles.about}`}
        aria-labelledby="about-author-heading"
      >
        <div className={styles.author}>
          <img
            src={SITE_AUTHOR.profileImage}
            alt={SITE_AUTHOR.name}
            width={56}
            height={56}
          />
          <div>
            <h2 id="about-author-heading">
              {dict.home.aboutHeading} — {SITE_AUTHOR.name}
            </h2>
            <p className={styles.role}>{SITE_AUTHOR.role}</p>
            <p>{about}</p>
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
          </div>
        </div>

        {/* 고르는 데 필요 없는 소개는 접어 둔다. 글은 서버 HTML에 남는다. */}
        <div className={styles.aboutMore}>
          <Disclosure id="intent" title={dict.home.intentHeading}>
            {[...aboutRest, ...dict.home.intentBody].map(text => (
              <p key={text}>{text}</p>
            ))}
          </Disclosure>
          <Disclosure id="contributing" title={dict.home.contributingHeading}>
            {dict.home.contributingBody.map(text => (
              <p key={text}>{text}</p>
            ))}
            <LinkList links={dict.home.contributingLinks} />
          </Disclosure>
        </div>
      </section>
    </>
  );
};
