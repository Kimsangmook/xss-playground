import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDefenseScenarios,
  getScenarioI18n,
  type TDefenseTopic,
} from "@/entities/scenario";
import { isLocale, type Locale } from "@/shared/config";
import { Callout, CodeBlock, CodeText, JsonLdScript, Page } from "@/shared/ui";
import { I18N } from "../i18n";
import {
  BYPASSES,
  HEADER_SAMPLE,
  LINK_SAMPLE,
  LOG_SAMPLE,
  OUTPUT_SAMPLES,
  OUTPUTS,
  REACT_SAMPLE,
} from "../model/samples";
import { createDefenseJsonLd, createDefenseSeoMetadata } from "../seo";
import styles from "./Defense.module.css";

interface IProps {
  params: { locale: string };
}

export const generateMetadata = ({ params }: IProps): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createDefenseSeoMetadata(params.locale);
};

interface IRecheckProps {
  locale: Locale;
  label: string;
  slugs: readonly string[];
}

/** 고친 뒤 같은 테스트 코드로 다시 확인하도록 시나리오로 보낸다. */
const Recheck = ({ locale, label, slugs }: IRecheckProps) => {
  if (slugs.length === 0) return null;
  return (
    <p className={styles.recheck}>
      <span>{label}</span>
      {slugs.map(slug => (
        <Link key={slug} href={`/${locale}/scenarios/${slug}`}>
          {getScenarioI18n(locale, slug)?.title ?? slug}
        </Link>
      ))}
    </p>
  );
};

interface ISampleProps {
  before: string;
  after: string;
  labels: { before: string; after: string };
}

const BeforeAfter = ({ before, after, labels }: ISampleProps) => (
  <div className={styles.samples}>
    <CodeBlock label={labels.before} wrap={false}>
      {before}
    </CodeBlock>
    <CodeBlock label={labels.after} wrap={false}>
      {after}
    </CodeBlock>
  </div>
);

/**
 * 목차가 있는 한 편의 글. 구역의 id는 `entities/scenario`의 TDefenseTopic과 같고,
 * 시나리오 상세가 그 id로 이리 보낸다. 코드는 글자로만 보여 주고 실행하지 않는다.
 */
