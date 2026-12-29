import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/shared/config";
import { Page } from "@/shared/ui";
import { I18N } from "../i18n";
import { createPrivacySeoMetadata } from "../seo";

interface Props {
  params: { locale: string };
}

export const generateMetadata = ({ params }: Props): Metadata => {
  if (!isLocale(params.locale)) return {};
  return createPrivacySeoMetadata(params.locale);
};

export const PrivacyPage = ({ params }: Props) => {
  if (!isLocale(params.locale)) notFound();
  const t = I18N[params.locale];

  return (
    <Page width="prose">
      <h1>{t.title}</h1>
      <p className="summary">{t.summary}</p>
      {t.sections.map(({ title, body, links }) => (
        <section key={title}>
          <h2>{title}</h2>
          {body.map(text => (
            <p key={text}>{text}</p>
          ))}
          {links && (
            <ul>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <p>{t.updated}</p>
    </Page>
  );
};
