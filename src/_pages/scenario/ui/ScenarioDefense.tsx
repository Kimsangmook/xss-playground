"use client";

import Link from "next/link";
import {
  getDefenseTopic,
  getScenarioI18n,
  type IScenario,
} from "@/entities/scenario";
import { getDictionary, useLocale } from "@/shared/i18n";
import { Badge, Callout, CodeText, Icon } from "@/shared/ui";
import { SCENARIO_TEXT } from "../i18n";
import styles from "./Scenario.module.css";

/** 공격이 통하면 위험, 막히면 안전으로 표시한다. */
const TONE = { works: "danger", blocked: "ok", partial: "warn" } as const;

interface Props {
  scenario: IScenario;
}

/**
 * 막는 법. 도착 화면과 홈이 #defense로 이리 보낸다.
 * 방어 방법 아래에 HTML·DOM 시나리오는 확인할 것, iframe 시나리오는 sandbox 표를 둔다.
 */
export const ScenarioDefense = ({ scenario }: Props) => {
  const locale = useLocale();
  const sp = getDictionary(locale).scenarioPage;
  const t = getScenarioI18n(locale, scenario.slug);
  const surface = scenario.surface ?? "iframe";
  const topic = getDefenseTopic(scenario.slug);

  const rows = [
    { policy: sp.noSandbox, isCode: false, result: scenario.noSandbox },
    { policy: sp.scriptsOnly, isCode: true, result: scenario.scriptsOnly },
    { policy: sp.fullSandbox, isCode: true, result: scenario.fullSandbox },
  ];

  return (
    <section
      id="defense"
      className={styles.defense}
      aria-labelledby="defense-title"
      data-only-standalone
    >
      <h2 id="defense-title">
        <Icon name="check" size={18} />
        {SCENARIO_TEXT[locale].defense}
      </h2>
      <ul className={styles.defenseList}>
        {(t?.defense ?? []).map(text => (
          <li key={text}>
            <CodeText>{text}</CodeText>
          </li>
        ))}
      </ul>
      {topic && (
        <p className={styles.defenseGuide}>
          <Link href={`/${locale}/defense#${topic}`}>
            {SCENARIO_TEXT[locale].defenseGuide}
          </Link>
        </p>
      )}

      {surface === "iframe" ? (
        <>
          <h3>{sp.sandboxMatrix}</h3>
          <table className={styles.matrix}>
            <thead>
              <tr>
                <th scope="col">{sp.policy}</th>
                <th scope="col">{sp.expectedResult}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.policy}>
                  <th scope="row">
                    {row.isCode ? <code>{row.policy}</code> : row.policy}
                  </th>
                  <td>
                    <Badge tone={TONE[row.result]}>{sp[row.result]}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {scenario.sopBlocks && <Callout tone="note">{sp.sopBlocks}</Callout>}
        </>
      ) : (
        <>
          <h3>
            {surface === "dom" ? sp.domSurfaceTitle : sp.htmlSurfaceTitle}
          </h3>
          <p className={styles.checksNote}>{sp.surfaceDescription}</p>
          <ul className={styles.checks}>
            {(t?.checks ?? []).map(check => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};