export const DefensePage = ({ params }: IProps) => {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = I18N[locale];

  const recheck = (topic: TDefenseTopic, shown: readonly string[] = []) => (
    <Recheck
      locale={locale}
      label={t.labels.recheck}
      slugs={getDefenseScenarios(topic).filter(slug => !shown.includes(slug))}
    />
  );
  const bypassScenarios = BYPASSES.flatMap(({ scenarios }) => [...scenarios]);

  const sections = [
    { id: "principles", title: t.principles.title },
    { id: "by-output", title: t.byOutput.title },
    { id: "framework", title: t.framework.title },
    { id: "sanitize", title: t.sanitize.title },
    { id: "isolation", title: t.isolation.title },
    { id: "myths", title: t.myths.title },
    { id: "extra", title: t.extra.title },
    { id: "verify", title: t.verify.title },
  ];

  return (
    <Page width="prose">
      <JsonLdScript data={createDefenseJsonLd(locale)} />
      <article className={styles.article}>
        <h1>{t.title}</h1>
        <p className="summary">{t.summary}</p>

        <nav className={styles.toc} aria-labelledby="defense-toc">
          <strong id="defense-toc">{t.tocLabel}</strong>
          <ol>
            {sections.map(section => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="principles" aria-labelledby="principles-title">
          <h2 id="principles-title">{t.principles.title}</h2>
          <p>{t.principles.intro}</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{t.principles.headers.method}</th>
                  <th scope="col">{t.principles.headers.does}</th>
                  <th scope="col">{t.principles.headers.where}</th>
                </tr>
              </thead>
              <tbody>
                {t.principles.rows.map(row => (
                  <tr key={row.method}>
                    <th scope="row">{row.method}</th>
                    <td>
                      <CodeText>{row.does}</CodeText>
                    </td>
                    <td>
                      <CodeText>{row.where}</CodeText>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul>
            {t.principles.notes.map(note => (
              <li key={note}>
                <CodeText>{note}</CodeText>
              </li>
            ))}
          </ul>
          {recheck("principles")}
        </section>

        <section id="by-output" aria-labelledby="by-output-title">
          <h2 id="by-output-title">{t.byOutput.title}</h2>
          <p>{t.byOutput.intro}</p>
          {OUTPUTS.map(output => (
            <div key={output} id={output} className={styles.group}>
              <h3>{t.byOutput.items[output].title}</h3>
              <p>
                <CodeText>{t.byOutput.items[output].body}</CodeText>
              </p>
              <BeforeAfter {...OUTPUT_SAMPLES[output]} labels={t.labels} />
              {recheck(output)}
            </div>
          ))}
        </section>

        <section id="framework" aria-labelledby="framework-title">
          <h2 id="framework-title">{t.framework.title}</h2>
          <p>
            <CodeText>{t.framework.intro}</CodeText>
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{t.framework.headers.place}</th>
                  <th scope="col">{t.framework.headers.why}</th>
                  <th scope="col">{t.framework.headers.fix}</th>
                </tr>
              </thead>
              <tbody>
                {t.framework.rows.map(row => (
                  <tr key={row.place}>
                    <th scope="row">
                      <CodeText>{row.place}</CodeText>
                    </th>
                    <td>
                      <CodeText>{row.why}</CodeText>
                    </td>
                    <td>
                      <CodeText>{row.fix}</CodeText>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <BeforeAfter {...REACT_SAMPLE} labels={t.labels} />
          <ul>
            {t.framework.notes.map(note => (
              <li key={note}>
                <CodeText>{note}</CodeText>
              </li>
            ))}
          </ul>
        </section>

        <section id="sanitize" aria-labelledby="sanitize-title">
          <h2 id="sanitize-title">{t.sanitize.title}</h2>
          <p>{t.sanitize.intro}</p>

          <div id="sanitize-log" className={styles.group}>
            <h3>{t.sanitize.log.title}</h3>
            <p>{t.sanitize.log.body}</p>
            <Callout as="p" tone="note">
              <CodeText>{t.sanitize.log.defaults}</CodeText>
            </Callout>
            <ol>
              {t.sanitize.log.steps.map(step => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <CodeBlock label={t.sanitize.log.codeLabel} wrap={false}>
              {LOG_SAMPLE}
            </CodeBlock>
            <ul>
              {t.sanitize.log.notes.map(note => (
                <li key={note}>
                  <CodeText>{note}</CodeText>
                </li>
              ))}
            </ul>
          </div>

          <div id="sanitize-bypass" className={styles.group}>
            <h3>{t.sanitize.bypass.title}</h3>
            <dl className={styles.terms}>
              {BYPASSES.map(({ id, scenarios }) => (
                <div key={id}>
                  <dt>{t.sanitize.bypass.items[id].title}</dt>
                  <dd>
                    <CodeText>{t.sanitize.bypass.items[id].body}</CodeText>
                    <Recheck
                      locale={locale}
                      label={t.labels.recheck}
                      slugs={scenarios}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="sanitize-ops" className={styles.group}>
            <h3>{t.sanitize.ops.title}</h3>
            <dl className={styles.terms}>
              {t.sanitize.ops.items.map(item => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>
                    <CodeText>{item.body}</CodeText>
                  </dd>
                </div>
              ))}
            </dl>
            <CodeBlock label={t.sanitize.ops.linkCodeLabel} wrap={false}>
              {LINK_SAMPLE}
            </CodeBlock>
          </div>
          {recheck("sanitize", bypassScenarios)}
        </section>

        <section id="isolation" aria-labelledby="isolation-title">
          <h2 id="isolation-title">{t.isolation.title}</h2>
          <p>{t.isolation.intro}</p>
          <dl className={styles.terms}>
            {t.isolation.items.map(item => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>
                  <CodeText>{item.body}</CodeText>
                </dd>
              </div>
            ))}
          </dl>
          {recheck("isolation")}

          <div id="message" className={styles.group}>
            <h3>{t.isolation.message.title}</h3>
            <ul>
              {t.isolation.message.items.map(item => (
                <li key={item}>
                  <CodeText>{item}</CodeText>
                </li>
              ))}
            </ul>
            {recheck("message")}
          </div>
        </section>

        <section id="myths" aria-labelledby="myths-title">
          <h2 id="myths-title">{t.myths.title}</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{t.myths.headers.myth}</th>
                  <th scope="col">{t.myths.headers.fact}</th>
                </tr>
              </thead>
              <tbody>
                {t.myths.rows.map(row => (
                  <tr key={row.myth}>
                    <th scope="row">{row.myth}</th>
                    <td>
                      <CodeText>{row.fact}</CodeText>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="extra" aria-labelledby="extra-title">
          <h2 id="extra-title">{t.extra.title}</h2>
          <p>{t.extra.intro}</p>
          <dl className={styles.terms}>
            {t.extra.items.map(item => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>
                  <CodeText>{item.body}</CodeText>
                </dd>
              </div>
            ))}
          </dl>
          <CodeBlock label={t.extra.codeLabel}>{HEADER_SAMPLE}</CodeBlock>
          {recheck("extra")}
        </section>

        <section id="verify" aria-labelledby="verify-title">
          <h2 id="verify-title">{t.verify.title}</h2>
          <p>{t.verify.intro}</p>
          <ol>
            {t.verify.steps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <ul className={styles.next}>
            <li>
              <Link href={`/${locale}/check`}>{t.verify.checkLink}</Link>
            </li>
            <li>
              <Link href={`/${locale}/skills`}>{t.verify.skillLink}</Link>
            </li>
            <li>
              <Link href={`/${locale}/learn`}>{t.verify.learnLink}</Link>
            </li>
          </ul>
        </section>
      </article>
    </Page>
  );
};
