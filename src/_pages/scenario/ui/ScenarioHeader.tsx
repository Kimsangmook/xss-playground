"use client";

import Link from "next/link";
import { getScenarioI18n, type IScenario } from "@/entities/scenario";
import { getDictionary, useLocale } from "@/shared/i18n";
import { Badge } from "@/shared/ui";
import { SCENARIO_TEXT } from "../i18n";
import styles from "./Scenario.module.css";

interface Props {
  scenario: IScenario;
}

/** 경로, 분류, 제목, 요약 */
export const ScenarioHeader = ({ scenario }: Props) => {
  const locale = useLocale();
  const dict = getDictionary(locale);
  const meta = getScenarioI18n(locale, scenario.slug);

  return (
    <header className={styles.header}>
      <nav
        className={styles.breadcrumb}
        aria-label={SCENARIO_TEXT[locale].breadcrumb}
        data-only-standalone
      >
        <ol>
          <li>
            <Link href={`/${locale}`}>{dict.nav.home}</Link>
          </li>
          <li>
            <Link href={`/${locale}#scenarios`}>
              {dict.home.scenariosHeading}
            </Link>
          </li>
          <li aria-current="page">{meta?.title}</li>
        </ol>
      </nav>
      <p className={styles.category} data-only-standalone>
        <Badge>{dict.categories[scenario.category] ?? scenario.category}</Badge>
      </p>
      <h1>
        {meta?.title}
        <span className="embed-badge">{dict.scenarioPage.embeddedBadge}</span>
      </h1>
      <p className="summary">{meta?.summary}</p>
    </header>
  );
};
