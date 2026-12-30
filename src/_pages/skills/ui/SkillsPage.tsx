import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, SOCIAL } from "@/shared/config";
import { Callout, JsonLdScript, Page } from "@/shared/ui";
import { readSharedFile } from "../api/sharedFile";
import { I18N } from "../i18n";
import {
  CODEX_COMMAND,
  INSTALL_COMMAND,
  PLUGIN_COMMAND,
  PLUGIN_REPO,
  SHARED_FILE_IDS,
  SHARED_FILES,
  SKILLS_CLI_COMMAND,
} from "../model/files";
import { createSkillsJsonLd, createSkillsSeoMetadata } from "../seo";
import styles from "./Skills.module.css";
import { TrackedCodeBlock } from "./TrackedCodeBlock";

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

        <section id="install" aria-labelledby="install-title">
          <h2 id="install-title">{t.install.title}</h2>
          <h3>Claude Code</h3>
          <p>{t.install.lead}</p>
          <TrackedCodeBlock
            label="Claude Code"
            copyLabel={t.install.copy}
            wrap={false}
            trackingName="plugin-command"
            data-testid="plugin-command"
          >
            {PLUGIN_COMMAND}
          </TrackedCodeBlock>
          <p>{t.install.after}</p>
          <h3>{t.install.webTitle}</h3>
          <p>{t.install.web}</p>
          <TrackedCodeBlock
            label={t.install.webLabel}
            copyLabel={t.install.copy}
            trackingName="plugin-repo"
          >
            {PLUGIN_REPO}
          </TrackedCodeBlock>
          <h3>OpenAI Codex, ChatGPT</h3>
          <p>{t.install.codex}</p>
          <TrackedCodeBlock
            label={t.install.commandLabel}
            copyLabel={t.install.copy}
            wrap={false}
            trackingName="codex-command"
            data-testid="codex-command"
          >
            {CODEX_COMMAND}
          </TrackedCodeBlock>
          <p>
            {t.install.chatgpt}{" "}
            <a
              href="https://help.openai.com/en/articles/20001066"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.install.chatgptLink}
            </a>
          </p>
          <h3>{t.install.otherTitle}</h3>
          <p>{t.install.other}</p>
          <TrackedCodeBlock
            label={t.install.commandLabel}
            copyLabel={t.install.copy}
            wrap={false}
            trackingName="skills-cli-command"
            data-testid="skills-cli-command"
          >
            {SKILLS_CLI_COMMAND}
          </TrackedCodeBlock>
        </section>

        <section aria-labelledby="files-title">
          <h2 id="files-title">{t.files.title}</h2>
          <p>{t.files.manual}</p>
          <TrackedCodeBlock
            label={t.install.commandLabel}
            copyLabel={t.install.copy}
            wrap={false}
            trackingName="install-command"
            data-testid="install-command"
          >
            {INSTALL_COMMAND}
          </TrackedCodeBlock>
          <p>{t.files.manualOther}</p>
          {SHARED_FILE_IDS.map(id => {
            const file = SHARED_FILES[id];
            return (
              <div key={id} className={styles.file} data-testid={`file-${id}`}>
                <h3>{file.name}</h3>
                <p>{t.files.descriptions[id]}</p>
                <TrackedCodeBlock
                  label={file.installPath}
                  copyLabel={t.files.copy}
                  maxLines={PREVIEW_LINES}
                  scroll
                  trackingName={file.name}
                  download={{
                    href: file.url,
                    name: file.name,
                    label: t.files.download,
                  }}
                >
                  {readSharedFile(id)}
                </TrackedCodeBlock>
              </div>
            );
          })}
        </section>

        <section aria-labelledby="prompts-title">
          <h2 id="prompts-title">{t.prompts.title}</h2>
          {t.prompts.items.map((prompt, index) => (
            <TrackedCodeBlock
              key={prompt}
              label={t.prompts.label}
              copyLabel={t.prompts.copy}
              trackingName={`prompt-${index + 1}`}
            >
              {prompt}
            </TrackedCodeBlock>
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
