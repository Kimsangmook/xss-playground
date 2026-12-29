"use client";

import { findScenario, getScenarioI18n } from "@/entities/scenario";
import { PayloadLab } from "@/features/preview-input";
import { useLocale } from "@/shared/i18n";
import { ScenarioHeader } from "./ScenarioHeader";

/** 완성된 문서가 아니라 innerHTML로 넣은 조각으로 설명하는 시나리오 */
const FRAGMENT_SCENARIOS = [
  "dom-innerhtml-sink",
  "event-handler-attribute",
  "javascript-url",
];

interface Props {
  slug: string;
}

export const PayloadScenario = ({ slug }: Props) => {
  const scenario = findScenario(slug)!;
  const t = getScenarioI18n(useLocale(), slug)!;

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <PayloadLab
        previewMode={FRAGMENT_SCENARIOS.includes(slug) ? "innerHTML" : "srcdoc"}
      />

      <h2>{t.explanationHeading}</h2>
      <ul>
        {(t.explanation ?? []).map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>
    </>
  );
};
