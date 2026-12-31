import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SimulatorLink } from "@/features/open-simulator";
import { isLocale, SOCIAL } from "@/shared/config";
import {
  Article,
  Badge,
  Callout,
  Disclosure,
  JsonLdScript,
  Page,
} from "@/shared/ui";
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
import { InstallPicker } from "./InstallPicker";
import styles from "./Skills.module.css";
import { TrackedCodeBlock } from "./TrackedCodeBlock";

interface IProps {
  params: Promise<{ locale: string }>;
}

/** 접어 둔 원문에서 먼저 보이는 줄 수. frontmatter가 다 들어온다. */
const PREVIEW_LINES = 9;

/** 보고서 예시가 가리키는 시나리오 */
const REPORT_SCENARIO = "dom-innerhtml-sink";

export const generateMetadata = async ({
  params,
}: IProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createSkillsSeoMetadata(locale);
};

/**
 * 공유용 스킬과 에이전트를 받아 가는 화면. 원문은 `skills/`에서 읽어 글자로만
 * 보여 주고, 같은 내용을 `/skills/...` 주소로도 내준다. 광고는 두지 않는다.
 */
export const SkillsPage = async ({ params }: IProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = I18N[locale];

  return (
    <Page width="prose">
      <JsonLdScript data={createSkillsJsonLd(locale)} />
      <Article className={styles.article}>
        <h1>{t.title}</h1>
        <p className="summary">{t.summary}</p>

        <section id="install" aria-labelledby="install-title">
          <h2 id="install-title">{t.install.title}</h2>
          <InstallPicker
            label={t.install.toolLabel}
            names={{
              claude: "Claude Code",
              web: "claude.ai",
              codex: "Codex",
              other: t.install.otherTool,
            }}
            panels={{
              claude: (
                <>
                  <p>{t.install.lead}</p>
                  <TrackedCodeBlock
                    label={"Claude Code"}
                    copyLabel={t.install.copy}
                    wrap={false}
                    trackingName="plugin-command"
                    data-testid="plugin-command"
                  >
                    {PLUGIN_COMMAND}
                  </TrackedCodeBlock>
                  <p>{t.install.after}</p>
                </>
              ),
              web: (
                <>
                  <p>{t.install.web}</p>
                  <TrackedCodeBlock
                    label={t.install.webLabel}
                    copyLabel={t.install.copy}
                    trackingName="plugin-repo"
                    data-testid="plugin-repo"
                  >
                    {PLUGIN_REPO}
                  </TrackedCodeBlock>
                </>
              ),
              codex: (
                <>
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
                  <p>{t.install.codexAfter}</p>
                </>
              ),
              other: (
                <>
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
                  <p>
                    {t.install.chatgpt}{" "}
                    <a href="#files">{t.install.chatgptFile}</a>
                    {" · "}
                    <a
                      href="https://help.openai.com/en/articles/20001066"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.install.chatgptLink}
                    </a>
                  </p>
                </>
              ),
            }}
          />
        </section>

        <section aria-labelledby="prompts-title">
          <h2 id="prompts-title">{t.prompts.title}</h2>
          <p>{t.prompts.lead}</p>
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

        <section aria-labelledby="report-title">
          <h2 id="report-title">{t.report.title}</h2>
          <p>{t.report.lead}</p>
          <div className={styles.report} data-testid="report-example">
            <Badge>{t.report.badge}</Badge>
            <h3>{t.report.claim}</h3>
            <dl>
              {t.report.rows.map(({ term, body, code, tone }) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd data-tone={tone}>
                    {code && <code>{code}</code>}
                    {body && <span>{body}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <Link href={`/${locale}/scenarios/${REPORT_SCENARIO}#defense`}>
              {t.report.defense}
            </Link>
          </div>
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
            <Link href={`/${locale}/check`}>{t.flow.check}</Link>
            <Link href={`/${locale}#scenarios`}>{t.flow.scenarios}</Link>
            <SimulatorLink locale={locale} place="skills_flow">
              {t.flow.simulator}
            </SimulatorLink>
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
        <section className={styles.files}>
          <Disclosure id="files" title={t.files.title} hint={t.files.hint}>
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
                <div
                  key={id}
                  className={styles.file}
                  data-testid={`file-${id}`}
                >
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
          </Disclosure>
        </section>
      </Article>
    </Page>
  );
};
