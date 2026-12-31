import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDefenseScenarios,
  ScenarioLinks,
  type TDefenseTopic,
} from "@/entities/scenario";
import { isLocale } from "@/shared/config";
import {
  Article,
  Callout,
  CodeText,
  JsonLdScript,
  Page,
  TermList,
  Toc,
} from "@/shared/ui";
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
import { BeforeAfter, CodeSample } from "./CodeSample";
import { DefenseTable } from "./DefenseTable";
import styles from "./Defense.module.css";

interface IProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async ({
  params,
}: IProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createDefenseSeoMetadata(locale);
};

/** 용어 단의 폭. 제목이 길어 학습 노트보다 넓게 둔다. */
const TERM_WIDTH = 220;

/**
 * 목차가 있는 한 편의 글. 구역의 id는 `entities/scenario`의 TDefenseTopic과 같고,
 * 시나리오 상세가 그 id로 이리 보낸다. 코드는 글자로만 보여 주고 실행하지 않는다.
 */
export const DefensePage = async ({ params }: IProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = I18N[locale];

  /** 고친 뒤 같은 테스트 코드로 다시 확인하도록 시나리오로 보낸다. */
  const recheckLinks = (slugs: readonly string[]) =>
    slugs.length > 0 && (
      <ScenarioLinks
        locale={locale}
        label={t.labels.recheck}
        slugs={slugs}
        className={styles.recheck}
      />
    );
  const recheck = (topic: TDefenseTopic, shown: readonly string[] = []) =>
    recheckLinks(
      getDefenseScenarios(topic).filter(slug => !shown.includes(slug))
    );
  const terms = (items: readonly { title: string; body: string }[]) => (
    <TermList
      termWidth={TERM_WIDTH}
      items={items.map(item => ({
        key: item.title,
        term: item.title,
        body: <CodeText>{item.body}</CodeText>,
      }))}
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
      <Article className={styles.article}>
        <h1>{t.title}</h1>
        <p className="summary">{t.summary}</p>

        <Toc id="defense-toc" label={t.tocLabel} sections={sections} />

        <section id="principles" aria-labelledby="principles-title">
          <h2 id="principles-title">{t.principles.title}</h2>
          <p>{t.principles.intro}</p>
          <DefenseTable
            headers={[
              t.principles.headers.method,
              t.principles.headers.does,
              t.principles.headers.where,
            ]}
            rows={t.principles.rows.map(row => [
              row.method,
              row.does,
              row.where,
            ])}
          />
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
          <DefenseTable
            headers={[
              t.framework.headers.place,
              t.framework.headers.why,
              t.framework.headers.fix,
            ]}
            rows={t.framework.rows.map(row => [row.place, row.why, row.fix])}
          />
          <BeforeAfter {...REACT_SAMPLE} labels={t.labels} syntax="jsx" />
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
            <CodeSample label={t.sanitize.log.codeLabel}>
              {LOG_SAMPLE}
            </CodeSample>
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
            <TermList
              termWidth={TERM_WIDTH}
              items={BYPASSES.map(({ id, scenarios }) => ({
                key: id,
                term: t.sanitize.bypass.items[id].title,
                body: (
                  <>
                    <CodeText>{t.sanitize.bypass.items[id].body}</CodeText>
                    {recheckLinks(scenarios)}
                  </>
                ),
              }))}
            />
          </div>

          <div id="sanitize-ops" className={styles.group}>
            <h3>{t.sanitize.ops.title}</h3>
            {terms(t.sanitize.ops.items)}
            <CodeSample label={t.sanitize.ops.linkCodeLabel}>
              {LINK_SAMPLE}
            </CodeSample>
          </div>
          {recheck("sanitize", bypassScenarios)}
        </section>

        <section id="isolation" aria-labelledby="isolation-title">
          <h2 id="isolation-title">{t.isolation.title}</h2>
          <p>{t.isolation.intro}</p>
          {terms(t.isolation.items)}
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
          <DefenseTable
            headers={[t.myths.headers.myth, t.myths.headers.fact]}
            rows={t.myths.rows.map(row => [row.myth, row.fact])}
          />
        </section>

        <section id="extra" aria-labelledby="extra-title">
          <h2 id="extra-title">{t.extra.title}</h2>
          <p>{t.extra.intro}</p>
          {terms(t.extra.items)}
          <CodeSample label={t.extra.codeLabel} syntax="text">
            {HEADER_SAMPLE}
          </CodeSample>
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
      </Article>
    </Page>
  );
};
