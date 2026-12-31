import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parseGithubRepoUrl } from "@/entities/repository-issue";
import { isLocale, SOCIAL } from "@/shared/config";
import { ButtonLink, JsonLdScript, Page } from "@/shared/ui";
import { createForumJsonLd, createForumSeoMetadata } from "../seo";
import styles from "./Forum.module.css";
import { IssueList } from "./IssueList";
import { I18N } from "../i18n";

interface IProps {
  params: Promise<{ locale: string }>;
}

/** 포럼으로 노출할 라벨. 이 라벨이 붙은 GitHub 이슈만 가져온다. */
const FORUM_ISSUE_LABEL = "discussion";

export const generateMetadata = async ({
  params,
}: IProps): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createForumSeoMetadata(locale);
};

export const ForumPage = async ({ params }: IProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = I18N[locale];
  const repoInfo = parseGithubRepoUrl(SOCIAL.githubRepo);

  return (
    <Page width="prose">
      <JsonLdScript data={createForumJsonLd(locale)} />
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>

      <div className="actions">
        <ButtonLink
          variant="primary"
          external
          href={`${SOCIAL.githubRepo}/issues/new/choose`}
        >
          {t.actions.newDiscussion}
        </ButtonLink>
        <ButtonLink
          external
          href={`${SOCIAL.githubRepo}/issues?q=is%3Aissue+label%3Abest-practice`}
        >
          {t.actions.bestPractices}
        </ButtonLink>
        <ButtonLink
          external
          href={`${SOCIAL.githubRepo}/issues?q=is%3Aissue+is%3Aopen+label%3A${FORUM_ISSUE_LABEL}`}
        >
          {t.actions.openIssues}
        </ButtonLink>
      </div>

      <h2>{t.discussionsTitle}</h2>
      {repoInfo ? (
        <IssueList
          owner={repoInfo.owner}
          repo={repoInfo.repo}
          label={FORUM_ISSUE_LABEL}
          state="open"
          labels={{
            loading: t.issues.loading,
            error: t.issues.error,
            empty: t.issues.empty,
            comments: t.issues.comments,
            joinDiscussion: t.actions.joinDiscussion,
          }}
        />
      ) : (
        <p className={styles.status}>{t.issues.error}</p>
      )}

      <h2 id="before-writing">{t.beforeWritingTitle}</h2>
      <ul>
        {[...t.how, ...t.guidelines].map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Page>
  );
};
