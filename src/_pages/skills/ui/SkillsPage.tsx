import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, SOCIAL } from "@/shared/config";
import {
  ButtonLink,
  Callout,
  CodeBlock,
  Icon,
  JsonLdScript,
  Page,
} from "@/shared/ui";
import { readSharedFile } from "../api/sharedFile";
import { I18N } from "../i18n";
import { INSTALL_COMMAND, SHARED_FILE_IDS, SHARED_FILES } from "../model/files";
import { createSkillsJsonLd, createSkillsSeoMetadata } from "../seo";
import styles from "./Skills.module.css";

interface IProps {
  params: { locale: string };
}

/** 접어 둔 원문에서 먼저 보이는 줄 수. frontmatter가 다 들어온다. */
const PREVIEW_LINES = 9;

export const generateMetadata = ({ params }: IProps): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createSkillsSeoMetadata(params.locale);
};

/**
 * 공유용 스킬과 에이전트를 받아 가는 화면. 원문은 `skills/`에서 읽어 글자로만
 * 보여 주고, 같은 내용을 `/skills/...` 주소로도 내준다. 광고는 두지 않는다.
 */
export const SkillsPage = ({ params }: IProps) => {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = I18N[locale];

  return (
    <Page width="prose">
      <JsonLdScript data={createSkillsJsonLd(locale)} />
      <article className={styles.article}>
        <h1>{t.title}</h1>
        <p className="summary">{t.summary}</p>

        <section aria-labelledby="files-title">
          <h2 id="files-title">{t.files.title}</h2>
          {SHARED_FILE_IDS.map(id => {
            const file = SHARED_FILES[id];
            return (
              <div key={id} className={styles.file} data-testid={`file-${id}`}>
                <h3>{file.name}</h3>
                <p>{t.files.descriptions[id]}</p>
                <CodeBlock
                  label={file.installPath}
                  copyLabel={t.files.copy}
                  maxLines={PREVIEW_LINES}
                  scroll
                  actions={
                    <ButtonLink
                      href={file.url}
                      download={file.name}
                      variant="quiet"
                      size="sm"
                      className={styles.download}
                    >
                      <Icon name="download" />
                      <span>{t.files.download}</span>
                    </ButtonLink>
                  }
                >
                  {readSharedFile(id)}
                </CodeBlock>
              </div>
            );
          })}
        </section>

        <section id="install" aria-labelledby="install-title">
          <h2 id="install-title">{t.install.title}</h2>
          <p>{t.install.lead}</p>
          <CodeBlock
            label={t.install.commandLabel}
            copyLabel={t.install.copy}
            wrap={false}
            data-testid="install-command"
          >
            {INSTALL_COMMAND}
          </CodeBlock>
          <p>{t.install.other}</p>
        </section>

        <section aria-labelledby="prompts-title">
          <h2 id="prompts-title">{t.prompts.title}</h2>
          {t.prompts.items.map(prompt => (
            <CodeBlock
              key={prompt}
              label={t.prompts.label}
              copyLabel={t.prompts.copy}
            >
              {prompt}
            </CodeBlock>
          ))}
        </section>

        <section aria-labelledby="flow-title">
          <h2 id="flow-title">{t.flow.title}</h2>
          <ol className={styles.steps}>
            {t.flow.steps.map(step => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.body}</span>
              </li>
            ))}
          </ol>
          <p className={styles.links}>
            <Link href={`/${locale}#scenarios`}>{t.flow.scenarios}</Link>
            <Link href={`/${locale}/simulator`}>{t.flow.simulator}</Link>
          </p>
        </section>

        <section aria-labelledby="notes-title">
          <h2 id="notes-title">{t.notes.title}</h2>
          <Callout tone="note">
            <ul>
              {t.notes.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Callout>
          <p className={styles.links}>
            <span>{t.notes.license}</span>
            <a
              href={`${SOCIAL.githubRepo}/tree/main/skills`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.notes.github}
            </a>
          </p>
        </section>
      </article>
    </Page>
  );
};
