import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_CATEGORIES, SCENARIOS } from "@/lib/scenarios";
import { getDictionary } from "@/i18n";
import { type Locale, LOCALES } from "@/i18n/types";
import { SITE_AUTHOR, SOCIAL } from "@/lib/site";
import { AdSlot } from "@/app/AdSlot";
import { QuickEmbedCopy } from "@/app/QuickEmbedCopy";
import { QuickPayloadCopy } from "@/app/QuickPayloadCopy";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { createHomeJsonLd, createHomeSeoMetadata } from "@/components/seo/Seo";
import { JsonLdScript } from "@/components/seo/JsonLdScript";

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

  return (
    <>
      <JsonLdScript data={createHomeJsonLd(locale)} />

      <h1>{dict.site.name}</h1>
      <p className="summary">{dict.site.tagline}</p>

      <section
        className="quick-start-panel"
        aria-labelledby="quick-start-title"
      >
        <span className="quick-start-eyebrow">
          {dict.home.quickStartEyebrow}
        </span>
        <h2 id="quick-start-title">{dict.home.quickStartHeading}</h2>
        <p>{dict.home.quickStartBody}</p>
        <div className="quick-start-steps">
          {dict.home.quickStartSteps.map(step => (
            <div key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <div className="quick-start-actions">
          <a className="button-link quick-start-primary" href="#scenarios">
            {dict.home.browseScenarios}
          </a>
          <Link className="button-link" href={`/${locale}/simulator`}>
            {dict.home.openSimulator}
          </Link>
        </div>
        <p className="quick-start-result">{dict.home.resultRule}</p>
      </section>

      <div className="callout">
        <strong>{dict.home.warningTitle}.</strong> {dict.home.warningBody}
      </div>

      <section id="scenarios" className="scenario-catalog">
        <h2>{dict.home.scenariosHeading}</h2>
        <p className="summary">{dict.home.scenariosIntro}</p>

        {ALL_CATEGORIES.map(cat => {
          const items = SCENARIOS.filter(s => s.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat} id={`scenario-category-${cat}`}>
              <h3 className="scenario-category-title">
                {dict.categories[cat] ?? cat}
              </h3>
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
            </section>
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
