import { type Locale, SITE_AUTHOR, SOCIAL } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import {
  createSeoMetadata,
  getAbsoluteMetadataTitle,
  getLocalizedUrl,
} from "@/shared/seo";
import { I18N } from "./i18n";

export const createSkillsSeoMetadata = (locale: Locale) =>
  createSeoMetadata({
    locale,
    path: "/skills",
    title: I18N[locale].seoTitle,
    description: I18N[locale].seoDescription,
    keywords: [
      ...getDictionary(locale).site.keywords,
      "XSS check skill",
      "Agent Skills",
      "Claude Code plugin",
      "Codex plugin",
      "Codex skill",
      "Claude Code skill",
      "Claude Code subagent",
    ],
  });

export const createSkillsJsonLd = (locale: Locale) => {
  const dict = getDictionary(locale);
  const metadata = createSkillsSeoMetadata(locale);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: getAbsoluteMetadataTitle(metadata, "XSS Check Skill"),
    url: getLocalizedUrl(locale, "/skills"),
    description: metadata.description,
    inLanguage: locale,
    codeRepository: `${SOCIAL.githubRepo}/tree/main/skills`,
    runtimePlatform: ["Claude Code", "OpenAI Codex"],
    license: "https://opensource.org/license/mit",
    isAccessibleForFree: true,
    author: {
      "@type": "Person",
      name: SITE_AUTHOR.name,
      url: `https://github.com/${SITE_AUTHOR.github}`,
    },
    isPartOf: {
      "@type": "WebSite",
      name: dict.site.name,
      url: getLocalizedUrl(locale),
    },
  };
};
