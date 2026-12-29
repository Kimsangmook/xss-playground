import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_CATEGORIES, SCENARIOS } from "@/lib/scenarios";
import { getDictionary } from "@/i18n";
import { homeDefense } from "@/i18n/homeDefense";
import { type Locale, LOCALES } from "@/i18n/types";
import { SITE_AUTHOR, SOCIAL } from "@/lib/site";
import { AdSlot } from "@/app/AdSlot";
import { QuickEmbedCopy } from "@/app/QuickEmbedCopy";
import { QuickPayloadCopy } from "@/app/QuickPayloadCopy";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { createHomeJsonLd, createHomeSeoMetadata } from "@/components/seo/Seo";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { DefenseCatalog } from "./DefenseCatalog";
import styles from "./Home.module.css";

interface IProps {
  params: { locale: string };
}

export const generateMetadata = ({ params }: IProps): Metadata => {
  if (!LOCALES.includes(params.locale as Locale)) return {};
  return createHomeSeoMetadata(params.locale as Locale);
};

const HomePage = ({ params }: IProps) => {
  if (!LOCALES.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const defense = homeDefense[locale];

  return (
    <>
      <JsonLdScript data={createHomeJsonLd(locale)} />

      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <h1 id="home-title">{defense.title}</h1>
          <p>{defense.intro}</p>
          <div className={styles.heroActions}>
            <Link
              className={styles.primaryAction}
              href={`/${locale}/simulator`}
            >
              {defense.simulator}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button-link" href={`/${locale}/learn`}>
              {defense.learn}
            </Link>
          </div>
          <a className={styles.catalogLink} href="#defense-scenarios">
            {defense.browse}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className={styles.flow}>
          <h2>{defense.flowTitle}</h2>
          <ol className={styles.flowSteps}>
            {defense.flowSteps.map(step => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <p className={styles.flowResult}>{defense.expectedResult}</p>
        </div>
      </section>

      <aside className={styles.scope} aria-labelledby="test-scope-title">
        <h2 id="test-scope-title">{defense.scopeTitle}</h2>
        <p>{defense.scopeBody}</p>
      </aside>

      <DefenseCatalog locale={locale} />

      <section id="scenarios" className="scenario-catalog">
        <h2>{dict.home.scenariosHeading}</h2>
        <p className="summary">{dict.home.scenariosIntro}</p>

        {ALL_CATEGORIES.map(cat => {
          const items = SCENARIOS.filter(s => s.category === cat);
          if (items.length === 0) return null;
          return (
            <details
              key={cat}
              id={`scenario-category-${cat}`}
              className="scenario-category"
            >
              <summary className="scenario-category-title">
                {dict.categories[cat] ?? cat}
              </summary>
              <div className="scenario-card-list">
                {items.map(s => {
                  const meta = getScenarioI18n(locale, s.slug);
                  const title = meta?.title ?? s.title;
                  const href = `/${locale}/scenarios/${s.slug}`;
                  return (
                    <article key={s.slug} className="card scenario-card">
                      <div className="scenario-card-heading">
                        <span>{dict.home.copyReadyLabel}</span>
                        <Link href={href}>{dict.home.openDetails}</Link>
                      </div>
                      <Link href={href} className="scenario-card-title">
                        <strong>{title}</strong>
                      </Link>
                      <p>{meta?.summary ?? s.summary}</p>
                      {(s.surface ?? "iframe") === "iframe" ? (
                        <QuickEmbedCopy slug={s.slug} title={title} />
                      ) : (
                        <QuickPayloadCopy
                          payload={
                            (meta?.payloads ?? s.payloads)?.[0]?.value ?? ""
                          }
                          title={title}
                        />
                      )}
                    </article>
                  );
                })}
              </div>
            </details>
          );
        })}
      </section>

      <AdSlot slot="home-mid" />

      <section
        className="card author-card"
        aria-labelledby="about-author-heading"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_AUTHOR.profileImage}
          alt={SITE_AUTHOR.name}
          width={96}
          height={96}
        />
        <div>
          <h2 id="about-author-heading">
            {dict.home.aboutHeading} — {SITE_AUTHOR.name}
          </h2>
          <p className="author-role">{SITE_AUTHOR.role}</p>
          {dict.home.aboutBody.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="author-links">
            <a
              href={SOCIAL.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.nav.github}
            </a>
            {SITE_AUTHOR.email && (
              <>
                {" · "}
                <a href={`mailto:${SITE_AUTHOR.email}`}>{dict.home.contact}</a>
              </>
            )}
          </p>
        </div>
      </section>

      <h2>{dict.home.intentHeading}</h2>
      <section className="intent-panel">
        {dict.home.intentBody.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <h2>{dict.home.howToUseHeading}</h2>
      <ol>
        {dict.home.howToUseSteps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>

      <h2>{dict.home.sanitizationHeading}</h2>
      <p className="summary">{dict.home.sanitizationIntro}</p>
      <div className="threat-grid">
        {dict.home.sanitizationCards.map(item => (
          <section key={item.title} className="threat-card">
            <strong>{item.title}</strong>
            <p>{item.body}</p>
          </section>
        ))}
      </div>
      <div className="reference-links">
        <strong>{dict.home.sanitizationLinksHeading}</strong>
        {dict.home.sanitizationLinks.map(source => (
          <a
            key={source.href}
            href={source.href}
            target="_blank"
            rel="noreferrer"
          >
            {source.label}
          </a>
        ))}
      </div>

      <h2>{dict.home.threatsHeading}</h2>
      <p className="summary">{dict.home.threatsIntro}</p>
      <div className="threat-grid">
        {dict.home.threats.map(item => (
          <section key={item.title} className="threat-card">
            <strong>{item.title}</strong>
            <p>{item.body}</p>
          </section>
        ))}
      </div>
      <div className="reference-links">
        <strong>{dict.home.referencesHeading}</strong>
        {dict.home.references.map(source => (
          <a
            key={source.href}
            href={source.href}
            target="_blank"
            rel="noreferrer"
          >
            {source.label}
          </a>
        ))}
      </div>

      <AdSlot slot="home-bottom" />

      <h2>{dict.home.contributingHeading}</h2>
      <section className="contributing-panel">
        {dict.home.contributingBody.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="contributing-links">
          {dict.home.contributingLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
