"use client";

import { getScenarioI18n, type IScenario } from "@/entities/scenario";
import { getDictionary, useLocale } from "@/shared/i18n";
import { Badge, Callout, Card } from "@/shared/ui";
import styles from "./Scenario.module.css";

/** 공격이 통하면 위험, 막히면 안전으로 표시한다. */
const TONE = { works: "danger", blocked: "ok", partial: "warn" } as const;

interface Props {
  scenario: IScenario;
}

/** sandbox 정책별 결과, 또는 HTML·DOM 시나리오에서 확인할 것 */
export const ScenarioFacts = ({ scenario }: Props) => {
  const locale = useLocale();
  const sp = getDictionary(locale).scenarioPage;
  const surface = scenario.surface ?? "iframe";
  const checks = getScenarioI18n(locale, scenario.slug)?.checks;

  if (surface !== "iframe") {
    return (
      <Card
        compact
        title={surface === "dom" ? sp.domSurfaceTitle : sp.htmlSurfaceTitle}
      >
        <p>{sp.surfaceDescription}</p>
        {checks && (
          <ul>
            {checks.map(check => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        )}
      </Card>
    );
  }

  const rows = [
    { policy: sp.noSandbox, isCode: false, result: scenario.noSandbox },
    { policy: sp.scriptsOnly, isCode: true, result: scenario.scriptsOnly },
    { policy: sp.fullSandbox, isCode: true, result: scenario.fullSandbox },
  ];

  return (
    <Card compact title={sp.sandboxMatrix}>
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
    </Card>
  );
};
